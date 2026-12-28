type PollingOptions = {
  attempts: number;
  intervalMs: number;
};

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function waitForVerified(
  check: () => Promise<boolean>,
  { attempts, intervalMs }: PollingOptions,
): Promise<boolean> {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    if (await check().catch(() => false)) return true;
    if (attempt < attempts) await delay(intervalMs);
  }
  return false;
}
