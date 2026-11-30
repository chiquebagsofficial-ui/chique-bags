import { after } from "next/server";

/**
 * Runs a slow side effect (an email) after the response has gone out, without making the customer wait for it.
 *
 * A bare `void promise` is not safe on Vercel: once the response is sent the function can be frozen, and an SMTP
 * connection that was half open then fails with "Greeting never received". `after()` tells the platform to keep the
 * function alive until the work finishes. Outside a request (scripts, tests) it simply runs the work right away.
 */
export function inBackground(work: () => Promise<unknown>): void {
  const run = () => work().catch((err) => console.error("[background] failed", err));
  try {
    after(run);
  } catch {
    void run();
  }
}
