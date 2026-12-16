/** When the site starts, and every 10 minutes after, send any emails still waiting. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { sendOutbox } = await import("@/lib/mail");
  void sendOutbox();
  setInterval(() => void sendOutbox(), 10 * 60_000).unref();
}
