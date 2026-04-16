import { NextRequest } from 'next/server';
import http from 'http';
import https from 'https';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 300;

const BURN_STREAM_URL = process.env.BURN_STREAM_URL || 'https://sonic-burn-tracker.up.railway.app/burn/stream';

export async function GET(req: NextRequest) {
  const apiKey = process.env.BURN_STREAM_API_KEY;
  if (!apiKey) {
    return new Response('BURN_STREAM_API_KEY not configured', { status: 500 });
  }

  const url = new URL(BURN_STREAM_URL);
  const isHttps = url.protocol === 'https:';
  const transport = isHttps ? https : http;

  const reqHeaders: Record<string, string> = {
    'Accept': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Authorization': `Bearer ${apiKey}`,
  };

  return new Promise<Response>((resolve) => {
    const upstreamReq = transport.get(
      {
        hostname: url.hostname,
        port: url.port || (isHttps ? 443 : 80),
        path: url.pathname + url.search,
        headers: reqHeaders,
      },
      (res) => {
        if (res.statusCode !== 200) {
          res.resume();
          resolve(new Response(`Upstream returned ${res.statusCode}`, { status: 502 }));
          return;
        }

        const stream = new ReadableStream({
          start(controller) {
            res.on('data', (chunk: Buffer) => {
              try {
                controller.enqueue(chunk);
              } catch {}
            });

            res.on('end', () => {
              try {
                controller.close();
              } catch {}
            });

            res.on('error', () => {
              try {
                controller.close();
              } catch {}
            });

            req.signal.addEventListener('abort', () => {
              upstreamReq.destroy();
            });
          },
        });

        resolve(
          new Response(stream, {
            headers: {
              'Content-Type': 'text/event-stream',
              'Cache-Control': 'no-cache, no-transform',
              'Connection': 'keep-alive',
              'X-Accel-Buffering': 'no',
            },
          }),
        );
      },
    );

    upstreamReq.on('error', () => {
      resolve(new Response('Failed to connect to upstream', { status: 502 }));
    });
  });
}
