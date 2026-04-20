//integration testing
const request = require("supertest");
const app = require("../app");
const Task = require("../models/Task");

jest.mock("../models/Task");

describe("Task API Integration", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("POST /api/tasks should create a new task", async () => {
    const mockSavedTask = {
      _id: "abc123",
      title: "Fix login bug",
      description: "Users cannot log in",
      status: "TODO",
      priority: "HIGH"
    };

    Task.mockImplementation(() => ({
      save: jest.fn().mockResolvedValue(mockSavedTask)
    }));

    const response = await request(app)
      .post("/api/tasks")
      .send({
        title: "Fix login bug",
        description: "Users cannot log in",
        status: "TODO",
        priority: "HIGH"
      });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe("Fix login bug");
    expect(response.body.priority).toBe("HIGH");
  });

  test("POST /api/tasks should return 400 when title is missing", async () => {
    const response = await request(app)
      .post("/api/tasks")
      .send({
        description: "No title provided",
        status: "TODO",
        priority: "LOW"
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Title is required");
  });
});