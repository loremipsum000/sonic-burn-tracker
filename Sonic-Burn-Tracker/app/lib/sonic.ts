import { ethers } from 'ethers';

const RPC_URL = 'https://rpc.soniclabs.com';
const COINGECKO_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=sonic-3&vs_currencies=usd';
const SFC_ADDRESS = '0xFC00FACE00000000000000000000000000000000';
const INITIAL_SUPPLY = 3_175_000_000;

const SFC_ABI = [
  'function totalSupply() view returns (uint256)',
  'function currentSealedEpoch() view returns (uint256)',
  'function constsAddress() view returns (address)',
  'function getEpochSnapshot(uint256) view returns (uint256 endTime, uint256 endBlock, uint256 epochFee, uint256 baseRewardPerSecond, uint256 totalStake, uint256 totalSupply)',
];

const CONSTANTS_ABI = [
  'function treasuryFeeShare() view returns (uint256)',
  'function burntFeeShare() view returns (uint256)',
  'function extraRewardsBurnRatio() view returns (uint256)',
];

function getProvider() {
  return new ethers.JsonRpcProvider(RPC_URL);
}

function getSFC() {
  return new ethers.Contract(SFC_ADDRESS, SFC_ABI, getProvider());
}

let cachedFeeParams: {
  treasuryShare: number;
  burntShare: number;
  validatorShare: number;
  extraBurnRatio: number;
  effectiveBurnShare: number;
} | null = null;
let feeParamsCacheTime = 0;

async function getFeeParams() {
  if (cachedFeeParams && Date.now() - feeParamsCacheTime < 3600000) {
    return cachedFeeParams;
  }
  
  const provider = getProvider();
  const sfc = new ethers.Contract(SFC_ADDRESS, SFC_ABI, provider);
  const constsAddr = await sfc.constsAddress();
  const cm = new ethers.Contract(constsAddr, CONSTANTS_ABI, provider);
  
  const [treasuryShareWei, burntShareWei, extraBurnRatioWei] = await Promise.all([
    cm.treasuryFeeShare(),
    cm.burntFeeShare(),
    cm.extraRewardsBurnRatio(),
  ]);
  
  const treasuryShare = Number(treasuryShareWei) / 1e18;
  const burntShare = Number(burntShareWei) / 1e18;
  const validatorShare = 1 - treasuryShare - burntShare;
  const extraBurnRatio = Number(extraBurnRatioWei) / 1e18;
  const effectiveBurnShare = burntShare + validatorShare * extraBurnRatio;
  
  cachedFeeParams = { treasuryShare, burntShare, validatorShare, extraBurnRatio, effectiveBurnShare };
  feeParamsCacheTime = Date.now();
  return cachedFeeParams;
}

export async function getPrice(): Promise<number> {
  try {
    const res = await fetch(COINGECKO_URL, { next: { revalidate: 30 } });
    const json = await res.json();
    return json['sonic-3']?.usd ?? 0;
  } catch {
    return 0;
  }
}

export async function getGasPrice(): Promise<number> {
  try {
    const provider = getProvider();
    const feeData = await provider.getFeeData();
    return Number(feeData.gasPrice ?? 0n) / 1e9;
  } catch {
    return 0;
  }
}

interface EpochData {
  endTime: number;
  endBlock: number;
  epochFee: number;
  baseRewardPerSecond: number;
  totalStake: number;
  totalSupply: number;
}

async function batchGetEpochSnapshots(epochs: number[]): Promise<EpochData[]> {
  const provider = getProvider();
  const sfc = new ethers.Contract(SFC_ADDRESS, SFC_ABI, provider);
  const iface = sfc.interface;

  const batchSize = 50;
  const results: EpochData[] = [];

  for (let i = 0; i < epochs.length; i += batchSize) {
    const chunk = epochs.slice(i, i + batchSize);

    const batchBody = chunk.map((epoch, j) => ({
      jsonrpc: '2.0',
      method: 'eth_call',
      params: [
        { to: SFC_ADDRESS, data: iface.encodeFunctionData('getEpochSnapshot', [epoch]) },
        'latest',
      ],
      id: j + 1,
    }));

    const res = await fetch(RPC_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(batchBody),
    });

    const json = await res.json();
    const sorted = (json as { id: number; result: string }[]).sort((a, b) => a.id - b.id);

    for (const item of sorted) {
      try {
        const decoded = iface.decodeFunctionResult('getEpochSnapshot', item.result);
        results.push({
          endTime: Number(decoded[0]),
          endBlock: Number(decoded[1]),
          epochFee: Number(ethers.formatEther(decoded[2])),
          baseRewardPerSecond: Number(ethers.formatEther(decoded[3])),
          totalStake: Number(ethers.formatEther(decoded[4])),
          totalSupply: Number(ethers.formatEther(decoded[5])),
        });
      } catch {
        results.push({
          endTime: 0, endBlock: 0, epochFee: 0,
          baseRewardPerSecond: 0, totalStake: 0, totalSupply: 0,
        });
      }
    }
  }

  return results;
}

