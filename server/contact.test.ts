import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the LLM module
vi.mock("./_core/llm", () => ({
  invokeLLM: vi.fn(async ({ messages, response_format }) => {
    // Simulate a successful LLM response
    const mockResponse = {
      choices: [
        {
          message: {
            content: JSON.stringify({
              email: "Hi,\n\nThank you for reaching out. I'm very interested in this opportunity.\n\nBest regards,\nTest User",
              whatsapp: "Hi! Thanks for the opportunity. I'm definitely interested. Let's chat!",
            }),
          },
        },
      ],
    };
    return mockResponse;
  }),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("contact.generateDraft", () => {
  it("generates email and WhatsApp drafts for collaboration purpose", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.generateDraft({
      purpose: "collaboration",
      name: "Test User",
      message: "I'd like to collaborate on a web project",
    });

    expect(result).toHaveProperty("email");
    expect(result).toHaveProperty("whatsapp");
    expect(typeof result.email).toBe("string");
    expect(typeof result.whatsapp).toBe("string");
    expect(result.email.length).toBeGreaterThan(0);
    expect(result.whatsapp.length).toBeGreaterThan(0);
  });

  it("generates drafts for hiring purpose", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.generateDraft({
      purpose: "hiring",
      name: "HR Manager",
      message: "We have an exciting role for you",
    });

    expect(result).toHaveProperty("email");
    expect(result).toHaveProperty("whatsapp");
    expect(result.email.length).toBeGreaterThan(0);
    expect(result.whatsapp.length).toBeGreaterThan(0);
  });

  it("generates drafts for freelance purpose", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.generateDraft({
      purpose: "freelance",
      name: "Client",
      message: "",
    });

    expect(result).toHaveProperty("email");
    expect(result).toHaveProperty("whatsapp");
  });

  it("generates drafts for general inquiry", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.generateDraft({
      purpose: "general",
      name: "Visitor",
    });

    expect(result).toHaveProperty("email");
    expect(result).toHaveProperty("whatsapp");
  });

  it("requires name field", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.generateDraft({
        purpose: "collaboration",
        name: "",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("requires valid purpose", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.generateDraft({
        purpose: "invalid" as any,
        name: "Test User",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });
});
