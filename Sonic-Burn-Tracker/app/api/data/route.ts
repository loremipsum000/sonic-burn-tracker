import { NextResponse } from 'next/server';
import { getAllData } from '@/app/lib/sonic';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

let cachedData: Record<string, unknown> | null = null;
let cacheTime = 0;
const CACHE_TTL = 15000;

export async function GET() {
  try {
    if (cachedData && Date.now() - cacheTime < CACHE_TTL) {
      return NextResponse.json(cachedData, {
        headers: { 'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=30' },
      });
    }

    const data = await getAllData();

    cachedData = { ...data };
    cacheTime = Date.now();

    return NextResponse.json(cachedData, {
      headers: { 'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=30' },
    });
  } catch (error) {
    console.error('Data fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      { status: 500 }
    );
  }
}
