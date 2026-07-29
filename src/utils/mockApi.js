// Mock API layer — simulates a backend so the frontend can be built and
// tested independently of a real server (decoupled development).

/**
 * Simulates saving a draft to a backend.
 * Randomly fails ~25% of the time to make retry logic meaningful.
 */
export function saveDraftMock(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!data.content || data.content.trim().length === 0) {
        reject({ error: "Invalid data: content is required." });
        return;
      }
      const shouldFail = Math.random() < 0.25;
      if (shouldFail) {
        reject({ error: "Network error while saving draft." });
        return;
      }
      resolve({
        success: true,
        draft: {
          ...data,
          id: data.id ?? crypto.randomUUID(),
          savedAt: new Date().toISOString(),
        },
      });
    }, 800);
  });
}

/**
 * Fault-tolerant retry wrapper.
 * Retries the given async function up to `retries` times with a fixed
 * delay between attempts before finally throwing.
 */
export async function retry(fn, retries = 3, delayMs = 600) {
  try {
    return await fn();
  } catch (err) {
    if (retries > 0) {
      await new Promise((res) => setTimeout(res, delayMs));
      return retry(fn, retries - 1, delayMs);
    }
    throw new Error(err?.error || "Failed after multiple retries.");
  }
}
