import { describe, expect, it } from "vitest";
import { pLimit } from "./index";

describe("pLimit", () => {
  it("never exceeds the limit when calls arrive while a slot is handed over", async () => {
    const run = pLimit(1);
    let active = 0;
    let maxActive = 0;
    const job = async () => {
      active += 1;
      maxActive = Math.max(maxActive, active);
      await new Promise((resolve) => setTimeout(resolve, 1));
      active -= 1;
    };

    const pending = [run(async () => {}), run(job)];
    for (let i = 0; i < 8; i += 1) {
      pending.push(run(job));
      await Promise.resolve();
    }
    await Promise.all(pending);

    expect(maxActive).toBe(1);
  });

  it("releases the slot after a rejection", async () => {
    const run = pLimit(1);
    const failed = run(() => Promise.reject(new Error("fail")));
    const queued = run(async () => "queued");

    await expect(failed).rejects.toThrow("fail");
    await expect(queued).resolves.toBe("queued");
    await expect(run(async () => "later")).resolves.toBe("later");
  });
});
