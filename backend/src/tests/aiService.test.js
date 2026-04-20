//unit tests for aiService.js
const { generateSuggestion } = require("../services/aiService");

describe("AI Service - generateSuggestion", () => {
  test("should return HIGH priority for bug-related title", () => {
    const result = generateSuggestion("Fix payment bug");

    expect(result).toHaveProperty("description");
    expect(result).toHaveProperty("priority");
    expect(result.priority).toBe("HIGH");
  });

  test("should return LOW priority for review-related title", () => {
    const result = generateSuggestion("Review project documentation");

    expect(result.priority).toBe("LOW");
  });

  test("should return MEDIUM priority for normal title", () => {
    const result = generateSuggestion("Create dashboard");

    expect(result.priority).toBe("MEDIUM");
  });

  test("should throw error if title is empty", () => {
    expect(() => generateSuggestion("")).toThrow("Title is required for AI suggestion");
  });
});