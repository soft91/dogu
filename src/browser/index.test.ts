import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getCookie, setCookie } from "./index";

describe("cookies", () => {
  beforeEach(() => {
    vi.stubGlobal("window", {});
    vi.stubGlobal("document", { cookie: "" });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("reads back names that need encoding", () => {
    setCookie("사용자 이름", "도구 1");
    expect(getCookie("사용자 이름")).toBe("도구 1");
  });

  it("reads unencoded names set elsewhere", () => {
    document.cookie = "other=1; filter[tag]=react";
    expect(getCookie("filter[tag]")).toBe("react");
    expect(getCookie("missing")).toBeUndefined();
  });
});
