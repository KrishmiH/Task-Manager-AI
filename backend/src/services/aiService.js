const generateSuggestion = (title) => {
  if (!title || !title.trim()) {
    throw new Error("Title is required for AI suggestion");
  }

  const lowerTitle = title.toLowerCase();

  let priority = "MEDIUM";
  let description = `Work on the task: "${title}" and complete the required implementation carefully.`;

  if (
    lowerTitle.includes("bug") ||
    lowerTitle.includes("fix") ||
    lowerTitle.includes("urgent") ||
    lowerTitle.includes("security") ||
    lowerTitle.includes("payment")
  ) {
    priority = "HIGH";
    description = `Investigate and resolve the issue related to "${title}" as soon as possible.`;
  } else if (
    lowerTitle.includes("review") ||
    lowerTitle.includes("read") ||
    lowerTitle.includes("cleanup") ||
    lowerTitle.includes("refactor") ||
    lowerTitle.includes("document")
  ) {
    priority = "LOW";
    description = `Review and complete the task "${title}" with proper documentation or cleanup.`;
  }

  return {
    description,
    priority
  };
};

module.exports = {
  generateSuggestion
};