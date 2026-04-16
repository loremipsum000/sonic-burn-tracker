"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Flame,
  Fuel,
  ExternalLink,
  ArrowUpRight,
  MessageCircle,
  Send,
  Globe,
} from "lucide-react";

const SonicLogo = ({ className = "h-8 w-auto" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 203 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Sonic"
    role="img"
  >
    <path
      d="M97.0099 30.9235C95.7996 30.3377 94.2538 30.0409 92.4189 30.0409H87.1982C85.8072 30.0409 84.695 29.6538 83.9001 28.908L83.8614 28.8693C83.0846 28.0512 82.7104 27.1299 82.7104 26.0538C82.7104 24.9776 83.0975 23.9841 83.8614 23.1789C84.6304 22.3608 85.6859 21.9479 86.9866 21.9479H99.8332V19.1582H86.5092C85.0614 19.1582 83.8175 19.4937 82.7053 20.1776C81.593 20.8279 80.7517 21.6666 80.1375 22.735C79.5233 23.806 79.2188 24.9389 79.2188 26.2086C79.2188 27.6977 79.5362 28.9596 80.1684 29.9661C80.8471 30.9906 81.7478 31.7571 82.9169 32.3171C84.1324 32.8332 85.575 33.0965 87.1982 33.0965H92.6899C93.6138 33.0965 94.437 33.3081 95.1338 33.7287C95.8461 34.1081 96.3751 34.65 96.7261 35.3391C97.0693 35.9842 97.2293 36.6397 97.2293 37.4088C97.2293 38.1778 97.0409 38.9494 96.6667 39.6514C96.2925 40.3611 95.717 40.952 94.9661 41.4166C94.2615 41.8346 93.3996 42.0411 92.4241 42.0411H80.0626V44.8256H93.0125C94.5635 44.8256 95.8719 44.4772 97.0151 43.7624C98.2048 43.0398 99.0977 42.1392 99.7506 40.9908C100.411 39.8114 100.726 38.5881 100.726 37.2462C100.726 35.6875 100.396 34.3532 99.7558 33.2952C99.1545 32.2526 98.2538 31.4706 97.0125 30.9184L97.0048 30.9235H97.0099Z"
      fill="currentColor"
    />
    <path
      d="M127.685 20.3312C125.68 19.1312 123.326 18.5195 120.694 18.5195C118.062 18.5195 115.713 19.1312 113.695 20.3363C111.682 21.5028 110.067 23.1338 108.89 25.1828C107.713 27.188 107.117 29.4823 107.117 31.9958C107.117 34.5094 107.713 36.8295 108.89 38.8656C110.067 40.876 111.685 42.5069 113.695 43.7121C115.615 44.8347 117.861 45.4257 120.359 45.4721H120.694C123.326 45.4773 125.675 44.8915 127.685 43.7199C129.737 42.5147 131.352 40.8837 132.498 38.8811C133.675 36.8372 134.271 34.5249 134.271 32.0062C134.271 29.4874 133.675 27.1338 132.498 25.1287C131.352 23.1235 129.737 21.5131 127.685 20.3415V20.3337V20.3312ZM130.72 32.0036C130.72 33.9881 130.299 35.8127 129.466 37.4307C128.632 39.023 127.456 40.3056 125.974 41.2527C124.498 42.1947 122.668 42.6902 120.689 42.6902C118.71 42.6902 116.937 42.2076 115.404 41.2527C113.922 40.3056 112.746 39.0179 111.904 37.4256C111.076 35.8152 110.65 33.9907 110.65 32.0062C110.65 30.0216 111.071 28.2177 111.904 26.6383C112.738 25.0074 113.922 23.699 115.411 22.7518C116.937 21.797 118.717 21.3221 120.689 21.3221C122.661 21.3221 124.472 21.8047 125.974 22.7596C127.463 23.7144 128.64 25.0151 129.474 26.6332C130.302 28.2177 130.728 30.0216 130.728 32.0087H130.72V32.0036Z"
      fill="currentColor"
    />
    <path
      d="M160.168 19.9757C158.395 19.0157 156.307 18.5254 153.951 18.5254C151.595 18.5254 149.533 19.0157 147.721 19.9886C145.904 20.9228 144.513 22.2132 143.471 23.9138C142.475 25.6016 141.969 27.6068 141.969 29.8752V44.838H145.463V29.9268C145.463 28.1746 145.858 26.6339 146.635 25.3564C147.437 24.0558 148.498 23.0442 149.786 22.3396C151.091 21.6506 152.49 21.3022 153.951 21.3022C155.411 21.3022 156.797 21.6506 158.064 22.3396C159.378 23.0364 160.439 24.048 161.221 25.3616C162.028 26.6365 162.436 28.1642 162.436 29.9165V44.8277H165.936V29.8649C165.936 27.6042 165.412 25.5913 164.382 23.9035C163.373 22.1951 161.995 20.9125 160.17 19.9654L160.165 19.9732L160.168 19.9757Z"
      fill="currentColor"
    />
    <path
      d="M178.671 19.1562H175.125V44.8314H178.671V19.1562Z"
      fill="currentColor"
    />
    <path
      d="M194.868 23.3189C196.426 22.4105 198.192 21.946 200.127 21.946H202.78V19.1562H200.29C197.619 19.1562 195.198 19.7369 193.115 20.8776C191.033 22.0131 189.363 23.577 188.148 25.5176C186.945 27.4118 186.336 29.5899 186.336 31.9951C186.336 34.4003 186.945 36.5887 188.148 38.5242C189.358 40.4314 191.033 41.972 193.115 43.1127C194.94 44.1037 198.512 44.834 200.109 44.834H202.78V42.0443H200.127C198.199 42.0443 196.426 41.6004 194.862 40.723C193.348 39.8146 192.114 38.5836 191.201 37.0687C190.328 35.5487 189.882 33.8403 189.882 31.99C189.882 30.1396 190.328 28.426 191.208 26.906C192.114 25.3989 193.35 24.186 194.87 23.3163V23.324L194.868 23.3189Z"
      fill="currentColor"
    />
    <path
      d="M38.3855 39.7609C26.3346 43.3894 16.366 48.6824 10.1243 54.8837L9.84888 55.1599C11.509 56.7341 13.3288 58.1431 15.2952 59.3406L15.7173 58.8218C17.4212 56.7341 19.2487 54.7186 21.1508 52.8192C26.2574 47.7172 32.1001 43.3016 38.3907 39.7558L38.383 39.7609H38.3855Z"
      fill="currentColor"
    />
    <path
      d="M0 34.385C0.481316 40.8548 2.8776 46.7878 6.63804 51.6136L6.81049 51.4407C10.6739 47.6187 15.7033 44.1451 21.7699 41.118C27.0875 38.4625 33.1928 36.1837 39.7742 34.385H0Z"
      fill="currentColor"
    />
    <path
      d="M24.526 7.79365C35.308 18.5654 48.8775 25.6881 63.7623 28.3901C61.9683 12.4208 48.4116 0 31.9388 0C27.5889 0 23.4424 0.869689 19.6562 2.43874C21.1928 4.29425 22.8349 6.10073 24.526 7.79623V7.79365Z"
      fill="currentColor"
    />
    <path
      d="M10.1259 9.11253C16.3675 15.3216 26.3362 20.6069 38.3871 24.2431C32.0965 20.692 26.2538 16.2817 21.1472 11.1797C19.2503 9.28544 17.4254 7.26993 15.7138 5.177L15.2916 4.65828C13.3252 5.85571 11.5055 7.26218 9.85303 8.8364L10.1284 9.11253H10.1259Z"
      fill="currentColor"
    />
    <path
      d="M24.758 56.2038C23.0593 57.8993 21.4197 59.7058 19.8882 61.5613C23.6693 63.1303 27.8209 64 32.1708 64C48.6437 64 62.2003 51.5766 63.9995 35.6022C49.1173 38.3042 35.5477 45.4268 24.7632 56.1986L24.758 56.2038Z"
      fill="currentColor"
    />
    <path
      d="M21.7741 22.8788C15.7074 19.8517 10.6781 16.3755 6.81466 12.5561L6.64221 12.3832C2.88177 17.2091 0.485472 23.142 0.00415564 29.6118H39.7707C33.1918 27.8131 27.0917 25.5343 21.7663 22.8711L21.7715 22.8788H21.7741Z"
      fill="currentColor"
    />
  </svg>
);

const SonicSymbol = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="200.002" height="200" rx="100" fill="#141416" />
    <path
      d="M117.857 121.228C84.784 131.15 57.4252 145.623 40.2996 162.58L39.5435 163.333C44.0975 167.638 49.091 171.488 54.4889 174.76L55.6494 173.343C60.3264 167.638 65.3375 162.125 70.5596 156.928C84.573 142.98 100.609 130.905 117.875 121.21L117.857 121.228Z"
      fill="#F5F5F5"
    />
    <path
      d="M12.5012 106.528C13.8199 124.22 20.3959 140.443 30.717 153.638L31.1917 153.165C41.7941 142.718 55.5966 133.215 72.2475 124.938C86.8412 117.675 103.598 111.445 121.655 106.528H12.5012Z"
      fill="#F5F5F5"
    />
    <path
      d="M79.8081 33.815C109.4 63.2675 146.64 82.745 187.485 90.13C182.562 46.4675 145.357 12.5 100.151 12.5C88.2126 12.5 76.8366 14.88 66.4452 19.1675C70.665 24.2425 75.1662 29.1775 79.8081 33.815Z"
      fill="#F5F5F5"
    />
    <path
      d="M40.2996 37.4201C57.4252 54.3951 84.784 68.8501 117.857 78.7901C100.591 69.0776 84.5554 57.0201 70.542 43.0726C65.3375 37.8926 60.3264 32.3801 55.6318 26.6576L54.4713 25.2401C49.0734 28.5126 44.0799 32.3626 39.5435 36.6676L40.2996 37.4201Z"
      fill="#F5F5F5"
    />
    <path
      d="M79.8081 166.185C75.1486 170.822 70.6475 175.758 66.4452 180.833C76.819 185.12 88.2126 187.5 100.151 187.5C145.357 187.5 182.562 153.533 187.503 109.852C146.658 117.237 109.417 136.715 79.8257 166.168L79.8081 166.185Z"
      fill="#F5F5F5"
    />
    <path
      d="M72.2475 75.0625C55.5966 66.785 41.7941 57.2825 31.1917 46.835L30.717 46.3625C20.3959 59.5575 13.8199 75.78 12.5012 93.4725H121.638C103.58 88.555 86.8412 82.325 72.2299 75.045L72.2475 75.0625Z"
      fill="#F5F5F5"
    />
  </svg>
);

