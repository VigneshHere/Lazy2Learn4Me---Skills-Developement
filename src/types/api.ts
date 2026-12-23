export interface HealthResponse {
  status: 'ok';
  service: string;
  phase: number;
  version: string;
  timestamp: string;
  database: 'planned-not-connected';
}
