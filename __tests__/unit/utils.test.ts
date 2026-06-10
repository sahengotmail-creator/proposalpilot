import { describe, it, expect } from "vitest";
import {
  cn,
  formatCurrency,
  truncate,
  slugify,
  getInitials,
  getStatusColor,
  getStatusLabel,
} from "@/lib/utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });
  it("resolves tailwind conflicts", () => {
    expect(cn("p-4", "p-6")).toBe("p-6");
  });
  it("handles falsy values", () => {
    expect(cn("a", false, undefined, "b")).toBe("a b");
  });
});

describe("formatCurrency", () => {
  it("formats USD currency", () => {
    expect(formatCurrency(1000)).toBe("$1,000");
  });
  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0");
  });
  it("formats large numbers", () => {
    expect(formatCurrency(50000)).toBe("$50,000");
  });
});

describe("truncate", () => {
  it("truncates long strings", () => {
    expect(truncate("Hello World", 5)).toBe("Hello...");
  });
  it("returns original if short enough", () => {
    expect(truncate("Hi", 10)).toBe("Hi");
  });
  it("handles exact length", () => {
    expect(truncate("Hello", 5)).toBe("Hello");
  });
});

describe("slugify", () => {
  it("converts to lowercase", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });
  it("removes special characters", () => {
    expect(slugify("Hello, World!")).toBe("hello-world");
  });
  it("handles multiple spaces", () => {
    expect(slugify("Hello   World")).toBe("hello-world");
  });
});

describe("getInitials", () => {
  it("gets initials from full name", () => {
    expect(getInitials("John Smith")).toBe("JS");
  });
  it("handles single name", () => {
    expect(getInitials("John")).toBe("J");
  });
  it("limits to 2 characters", () => {
    expect(getInitials("John Michael Smith")).toBe("JM");
  });
});

describe("getStatusColor", () => {
  it("returns color for DRAFT", () => {
    expect(getStatusColor("DRAFT")).toContain("gray");
  });
  it("returns color for ACCEPTED", () => {
    expect(getStatusColor("ACCEPTED")).toContain("green");
  });
  it("returns color for REJECTED", () => {
    expect(getStatusColor("REJECTED")).toContain("red");
  });
  it("returns default for unknown status", () => {
    expect(getStatusColor("UNKNOWN")).toContain("gray");
  });
});

describe("getStatusLabel", () => {
  it("returns label for DRAFT", () => {
    expect(getStatusLabel("DRAFT")).toBe("Draft");
  });
  it("returns label for ACCEPTED", () => {
    expect(getStatusLabel("ACCEPTED")).toBe("Accepted");
  });
  it("returns original for unknown", () => {
    expect(getStatusLabel("CUSTOM")).toBe("CUSTOM");
  });
});
