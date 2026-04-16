# Sonic Burn Tracker

## Overview
A Next.js web application for real-time block-by-block tracking of Sonic (S) token supply mechanics. Features a live block feed that updates every ~1s with sub-second finality times, an odometer-style hero number, and an epoch progress bar.

## Tech Stack
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Blockchain**: ethers.js v6 (SFC contract + block data via RPC)
- **Fonts**: Bebas Neue (self-hosted, odometer digits), Urbanist 300/500/700 (Google Fonts, body text)

## Data Sources
- **Burn SSE Stream** (`sonic-burn-tracker.up.railway.app/burn/stream`) - Proxied through `/api/burn-stream` (server-side, API key auth via `BURN_STREAM_API_KEY`)
- **Sonic RPC** (`rpc.soniclabs.com`) - SFC contract queries for epoch data, fee distribution, total supply
- **CoinGecko API** - S token price (sonic-3)

## Color Palette
- **Body background**: `#141416`
- **Panel background**: `#1A1B1C`
- **Panel gradient**: `linear-gradient(106deg, #212226 0.29%, #191A1D 100%)`
- **Panel shadow**: `0 0 32px 0 rgba(20, 20, 22, 0.08)`
- **Secondary bg**: `#212226`

## Sonic Fee Distribution (from on-chain ConstantsManager)
- **90% → FeeM Treasury**: Distributed to app developers via Fee Monetization program
- **5% → Direct Burn**: Subtracted from totalSupply (burntFeeShare)
- **5% → Validators**: But 50% of this is also burned (extraRewardsBurnRatio = 0.50)
- **Effective burn = 7.5%** (5% direct + 2.5% extra from validator share)
- **Net validator share = 2.5%** (after extra burn deduction)
- All three params read live from ConstantsManager via SFC.constsAddress(), cached 1hr

## Key Contracts & Addresses
- **SFC Contract**: `0xFC00FACE00000000000000000000000000000000`
- **ConstantsManager**: `0xC7262D6Cd7d748Df8577D29f1e03059FF62b62CC`
- **Dead Address**: `0x000000000000000000000000000000000000dEaD`
- **Zero Address**: `0x0000000000000000000000000000000000000000`
- **Initial Supply**: 3,175,000,000 S (from FTM migration on 2024-12-18)

## Project Structure
- `app/` - Next.js App Router pages and layouts
  - `page.tsx` - Main dashboard with odometer, stats bar, live block feed (10 blocks max), manual burns table
  - `layout.tsx` - Root layout with Urbanist font, favicon with dark/light mode support, Open Graph + Twitter Card meta tags
  - `globals.css` - Odometer styles, epoch progress, flame effects, burn pulse, new color palette
  - `lib/sonic.ts` - SFC contract, epoch snapshots, fee distribution, epoch timing data
  - `api/data/route.ts` - API for live stats with 15s cache (includes epoch timing)
- `public/`
  - `BebasNeue-Regular.ttf` - Bebas Neue font for odometer
  - `burn-baby-burn.mp3` - Easter egg audio (Disco Inferno 0:32-2:00)
  - `favicon-light.svg` - Sonic logo favicon for light browser theme (dark icon)
  - `favicon-dark.svg` - Sonic logo favicon for dark browser theme (light icon)
  - `og-image.jpg` - Social media link preview image (1200×630, odometer screenshot)

## Hero Section - Odometer
- Dieter Rams-inspired mechanical counter with individual digit slots
- Digits roll vertically like a physical odometer using CSS transform translateY
- Rounded number (no decimals), slots generated dynamically based on digit count
- **No commas** - uses small gap spacers between digit groups (every 3 digits)
- **Unified component** — no separate skeleton; single `Odometer` component handles both loading (all digits spinning dim, `loading=true`) and live state with identical DOM structure for seamless transition
- **ODOMETER_MIN_DIGITS = 8** — padStart ensures consistent slot count in both loading and loaded states, preventing layout shift
- **Instrument panel** — stats rendered as `OdometerGauge` compartments with engraved uppercase labels, Bebas Neue values, thin border dividers, recessed background gradient, and center tick marks (Dieter Rams/Braun style)
- Top/bottom 40% shadow gradients simulate cylindrical drum depth
- Slot background uses subtle vertical gradient for 3D bevel effect
- Dark grey centerline through each slot (subtle axis effect)
- Fixed orange "S" suffix slot on the right
- Value = total_burned_s (fee-based burns from Railway SSE)
- Responsive: 64px mobile, 100px tablet, 120px desktop digit heights
- Continuous spinning animation: rightmost 3 digits spin continuously at decreasing speeds (400ms, 2000ms, 8000ms)
- Reel contains 11 frames (0-9 + extra 0) for seamless loop via CSS @keyframes odometer-spin
- CSS animation uses split properties (animation-name, animation-timing-function, animation-iteration-count) not shorthand
- Burn pulse uses only filter/drop-shadow effects, no scale transform

