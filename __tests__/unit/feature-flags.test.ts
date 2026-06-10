import { describe, it, expect } from "vitest";
import {
  getPlanLimits,
  canCreateProposal,
  canUseAI,
  canExportPDF,
  canUseShareLinks,
  canAccessAnalytics,
} from "@/lib/feature-flags";

describe("getPlanLimits", () => {
  it("returns FREE limits", () => {
    const limits = getPlanLimits("FREE");
    expect(limits.proposals).toBe(3);
    expect(limits.pdfExport).toBe(false);
  });
  it("returns STARTER limits", () => {
    const limits = getPlanLimits("STARTER");
    expect(limits.proposals).toBe(10);
    expect(limits.pdfExport).toBe(true);
  });
  it("returns PRO limits with unlimited", () => {
    const limits = getPlanLimits("PRO");
    expect(limits.proposals).toBe(50);
    expect(limits.aiGenerations).toBe(-1);
  });
  it("returns AGENCY limits all unlimited", () => {
    const limits = getPlanLimits("AGENCY");
    expect(limits.proposals).toBe(-1);
  });
});

describe("canCreateProposal", () => {
  it("allows FREE user under limit", () => {
    expect(canCreateProposal("FREE", 2)).toBe(true);
  });
  it("blocks FREE user at limit", () => {
    expect(canCreateProposal("FREE", 3)).toBe(false);
  });
  it("allows AGENCY unlimited", () => {
    expect(canCreateProposal("AGENCY", 9999)).toBe(true);
  });
});

describe("canUseAI", () => {
  it("allows FREE user under limit", () => {
    expect(canUseAI("FREE", 2)).toBe(true);
  });
  it("blocks FREE user at limit", () => {
    expect(canUseAI("FREE", 3)).toBe(false);
  });
  it("allows PRO unlimited", () => {
    expect(canUseAI("PRO", 1000)).toBe(true);
  });
});

describe("canExportPDF", () => {
  it("blocks FREE users", () => {
    expect(canExportPDF("FREE")).toBe(false);
  });
  it("allows STARTER users", () => {
    expect(canExportPDF("STARTER")).toBe(true);
  });
  it("allows PRO users", () => {
    expect(canExportPDF("PRO")).toBe(true);
  });
});

describe("canUseShareLinks", () => {
  it("blocks FREE users", () => {
    expect(canUseShareLinks("FREE")).toBe(false);
  });
  it("allows STARTER users", () => {
    expect(canUseShareLinks("STARTER")).toBe(true);
  });
});

describe("canAccessAnalytics", () => {
  it("blocks FREE and STARTER", () => {
    expect(canAccessAnalytics("FREE")).toBe(false);
    expect(canAccessAnalytics("STARTER")).toBe(false);
  });
  it("allows PRO and AGENCY", () => {
    expect(canAccessAnalytics("PRO")).toBe(true);
    expect(canAccessAnalytics("AGENCY")).toBe(true);
  });
});
