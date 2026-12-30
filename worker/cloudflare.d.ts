/* Only the parts of Cloudflare's types that this Worker uses. */
declare module "cloudflare:email" {
  export class EmailMessage {
    constructor(from: string, to: string, raw: string);
  }
}
interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<{ meta: { changes: number } }>;
  all(): Promise<{ results: unknown[] }>;
}
interface Env {
  DB: { prepare(sql: string): D1Statement };
  ASSETS: { fetch(request: Request): Promise<Response> };
  FORM_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  LEADS_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  MAIL: { send(message: unknown): Promise<unknown> };
  /* Secrets, set with "wrangler secret put". */
  LEADS_KEY?: string;
  NOTIFY_TO?: string;
}
interface Context {
  waitUntil(work: Promise<unknown>): void;
}