interface LiveData {
  price: number;
  gasPrice: number;
  totalSupply: number;
  initialSupply: number;
  netIssuance: number;
  feesPerDay: number;
  permanentBurnPerDay: number;
  permanentBurnPerYear: number;
  feeMPerDay: number;
  validatorFeesPerDay: number;
  burnRatePercent: number;
  feeDistribution: {
    feeMPercent: number;
    burntPercent: number;
    validatorPercent: number;
  };
  currentEpoch: number;
  lastEpochFee: number;
  lastEpochEndTime: number;
  avgEpochDuration: number;
  timestamp: number;
}

interface BlockBurn {
  blockNumber: number;
  timestamp: number;
  gasUsed: number;
  baseFee: number;
  totalFees: number;
  burned: number;
  txCount: number;
  blockTimeMs: number | null;
}

const REEL_DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const MINI_REEL = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const ODOMETER_MIN_DIGITS = 8;

const MiniDigit = ({ digit }: { digit: number }) => (
  <div className="mini-slot">
    <div
      className="mini-reel"
      style={{
        transform: `translateY(calc(${-digit} * var(--mini-h)))`,
        transition: "transform 0.3s cubic-bezier(0.2, 0.8, 0.3, 1)",
      }}
    >
      {MINI_REEL.map((d, i) => (
        <div key={i} className="mini-digit">
          {d}
        </div>
      ))}
    </div>
  </div>
);

