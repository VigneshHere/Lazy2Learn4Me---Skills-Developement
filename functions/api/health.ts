/**
 * Cloudflare Pages Function — Health Check Endpoint
 * Route: GET /api/health
 *
 * Returns basic service status for Phase 1 without requiring a database binding.
 */
interface HealthPayload {
  status: 'ok';
  service: string;
  phase: number;
  version: string;
  timestamp: string;
  database: 'planned-not-connected';
}

export const onRequestGet: PagesFunction = async () => {
  const payload: HealthPayload = {
    status: 'ok',
    service: 'lazy2learn4me-academy',
    phase: 1,
    version: '0.1.0',
    timestamp: new Date().toISOString(),
    database: 'planned-not-connected',
  };

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
};