## SSE Connection
- Proxied through `/api/burn-stream` (server-side, API key in env var)
- Manual reconnection with exponential backoff (1s → 15s max, ×1.5 factor)
- Prevents EventSource auto-reconnect by calling close() in error handler
- Guards against timer stacking by clearing previous reconnect timer
- Block feed always shows VISIBLE_BLOCKS (10) rows: real blocks + skeleton placeholders filling remaining space
- Block table container has minHeight to prevent layout jumps as rows load

## Dev Environment
- `allowedDevOrigins`: uses `**.replit.dev` pattern (recursive wildcard) for multi-level subdomain matching
- `reactStrictMode: false` to prevent double-mount SSE connections

## Epoch Ring
- Circular SVG progress ring inside the odometer stats bar
- Shows percentage inside ring and epoch number beside it
- Progress calculated from: lastEpochEndTime + avgEpochDuration
- Updates every 1 second

## Manual Burns Table
- 3 hardcoded manual burn transactions with dates, tx hashes, amounts
- TX hash links use #4588D5 (blue), hover #6aa3e8
- Amount column: white text with orange `<span>S</span>` (#FE9A4C)
- Total row with sum, same styling
- Note below explaining burn calculation with hyperlinked dead/zero addresses (also #4588D5)

## API Routes
- `api/data/route.ts` - Aggregated stats (price, gas, supply, epoch data) with 15s server cache
- `api/burn-stream/route.ts` - Server-side SSE proxy to Railway burn stream. Uses `BURN_STREAM_API_KEY` env var for auth. Node.js http/https for proper streaming.
- `api/upcoming-burns/route.ts` - Reads native S balance of fNFT airdrop contract (`0xe1401171219fd2fd37c8c04a8a753b07706f3567`) with 30s cache

## Upcoming Burns Section
- Displays contract balance (S tokens remaining in fNFT airdrop contract)
- Live countdown to October 15, 2026 00:00 UTC (burn deadline)
- Info box explaining `burnLocked()`, `unlockAndBurnAirdrop()`, and holder timeline
- Balance refreshes every 30s

## Live Data Flow
1. Browser connects to `/api/burn-stream` (server-side proxy to Railway, auth via BURN_STREAM_API_KEY)
2. On `init` event: set initial total_burned_s
3. On `block` event: prepend to block feed, update odometer if total increased
4. Block finality uses performance.now() delta; clamped 500-1200ms for edge cases
5. `/api/data` fetched every 30s for price, gas, epoch data
6. `/api/upcoming-burns` fetched every 30s for fNFT contract balance
7. Odometer digits roll with 1.2s cubic-bezier transition
8. Burn pulse animation + burst embers trigger on value increase

## Hero Background
- CSS dot grid pattern behind hero section using `radial-gradient` (1px white dots, 14px spacing)
- Masked with `radial-gradient` ellipse for soft center-focused fade
- Absolute positioned, `pointer-events: none`, `z-index: 0`

## Easter Egg
- Flame icon button with gradient border (backgroundClip trick) and dark interior, orange icon
- Pulsing "click me" speech bubble on first visit
- Plays Disco Inferno clip on loop; toggles on/off

## Performance
- Odometer uses CSS transforms (GPU-accelerated) for digit rolling
- No backdrop-filter/blur on scrollable elements
- Block list capped at 10 entries (VISIBLE_BLOCKS)
- Epoch progress uses setInterval(1s) not rAF
- SSE connection for real-time data (no polling)