export interface BlockBurn {
  blockNumber: number;
  timestamp: number;
  gasUsed: number;
  baseFee: number;
  totalFees: number;
  burned: number;
  txCount: number;
}

export async function getLatestBlocks(count = 15): Promise<BlockBurn[]> {
  const provider = getProvider();
  const feeParams = await getFeeParams();

  const latestBlock = await provider.getBlockNumber();
  const blockNumbers = [];
  for (let i = 0; i < count; i++) {
    blockNumbers.push(latestBlock - i);
  }

  const batchBody = blockNumbers.map((num, i) => ({
    jsonrpc: '2.0',
    method: 'eth_getBlockByNumber',
    params: ['0x' + num.toString(16), false],
    id: i + 1,
  }));

  const res = await fetch(RPC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(batchBody),
  });

  const json = await res.json();
  const sorted = (json as { id: number; result: { number: string; timestamp: string; gasUsed: string; baseFeePerGas: string; transactions: string[] } }[]).sort((a, b) => a.id - b.id);

  const blocks: BlockBurn[] = [];
  for (const item of sorted) {
    if (!item.result) continue;
    const b = item.result;
    const gasUsed = Number(BigInt(b.gasUsed));
    const baseFee = Number(BigInt(b.baseFeePerGas));
    const totalFeesWei = BigInt(b.gasUsed) * BigInt(b.baseFeePerGas);
    const totalFees = Number(ethers.formatEther(totalFeesWei));
    const burned = totalFees * feeParams.effectiveBurnShare;

    blocks.push({
      blockNumber: Number(BigInt(b.number)),
      timestamp: Number(BigInt(b.timestamp)) * 1000,
      gasUsed,
      baseFee: baseFee / 1e9,
      totalFees,
      burned,
      txCount: b.transactions?.length ?? 0,
    });
  }

  return blocks;
}

export async function getAllData() {
  const sfc = getSFC();
  const provider = getProvider();

  const [totalSupplyWei, sealedEpoch, price, feeData, feeParams] = await Promise.all([
    sfc.totalSupply(),
    sfc.currentSealedEpoch(),
    getPrice(),
    provider.getFeeData(),
    getFeeParams(),
  ]);

  const totalSupply = Number(ethers.formatEther(totalSupplyWei));
  const gasPrice = Number(feeData.gasPrice ?? 0n) / 1e9;
  const sealedEpochNum = Number(sealedEpoch);

  const recentEpochs: number[] = [];
  const numSample = 100;
  for (let i = 0; i < numSample; i++) {
    recentEpochs.push(sealedEpochNum - i);
  }

  const snapshots = await batchGetEpochSnapshots(recentEpochs);
  const validSnapshots = snapshots.filter((s) => s.endTime > 0);

  let totalEpochFees = 0;
  for (const s of validSnapshots) {
    totalEpochFees += s.epochFee;
  }

  let timeSpanSec = 0;
  if (validSnapshots.length >= 2) {
    timeSpanSec = validSnapshots[0].endTime - validSnapshots[validSnapshots.length - 1].endTime;
  }

  const feeRatePerSec = timeSpanSec > 0 ? totalEpochFees / timeSpanSec : 0;
  const feesPerDay = feeRatePerSec * 86400;
  const feesPerYear = feeRatePerSec * 365.25 * 86400;

  const permanentBurnPerDay = feesPerDay * feeParams.effectiveBurnShare;
  const permanentBurnPerYear = feesPerYear * feeParams.effectiveBurnShare;
  const feeMPerDay = feesPerDay * feeParams.treasuryShare;
  const netValidatorShare = feeParams.validatorShare * (1 - feeParams.extraBurnRatio);
  const validatorFeesPerDay = feesPerDay * netValidatorShare;

  const netIssuance = totalSupply - INITIAL_SUPPLY;

  return {
    price,
    gasPrice: Math.round(gasPrice),
    totalSupply: Math.round(totalSupply),
    initialSupply: INITIAL_SUPPLY,
    netIssuance: Math.round(netIssuance),
    feesPerDay: Math.round(feesPerDay),
    permanentBurnPerDay: Math.round(permanentBurnPerDay),
    permanentBurnPerYear: Math.round(permanentBurnPerYear),
    feeMPerDay: Math.round(feeMPerDay),
    validatorFeesPerDay: Math.round(validatorFeesPerDay),
    burnRatePercent: totalSupply > 0 ? (permanentBurnPerYear / totalSupply) * 100 : 0,
    feeDistribution: {
      feeMPercent: Math.round(feeParams.treasuryShare * 100),
      burntPercent: Math.round(feeParams.effectiveBurnShare * 100),
      validatorPercent: Math.round(netValidatorShare * 100),
    },
    currentEpoch: sealedEpochNum,
    lastEpochFee: validSnapshots.length > 0 ? validSnapshots[0].epochFee : 0,
    lastEpochEndTime: validSnapshots.length > 0 ? validSnapshots[0].endTime : 0,
    avgEpochDuration: validSnapshots.length >= 2
      ? Math.round((validSnapshots[0].endTime - validSnapshots[validSnapshots.length - 1].endTime) / (validSnapshots.length - 1))
      : 600,
    timestamp: Date.now(),
  };
}
