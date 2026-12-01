import { describe, expect, it } from "vitest";
import { normalizeUrl, repoOf } from "../scripts/lib/data.ts";

describe("normalizeUrl", () => {
  it("ignores case on GitHub paths, www, trailing slashes, and fragments", () => {
    expect(normalizeUrl("https://www.GitHub.com/vLLM-Project/vLLM/#readme")).toBe("github.com/vllm-project/vllm");
  });
  it("keeps path case elsewhere", () => {
    expect(normalizeUrl("https://example.com/Docs/Page/")).toBe("example.com/Docs/Page");
  });
  it("treats arXiv abs, html, and pdf links as the same paper", () => {
    expect(normalizeUrl("https://arxiv.org/html/2607.16241")).toBe("arxiv.org/abs/2607.16241");
    expect(normalizeUrl("https://arxiv.org/pdf/2607.16241v2.pdf")).toBe("arxiv.org/abs/2607.16241");
    expect(normalizeUrl("https://www.arxiv.org/abs/2607.16241v1")).toBe("arxiv.org/abs/2607.16241");
  });
});

describe("repoOf", () => {
  it("derives owner/name from repository-root URLs only", () => {
    expect(repoOf({ url: "https://github.com/ggml-org/llama.cpp" })).toBe("ggml-org/llama.cpp");
    expect(repoOf({ url: "https://github.com/ggml-org/llama.cpp/tree/master/tools" })).toBeUndefined();
    expect(repoOf({ url: "https://lmstudio.ai", repo: "lmstudio-ai/lms" })).toBe("lmstudio-ai/lms");
  });
});