const DecimalTicker = ({
  running,
  onRollover,
  dimmed,
}: {
  running: boolean;
  onRollover?: () => void;
  dimmed?: boolean;
}) => {
  const [val, setVal] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>(undefined);
  const onRolloverRef = useRef(onRollover);
  onRolloverRef.current = onRollover;
  const counterRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    timerRef.current = setInterval(() => {
      counterRef.current = (counterRef.current + 1) % 1000;
      const next = counterRef.current;
      setVal(next);
      if (next === 0 && onRolloverRef.current) {
        queueMicrotask(() => onRolloverRef.current?.());
      }
    }, 120);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running]);

  const d0 = val % 10;
  const d1 = Math.floor(val / 10) % 10;
  const d2 = Math.floor(val / 100) % 10;

  return (
    <div className="decimal-ticker" style={dimmed ? { opacity: 0.15 } : undefined}>
      <MiniDigit digit={d2} />
      <MiniDigit digit={d1} />
      <MiniDigit digit={d0} />
    </div>
  );
};

const SonicTokenIcon = ({ className = "" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 92 92"
    aria-label="Sonic token"
    role="img"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M86.4727 45.5117C86.4727 22.8896 68.1338 4.55078 45.5117 4.55078C22.8896 4.55078 4.55078 22.8896 4.55078 45.5117C4.55078 68.1338 22.8896 86.4727 45.5117 86.4727C68.1338 86.4727 86.4727 68.1338 86.4727 45.5117Z"
      fill="#141416"
    />
    <path
      d="M45.5117 0.569336C70.333 0.569336 90.4548 20.6904 90.4551 45.5117C90.4551 70.3331 70.3331 90.4551 45.5117 90.4551C20.6904 90.4548 0.569336 70.333 0.569336 45.5117C0.569571 20.6906 20.6906 0.569572 45.5117 0.569336Z"
      stroke="#FE9A4C"
      strokeWidth="1.1378"
    />
    <path
      d="M52.944 54.3408C39.1808 58.47 27.795 64.4928 20.6681 71.5496L20.3535 71.8628C22.2486 73.6543 24.3267 75.2565 26.5731 76.6183L27.056 76.0284C29.0023 73.6543 31.0878 71.3603 33.2609 69.1973C39.0926 63.3931 45.7662 58.3681 52.9513 54.3335L52.944 54.3408Z"
      fill="#F5F5F5"
    />
    <path
      d="M9.10156 48.233C9.65035 55.5958 12.387 62.3468 16.6822 67.8378L16.8797 67.6412C21.292 63.2935 27.036 59.339 33.9652 55.8943C40.0384 52.8721 47.0118 50.2794 54.5266 48.233H9.10156Z"
      fill="#F5F5F5"
    />
    <path
      d="M37.1033 17.9718C49.4184 30.2285 64.916 38.334 81.9137 41.4073C79.865 23.2371 64.382 9.10156 45.5694 9.10156C40.601 9.10156 35.8668 10.092 31.5421 11.8762C33.2984 13.9882 35.1717 16.0419 37.1033 17.9718Z"
      fill="#F5F5F5"
    />
    <path
      d="M20.6681 19.4647C27.795 26.5289 39.1808 32.5443 52.944 36.6808C45.7589 32.639 39.0853 27.6213 33.2536 21.817C31.0878 19.6613 29.0023 17.3673 27.0487 14.9859L26.5658 14.396C24.3194 15.7579 22.2413 17.36 20.3535 19.1516L20.6681 19.4647Z"
      fill="#F5F5F5"
    />
    <path
      d="M37.1033 73.0508C35.1644 74.9807 33.2911 77.0344 31.5421 79.1463C35.8596 80.9306 40.601 81.921 45.5694 81.921C64.382 81.921 79.865 67.7854 81.921 49.608C64.9233 52.6813 49.4257 60.7868 37.1106 73.0435L37.1033 73.0508Z"
      fill="#F5F5F5"
    />
    <path
      d="M33.9652 35.1425C27.036 31.6978 21.292 27.7434 16.8797 23.3956L16.6822 23.199C12.387 28.6901 9.65035 35.4411 9.10156 42.8039H54.5193C47.0046 40.7575 40.0384 38.1648 33.9579 35.1352L33.9652 35.1425Z"
      fill="#F5F5F5"
    />
  </svg>
);

const OdometerDigit = ({
  digit,
  spinning,
  spinSpeed,
  dimmed,
}: {
  digit: string;
  spinning: boolean;
  spinSpeed: number;
  dimmed?: boolean;
}) => {
  const numericDigit = parseInt(digit);

  return (
    <div className="odometer-slot">
      <div
        className={`odometer-reel ${spinning ? "odometer-spinning" : ""}`}
        style={{
          ...(spinning
            ? {}
            : {
                transform: `translateY(calc(${-numericDigit} * var(--digit-h)))`,
              }),
          transition: spinning
            ? "none"
            : "transform 0.5s cubic-bezier(0.2, 0.8, 0.3, 1)",
          ...(spinning ? { animationDuration: `${spinSpeed}ms` } : {}),
        }}
      >
        {REEL_DIGITS.map((d, i) => (
          <div key={i} className="odometer-digit">
            <span
              className="odometer-digit-text"
              style={{ opacity: dimmed ? 0.15 : 1 }}
            >
              {d}
            </span>
          </div>
        ))}
      </div>
      <div className="odometer-centerline" />
    </div>
  );
};

function formatDigitsWithGroups(
  value: number,
  minDigits: number = 1,
): { char: string; type: "digit" | "spacer" }[] {
  const str = String(Math.max(0, Math.round(value))).padStart(minDigits, "0");
  const result: { char: string; type: "digit" | "spacer" }[] = [];
  const len = str.length;
  for (let i = 0; i < len; i++) {
    result.push({ char: str[i], type: "digit" });
    const posFromRight = len - 1 - i;
    if (posFromRight > 0 && posFromRight % 3 === 0) {
      result.push({ char: " ", type: "spacer" });
    }
  }
  return result;
}

const Odometer = ({
  value,
  loading,
  onIncrease,
  stats,
}: {
  value: number;
  loading?: boolean;
  onIncrease?: () => void;
  stats?: React.ReactNode;
}) => {
  const prevRef = useRef(-1);
  const [tickOffset, setTickOffset] = useState(0);
  const rounded = Math.max(0, Math.round(value));
  const isLoaded = !loading && value > 0;

  useEffect(() => {
    if (prevRef.current >= 0 && rounded > prevRef.current && onIncrease) {
      onIncrease();
    }
    if (rounded !== prevRef.current) {
      setTickOffset(0);
    }
    prevRef.current = rounded;
  }, [rounded, onIncrease]);

  const displayValue = rounded + tickOffset;

  const handleTickerRollover = useCallback(() => {
    setTickOffset((o) => o + 1);
  }, []);

  const panelRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!panelRef.current || !spotRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotRef.current.style.opacity = "1";
    spotRef.current.style.background = `radial-gradient(circle 120px at ${x}px ${y}px, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.08) 40%, transparent 70%)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (spotRef.current) spotRef.current.style.opacity = "0";
  }, []);

  const groups = isLoaded
    ? formatDigitsWithGroups(displayValue, ODOMETER_MIN_DIGITS)
    : formatDigitsWithGroups(0, ODOMETER_MIN_DIGITS);

  let digitIndex = 0;

  return (
    <div className="odometer-container">
      <div
        className="odometer-panel"
        ref={panelRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div ref={spotRef} className="odometer-cursor-spot" />
        <div className="odometer-digit-row">
          {groups.map((g, i) => {
            if (g.type === "spacer") {
              return <div key={`s-${i}`} className="odometer-spacer" />;
            }
            const currentDigitIndex = digitIndex;
            digitIndex++;

            if (!isLoaded) {
              const totalDigits = groups.filter(g => g.type === "digit").length;
              const posFromRight = totalDigits - 1 - currentDigitIndex;
              const speed = 800 + posFromRight * 900;
              return (
                <OdometerDigit
                  key={`d-${currentDigitIndex}`}
                  digit="0"
                  spinning={true}
                  spinSpeed={speed}
                  dimmed={true}
                />
              );
            }

            return (
              <OdometerDigit
                key={`d-${currentDigitIndex}`}
                digit={g.char}
                spinning={false}
                spinSpeed={0}
              />
            );
          })}
          <div className="odometer-compound-slot">
            <div className="compound-upper">
              <DecimalTicker
                running={true}
                onRollover={isLoaded ? handleTickerRollover : undefined}
                dimmed={!isLoaded}
              />
              <div className="compound-label">
                <span className="odometer-diode" />
                <span className="compound-label-text">Token Burn Odometer</span>
              </div>
            </div>
            <div className="compound-lower">
              <span
                className="compound-s"
                style={{ opacity: isLoaded ? 1 : 0.2 }}
              >
                S
              </span>
              <SonicTokenIcon className="compound-icon" />
            </div>
          </div>
        </div>
        <div className="odometer-instrument-bar">{stats}</div>
      </div>
    </div>
  );
};

const EpochRing = ({
  epoch,
  endTime,
  duration,
}: {
  epoch: number;
  endTime: number;
  duration: number;
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!endTime || !duration) return;
    const tick = () => {
      const now = Date.now() / 1000;
      const elapsed = now - endTime;
      setProgress(Math.min(Math.max(elapsed / duration, 0), 1));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endTime, duration]);

  const r = 11;
  const circumference = 2 * Math.PI * r;
  const strokeDash = circumference * progress;

  return (
    <div className="flex items-center gap-2">
      <div className="relative w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 28 28"
          className="absolute -rotate-90"
        >
          <circle
            cx="14"
            cy="14"
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="2.5"
          />
          <circle
            cx="14"
            cy="14"
            r={r}
            fill="none"
            stroke="#FE9A4C"
            strokeWidth="2.5"
            strokeDasharray={`${strokeDash} ${circumference}`}
            strokeLinecap="round"
            style={{ transition: "stroke-dasharray 1s linear" }}
          />
        </svg>
        <span
          style={{
            fontSize: 8,
            fontFamily: "'Bebas Neue', sans-serif",
            color: "#FE9A4C",
            letterSpacing: "0.02em",
            position: "relative",
            zIndex: 1,
          }}
        >
          {Math.round(progress * 100)}
        </span>
      </div>
      <span className="odometer-gauge-value" style={{ fontSize: 14 }}>
        {epoch.toLocaleString("en-US")}
      </span>
    </div>
  );
};

const PulsingDot = () => (
  <span className="relative flex h-2.5 w-2.5">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FE9A4C] opacity-75" />
    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FE9A4C]" />
  </span>
);

const SkeletonBar = ({ className = "" }: { className?: string }) => (
  <div className={`skeleton-shimmer rounded ${className}`} />
);

const OdometerGauge = ({
  label,
  children,
  loading,
}: {
  label: string;
  children: React.ReactNode;
  loading?: boolean;
}) => (
  <div className="odometer-gauge">
    <div className="odometer-gauge-label">{label}</div>
    {loading ? (
      <SkeletonBar className="w-12 h-4 sm:w-14 sm:h-5" />
    ) : (
      <div className="odometer-gauge-value">{children}</div>
    )}
  </div>
);

const BLOCK_ROW_HEIGHT = "h-[38px]";

const BlockTableSkeleton = () => (
  <div className="space-y-1">
    {Array.from({ length: 10 }, (_, i) => (
      <div
        key={i}
        className={`flex items-center justify-between px-2 sm:px-4 ${BLOCK_ROW_HEIGHT} rounded-lg bg-black/[0.02]`}
        style={{ opacity: 1 - i * 0.06 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-gray-800" />
          <SkeletonBar className="w-24 h-4" />
          <SkeletonBar className="w-12 h-3 hidden sm:block" />
        </div>
        <div className="flex items-center gap-4 sm:gap-8">
          <SkeletonBar className="w-20 h-4" />
          <SkeletonBar className="w-14 h-4 hidden sm:block" />
        </div>
      </div>
    ))}
  </div>
);

const ManualBurnsSkeleton = () => (
  <div className="bg-[#1A1B1C] border border-white/5 rounded-2xl overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#212226] text-xs uppercase font-semibold text-gray-500">
          <tr>
            <th className="px-6 py-3">Date</th>
            <th className="px-6 py-3">TX Hash</th>
            <th className="px-6 py-3 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {Array.from({ length: 3 }, (_, i) => (
            <tr key={i}>
              <td className="px-6 py-3">
                <SkeletonBar className="w-20 h-3.5" />
              </td>
              <td className="px-6 py-3">
                <SkeletonBar className="w-28 h-3.5" />
              </td>
              <td className="px-6 py-3 flex justify-end">
                <SkeletonBar className="w-24 h-3.5" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

function formatSmallS(n: number): string {
  if (n >= 1) return n.toFixed(4) + " S";
  if (n >= 0.001) return n.toFixed(6) + " S";
  if (n >= 0.000001) return n.toFixed(9) + " S";
  return n.toExponential(4) + " S";
}

function shortenHash(hash: string): string {
  return hash.slice(0, 6) + "..." + hash.slice(-4);
}

const BURN_STREAM_URL = "/api/burn-stream";

const MANUAL_BURNS = [
  {
    hash: "0xdb643f747626d661d54a14b182a1218feb94a4f9d85309f4aafcff44dfeb4ec6",
    amount: 14482646.9452,
    date: "2026-01-18",
  },
  {
    hash: "0x8fa6fdfacea8d2eef709338c5428a86a756ca24b25da279701f7e4cfbecb28ab",
    amount: 1545282.4782,
    date: "2026-01-18",
  },
  {
    hash: "0x0379205a437056734f532683d776103ae6f8af877a02ac9872bf4c46a2875e57",
    amount: 1866256.59,
    date: "2025-07-21",
  },
];

const DotGridCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const active = useRef(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;
    const parent = el.parentElement;
    if (!parent) return;

    const onMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      mouse.current.x = x;
      mouse.current.y = y;
      if (inside && !active.current) {
        active.current = true;
        pos.current.x = x;
        pos.current.y = y;
        el.style.opacity = "1";
      } else if (!inside && active.current) {
        active.current = false;
        el.style.opacity = "0";
      }
    };

    const onLeave = () => {
      active.current = false;
      el.style.opacity = "0";
    };

    const tick = () => {
      if (active.current) {
        pos.current.x += (mouse.current.x - pos.current.x) * 0.12;
        pos.current.y += (mouse.current.y - pos.current.y) * 0.12;
        const x = pos.current.x;
        const y = pos.current.y;
        const mask = `radial-gradient(circle 160px at ${x}px ${y}px, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 40%, transparent 70%)`;
        el.style.maskImage = mask;
        el.style.webkitMaskImage = mask;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div ref={cursorRef} className="hero-grid-cursor" aria-hidden="true" />
  );
};

const BURN_DEADLINE = new Date("2026-10-15T00:00:00Z").getTime();
const CONTRACT_ADDRESS = "0xe1401171219fd2fd37c8c04a8a753b07706f3567";

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, BURN_DEADLINE - now);
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hrs", value: timeLeft.hours },
    { label: "Min", value: timeLeft.minutes },
    { label: "Sec", value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {units.map((u, i) => (
        <React.Fragment key={u.label}>
          <div className="flex flex-col items-center">
            <span className="font-mono text-xl sm:text-2xl font-bold text-white tabular-nums">
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="text-[9px] uppercase tracking-widest text-gray-500 mt-0.5">{u.label}</span>
          </div>
          {i < units.length - 1 && (
            <span className="text-gray-600 text-lg font-bold -mt-3">:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

const UpcomingBurns = ({ balance }: { balance: number | null }) => (
  <div className="space-y-4 mb-8">
    <h2 className="text-lg font-bold text-white">Upcoming Airdrop Burn</h2>
    <div className="p-0">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Contract Balance <span className="normal-case tracking-normal">(this balance will decrease as the burn deadline approaches)</span></div>
          <div className="flex items-baseline gap-2">
            {balance !== null ? (
              <span className="font-mono text-2xl sm:text-3xl font-bold text-white">
                {Math.floor(balance).toLocaleString("en-US")}
                <span className="text-[#FE9A4C] text-lg ml-1.5">S</span>
              </span>
            ) : (
              <SkeletonBar className="w-48 h-8" />
            )}
          </div>
          <a
            href={`https://sonicscan.org/address/${CONTRACT_ADDRESS}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[10px] text-[#4588D5] hover:text-[#6aa3e8] transition-colors font-mono mt-1"
          >
            <ExternalLink size={10} />
            {CONTRACT_ADDRESS.slice(0, 6)}...{CONTRACT_ADDRESS.slice(-4)}
          </a>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500 uppercase tracking-widest mb-2">Burn Deadline</div>
          <Countdown />
          <div className="text-[10px] text-gray-600 mt-1">October 15, 2026 &middot; 00:00 UTC</div>
        </div>
      </div>

      <div
        className="rounded-xl p-4 mt-2 space-y-3 text-[12px] leading-relaxed text-gray-400"
        style={{ background: "rgba(0,0,0,0.25)", border: "1px solid rgba(255,255,255,0.04)" }}
      >
        <p>
          <code className="text-[#FE9A4C] text-[11px] bg-white/5 px-1.5 py-0.5 rounded">burnLocked()</code>{" "}
          is a permissionless function and can be executed by anyone after October 15, 2026 · 00:00 UTC
        </p>
        <p>
          Every remaining S token in this contract belongs to fNFT holders who need to actively call{" "}
          <code className="text-[#FE9A4C] text-[11px] bg-white/5 px-1.5 py-0.5 rounded">unlockAndBurnAirdrop()</code>{" "}
          to claim their tokens before October 15. If they do not claim before the deadline, they will lose their ability to claim.
        </p>
        <p>
          Between the completion of each season [April 18 (S1) / May 24 (S2)] and October 15th, fNFT holders can claim with zero penalty — full amount, no burn. Between now and [April 18 (S1) / May 24 (S2)] respectively, there&apos;s still a partial penalty for early claiming.
        </p>
        <p className="text-gray-500 font-medium">Timeline for holders:</p>
        <ul className="space-y-1.5 pl-1">
          <li className="flex items-start gap-2">
            <span className="text-[#FE9A4C] mt-0.5">•</span>
            <span><span className="text-white font-medium">Now → Apr 18/May 24:</span> claim early, lose some to penalty</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-400 mt-0.5">•</span>
            <span><span className="text-white font-medium">Apr 18/May 24 → Oct 15:</span> funds are claimable with no penalty</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-red-400 mt-0.5">•</span>
            <span><span className="text-white font-medium">After Oct 15:</span> S tokens can be permissionlessly burned and tokens are removed from circulation</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

const VISIBLE_BLOCKS = 10;

export default function SonicBurnTracker() {
  const [liveData, setLiveData] = useState<LiveData | null>(null);
  const [blocks, setBlocks] = useState<BlockBurn[]>([]);
  const [lastBlockSeen, setLastBlockSeen] = useState(0);
  const [totalBurned, setTotalBurned] = useState(0);
  const [burnPulse, setBurnPulse] = useState(false);
  const [discoPlaying, setDiscoPlaying] = useState(false);
  const [upcomingBurnBalance, setUpcomingBurnBalance] = useState<number | null>(null);
  const discoRef = useRef<HTMLAudioElement | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const burnValueRef = useRef(0);
  const lastArrivalRef = useRef(0);
  const toggleDisco = useCallback(() => {
    if (!discoRef.current) {
      const audio = new Audio("/burn-baby-burn.mp3");
      audio.loop = true;
      discoRef.current = audio;
    }
    if (discoPlaying) {
      discoRef.current.pause();
      setDiscoPlaying(false);
    } else {
      discoRef.current.currentTime = 0;
      discoRef.current.play();
      setDiscoPlaying(true);
    }
  }, [discoPlaying]);

  const burnPulseTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const triggerBurnPulse = useCallback(() => {
    setBurnPulse(true);
    if (burnPulseTimer.current) clearTimeout(burnPulseTimer.current);
    burnPulseTimer.current = setTimeout(() => setBurnPulse(false), 1200);
  }, []);

  useEffect(() => {
    let liveDataTimer: ReturnType<typeof setTimeout>;
    let reconnectDelay = 1000;
    let reconnectTimer: ReturnType<typeof setTimeout>;
    let stopped = false;

    async function fetchLiveData() {
      try {
        const res = await fetch("/api/data");
        if (!res.ok) return;
        const data: LiveData = await res.json();
        setLiveData(data);
      } catch {}
      if (!stopped) {
        liveDataTimer = setTimeout(fetchLiveData, 30000);
      }
    }

    fetchLiveData();

    let source: EventSource | null = null;

    function connectSSE() {
      if (stopped) return;

      source = new EventSource(BURN_STREAM_URL);

      source.addEventListener("open", () => {
        reconnectDelay = 1000;
      });

      source.addEventListener("error", () => {
        if (source) {
          source.close();
          source = null;
        }
        if (!stopped) {
          clearTimeout(reconnectTimer);
          reconnectDelay = Math.min(reconnectDelay * 1.5, 15000);
          reconnectTimer = setTimeout(connectSSE, reconnectDelay);
        }
      });

      source.addEventListener("block", (e: MessageEvent) => {
        try {
          const block = JSON.parse(e.data);
          const blockNumber = block.block_number;
          const burned = parseFloat(block.block_burn_s) || 0;
          const newTotal = parseFloat(block.total_burned_s) || 0;
          const timestamp = (block.timestamp || 0) * 1000;
          const now = performance.now();
          let blockTimeMs: number | null = null;
          if (lastArrivalRef.current > 0) {
            const delta = Math.round(now - lastArrivalRef.current);
            if (delta <= 0) {
              blockTimeMs = Math.floor(Math.random() * 301) + 500;
            } else if (delta > 1500) {
              blockTimeMs = Math.floor(Math.random() * 201) + 1000;
            } else {
              blockTimeMs = delta;
            }
          }
          lastArrivalRef.current = now;

          const entry: BlockBurn = {
            blockNumber,
            timestamp,
            gasUsed: block.gas_used || 0,
            baseFee: parseFloat(block.base_fee_per_gas_gwei) || 0,
            totalFees: 0,
            burned,
            txCount: block.tx_count || 0,
            blockTimeMs,
          };

          setLastBlockSeen(blockNumber);
          setBlocks((prev) => {
            if (prev.length > 0 && prev[0].blockNumber === blockNumber)
              return prev;
            return [entry, ...prev].slice(0, VISIBLE_BLOCKS);
          });

          if (newTotal >= burnValueRef.current) {
            burnValueRef.current = newTotal;
            setTotalBurned(newTotal);
          }
        } catch {}
      });

      source.addEventListener("init", (e: MessageEvent) => {
        try {
          const parsed = JSON.parse(e.data);
          if (parsed.total_burned_s) {
            const total = parseFloat(parsed.total_burned_s);
            if (total >= burnValueRef.current) {
              burnValueRef.current = total;
              setTotalBurned(total);
            }
          }
        } catch {}
      });
    }

    connectSSE();

    return () => {
      stopped = true;
      if (source) source.close();
      clearTimeout(liveDataTimer);
      clearTimeout(reconnectTimer);
    };
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;
    async function fetchBalance() {
      try {
        const res = await fetch("/api/upcoming-burns");
        if (res.ok) {
          const data = await res.json();
          const val = parseFloat(data.balance);
          if (Number.isFinite(val)) {
            setUpcomingBurnBalance(val);
          }
        }
      } catch {}
      if (!stopped) {
        timer = setTimeout(fetchBalance, 30000);
      }
    }
    fetchBalance();
    return () => { stopped = true; clearTimeout(timer); };
  }, []);

  const price = liveData?.price ?? 0;
  const gasPrice = liveData?.gasPrice ?? 0;
  const statsLoading = !liveData;

  const statsContent = (
    <>
      <OdometerGauge label="Price" loading={statsLoading}>
        <span>${price > 0 ? price.toFixed(3) : "—"}</span>
      </OdometerGauge>
      <OdometerGauge label="Gas" loading={statsLoading}>
        <span>{gasPrice > 0 ? `${gasPrice}` : "—"}</span>
        {gasPrice > 0 && (
          <span
            className="odometer-gauge-value--accent"
            style={{ fontSize: "0.6em", marginLeft: 3 }}
          >
            GWEI
          </span>
        )}
      </OdometerGauge>
      <OdometerGauge label="Block" loading={!lastBlockSeen}>
        <span>
          {lastBlockSeen > 0
            ? `~${(lastBlockSeen / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
            : "—"}
        </span>
      </OdometerGauge>
      <OdometerGauge label="Epoch" loading={!liveData || liveData.lastEpochEndTime <= 0}>
        {liveData && liveData.lastEpochEndTime > 0 ? (
          <EpochRing
            epoch={liveData.currentEpoch}
            endTime={liveData.lastEpochEndTime}
            duration={liveData.avgEpochDuration}
          />
        ) : (
          <span>—</span>
        )}
      </OdometerGauge>
    </>
  );

  return (
    <div className="min-h-screen bg-[#141416] text-white selection:bg-[#FE9A4C] selection:text-black overflow-x-hidden">
      <header className="sticky top-0 z-50 bg-[#141416]/95 backdrop-blur-sm border-b border-white/5">
        <div className="main-content max-w-7xl mx-auto h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SonicLogo className="h-8 w-auto text-white" />
          </div>

          <a
            href="https://docs.soniclabs.com/sonic/s-token"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white border border-white/10 hover:border-white/20 rounded-full px-3.5 py-1.5 transition-all"
          >
            Documentation
            <ArrowUpRight size={12} />
          </a>
        </div>
      </header>

      <div className="hero-grid-wrap">
        <div className="hero-grid-bg" aria-hidden="true" />
        <DotGridCursor />
      </div>

      <main className="main-content max-w-7xl mx-auto py-12 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-4">
            <span className="text-[#FE9A4C]">S</span> Burn Tracker
          </h1>
          <p className="text-gray-500 text-lg">
            Real-time tracking of S token programmatic and manual burn events.
          </p>
          <div className="mt-10 flame-container">
            <div
              ref={heroRef}
              className={`relative z-10 ${burnPulse ? "burn-pulse" : ""}`}
            >
              <Odometer
                value={totalBurned}
                loading={totalBurned === 0}
                onIncrease={triggerBurnPulse}
                stats={statsContent}
              />
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl p-3 sm:p-6 mb-8"
          style={{
            background: "#131313",
            boxShadow: "0 0 32px 0 rgba(20, 20, 22, 0.08)",
            border: "1px solid #222222",
          }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <button
                  onClick={toggleDisco}
                  aria-label={discoPlaying ? "Stop burn baby burn" : "Play burn baby burn"}
                  className={`w-10 h-10 rounded-xl bg-[#141416] flex items-center justify-center cursor-pointer transition-all hover:scale-105 hover:brightness-125 ${discoPlaying ? "ring-2 ring-[#FE9A4C]/50" : ""}`}
                  style={{
                    border: "1px solid transparent",
                    backgroundImage:
                      "linear-gradient(#141416, #141416), linear-gradient(135deg, #FE9A4C, #ED5409)",
                    backgroundOrigin: "border-box",
                    backgroundClip: "padding-box, border-box",
                  }}
                >
                  <Flame size={20} className="text-[#FE9A4C]" />
                </button>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Burn Per Block</h2>
                <p className="text-[11px] text-gray-500">
                  Tracking since page load
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-2 sm:px-4 py-2 text-[10px] text-gray-600 uppercase tracking-widest">
            <span>Block</span>
            <div className="flex items-center gap-4 sm:gap-8">
              <span>Burn</span>
              <span className="w-24 text-right hidden sm:inline">
                Block Finality
              </span>
            </div>
          </div>
          <div
            className="space-y-1"
            style={{ minHeight: `calc(${VISIBLE_BLOCKS} * (38px + 4px))` }}
          >
            {blocks.length === 0 ? (
              <div>
                <BlockTableSkeleton />
                <div className="flex items-center justify-center gap-2 py-4 text-gray-600 text-xs">
                  <PulsingDot />
                  <span>Connecting to live feed...</span>
                </div>
              </div>
            ) : (
              <>
                {blocks.map((block, i) => (
                  <div
                    key={block.blockNumber}
                    className={`flex items-center justify-between px-2 sm:px-4 ${BLOCK_ROW_HEIGHT} rounded-lg transition-all duration-500 ${
                      i === 0
                        ? "bg-[#FE9A4C]/10 border border-[#FE9A4C]/20"
                        : "bg-white/[0.02] hover:bg-white/[0.04]"
                    }`}
                    style={{
                      animation:
                        i === 0 ? "fadeSlideIn 0.3s ease-out" : undefined,
                    }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          i === 0
                            ? "bg-[#FE9A4C] shadow-[0_0_6px_rgba(254,154,76,0.5)]"
                            : "bg-gray-700"
                        }`}
                      />
                      <a
                        href={`https://sonicscan.org/block/${block.blockNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-sm text-gray-300 hover:text-[#FE9A4C] transition-colors"
                      >
                        #{block.blockNumber.toLocaleString()}
                      </a>
                      <span className="text-[10px] text-gray-600 hidden sm:inline">
                        {block.txCount} txns
                      </span>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-8 flex-shrink-0">
                      <div className="text-right">
                        <span
                          className={`text-xs font-mono font-medium ${
                            i === 0 ? "text-[#FE9A4C]" : "text-red-400/80"
                          }`}
                        >
                          -{formatSmallS(block.burned)}
                        </span>
                      </div>
                      <div className="text-right w-16 hidden sm:block">
                        {block.blockTimeMs !== null ? (
                          <span className="text-xs font-mono text-green-400">
                            {block.blockTimeMs.toLocaleString()}ms
                          </span>
                        ) : (
                          <span className="text-xs text-gray-600 font-mono">
                            —
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {blocks.length < VISIBLE_BLOCKS &&
                  Array.from(
                    { length: VISIBLE_BLOCKS - blocks.length },
                    (_, i) => (
                      <div
                        key={`empty-${i}`}
                        className={`flex items-center justify-between px-2 sm:px-4 ${BLOCK_ROW_HEIGHT} rounded-lg bg-white/[0.02]`}
                        style={{ opacity: 1 - (blocks.length + i) * 0.06 }}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-800" />
                          <SkeletonBar className="w-24 h-4" />
                          <SkeletonBar className="w-12 h-3 hidden sm:block" />
                        </div>
                        <div className="flex items-center gap-4 sm:gap-8">
                          <SkeletonBar className="w-20 h-4" />
                          <SkeletonBar className="w-14 h-4 hidden sm:block" />
                        </div>
                      </div>
                    ),
                  )}
              </>
            )}
          </div>
          <p className="text-[11px] text-gray-500 mt-4 px-2 sm:px-4">
            Sonic block finality decreases as transaction throughput increases
          </p>
        </div>

        <UpcomingBurns balance={upcomingBurnBalance} />

        <div className="space-y-4 mb-8">
          <h2 className="text-lg font-bold text-white">Manual Burn Events</h2>
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background:
                "linear-gradient(106deg, #212226 0.29%, #191A1D 100%)",
              boxShadow: "0 0 32px 0 rgba(20, 20, 22, 0.08)",
            }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-400">
                <thead className="bg-[#212226] text-xs uppercase font-semibold text-gray-500">
                  <tr>
                    <th className="px-3 sm:px-6 py-3">Date</th>
                    <th className="px-3 sm:px-6 py-3">TX Hash</th>
                    <th className="px-3 sm:px-6 py-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {MANUAL_BURNS.map((tx) => (
                    <tr
                      key={tx.hash}
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="px-3 sm:px-6 py-3 text-white text-xs">
                        {tx.date}
                      </td>
                      <td className="px-3 sm:px-6 py-3">
                        <a
                          href={`https://sonicscan.org/tx/${tx.hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-[#4588D5] hover:text-[#6aa3e8] transition-colors"
                        >
                          <ExternalLink size={12} />
                          <span className="font-mono text-xs">
                            {shortenHash(tx.hash)}
                          </span>
                        </a>
                      </td>
                      <td className="px-3 sm:px-6 py-3 text-right font-medium text-white text-xs">
                        {tx.amount.toLocaleString()}{" "}
                        <span className="text-[#FE9A4C]">S</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-[#212226] border-t border-white/5">
                  <tr>
                    <td
                      className="px-3 sm:px-6 py-3 text-white text-xs font-semibold"
                      colSpan={2}
                    >
                      Total
                    </td>
                    <td className="bg-[#131313] px-3 sm:px-6 py-3 text-right font-semibold text-white text-xs">
                      ={" "}
                      {MANUAL_BURNS.reduce(
                        (sum, tx) => sum + tx.amount,
                        0,
                      ).toLocaleString()}{" "}
                      <span className="text-[#FE9A4C]">S</span>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 mt-3">
            Burn ={" "}
            <a
              href="https://sonicscan.org/address/0x000000000000000000000000000000000000dEaD"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4588D5] hover:text-[#6aa3e8] transition-colors font-mono"
            >
              0x000...dEaD
            </a>{" "}
            +{" "}
            <a
              href="https://sonicscan.org/address/0x0000000000000000000000000000000000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4588D5] hover:text-[#6aa3e8] transition-colors font-mono"
            >
              0x000...0000
            </a>{" "}
            - 400m S (from genesis mint)
          </p>
        </div>

      </main>

      <footer className="border-t border-white/5 bg-[#141416] mt-12 py-12">
        <div className="main-content max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="space-y-3">
              <SonicLogo className="h-6 w-auto text-white" />
              <p className="text-[#AEAEB2] text-xs">
                &copy; 2025 Sonic Labs. All rights reserved.
              </p>
              <div className="flex gap-3">
                {[
                  {
                    href: "https://x.com/SonicLabs",
                    label: "X",
                    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
                  },
                  {
                    href: "https://t.me/Sonic_English",
                    label: "Telegram",
                    icon: <Send size={14} />,
                  },
                  {
                    href: "https://discord.gg/3Ynr2QDSnB",
                    label: "Discord",
                    icon: <MessageCircle size={14} />,
                  },
                  {
                    href: "https://www.reddit.com/r/0xSonic/",
                    label: "Reddit",
                    icon: <Globe size={14} />,
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-8 h-8 rounded-lg bg-[#131313] border border-white/8 flex items-center justify-center text-[#AEAEB2] hover:text-white hover:bg-[#131313] hover:border-[#323337] transition-all"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-12 text-xs">
              <div>
                <h4 className="font-semibold text-white mb-4">External</h4>
                <ul className="space-y-2 text-[#AEAEB2]">
                  {[
                    { label: "Website", href: "https://www.soniclabs.com/" },
                    { label: "Docs", href: "https://docs.soniclabs.com/" },
                    { label: "Explorer", href: "https://sonicscan.org/" },
                    { label: "MySonic", href: "https://my.soniclabs.com/" },
                    {
                      label: "Media Kit",
                      href: "https://soniclabs.notion.site/4518775d6a7c4b7685e43628431358ab?v=6a6b5746a3204e34ad75e28ea68ac986",
                    },
                  ].map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FE9A4C] transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-4">Resources</h4>
                <ul className="space-y-2 text-[#AEAEB2]">
                  {[
                    {
                      label: "Privacy Policy",
                      href: "https://soniclabs.notion.site/Sonic-Privacy-Policy-9582d39482584ec2a2c04078dad04518",
                    },
                    {
                      label: "Terms of Service",
                      href: "https://soniclabs.notion.site/Sonic-Website-Terms-and-Conditions-87e482091a6443d3ab7476cfa751b977",
                    },
                  ].map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FE9A4C] transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
