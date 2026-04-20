//unit tests for taskController.js
jest.mock("../services/taskService");

const taskService = require("../services/taskService");
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("Task Controller", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("getTasks should return all tasks", async () => {
    const req = {};
    const res = mockResponse();

    const tasks = [{ title: "Task 1" }, { title: "Task 2" }];
    taskService.getAllTasks.mockResolvedValue(tasks);

    await getTasks(req, res);

    expect(taskService.getAllTasks).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(tasks);
  });

  test("createTask should return 400 if title is missing", async () => {
    const req = {
      body: {
        title: ""
      }
    };
    const res = mockResponse();

    await createTask(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: "Title is required" });
  });

  test("getTaskById should return 404 if task not found", async () => {
    const req = { params: { id: "123" } };
    const res = mockResponse();

    taskService.getTaskById.mockResolvedValue(null);

    await getTaskById(req, res);

    expect(taskService.getTaskById).toHaveBeenCalledWith("123");
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: "Task not found" });
  });

  test("deleteTask should return success message", async () => {
    const req = { params: { id: "123" } };
    const res = mockResponse();

    taskService.deleteTask.mockResolvedValue({ _id: "123" });

    await deleteTask(req, res);

    expect(taskService.deleteTask).toHaveBeenCalledWith("123");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ message: "Task deleted successfully" });
  });
});