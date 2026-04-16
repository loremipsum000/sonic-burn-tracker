import { NextResponse } from 'next/server';
import { ethers } from 'ethers';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const RPC_URL = 'https://rpc.soniclabs.com';
const CONTRACT_ADDRESS = '0xe1401171219fd2fd37c8c04a8a753b07706f3567';

let cachedBalance: string | null = null;
let cacheTime = 0;
const CACHE_TTL = 30000;

export async function GET() {
  try {
    if (cachedBalance && Date.now() - cacheTime < CACHE_TTL) {
      return NextResponse.json({ balance: cachedBalance }, {
        headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' },
      });
    }

    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const balanceWei = await provider.getBalance(CONTRACT_ADDRESS);
    const balance = ethers.formatEther(balanceWei);

    cachedBalance = balance;
    cacheTime = Date.now();

    return NextResponse.json({ balance }, {
      headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' },
    });
  } catch (error) {
    console.error('Upcoming burns fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch balance' },
      { status: 500 }
    );
  }
}
