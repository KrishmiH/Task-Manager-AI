const request = require("supertest");
const app = require("../app");

describe("AI API", () => {
  test("POST /api/ai/suggest should return suggestion", async () => {
    const response = await request(app)
      .post("/api/ai/suggest")
      .send({ title: "Fix payment bug" });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("description");
    expect(response.body).toHaveProperty("priority");
    expect(response.body.priority).toBe("HIGH");
  });

  test("POST /api/ai/suggest should return 400 if title is missing", async () => {
    const response = await request(app)
      .post("/api/ai/suggest")
      .send({ title: "" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Title is required");
  });
});