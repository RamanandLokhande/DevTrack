const { test } = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");

const BASE_URL =
  process.env.TEST_API_URL || "http://localhost:5000/api";

const uniqueId = randomUUID();

const testUser = {
  name: "DevTrack Test User",
  email: `test-${uniqueId}@example.com`,
  password: "TestPassword@123",
};

let token;
let secondToken;
let projectId;
let taskId;

async function request(
  endpoint,
  method = "GET",
  body = null,
  authToken = null
) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const response = await fetch(
    `${BASE_URL}${endpoint}`,
    {
      method,
      headers,
      ...(body !== null
        ? { body: JSON.stringify(body) }
        : {}),
      signal: AbortSignal.timeout(15000),
    }
  );

  const data = await response.json();

  return {
    status: response.status,
    data,
  };
}

test("DevTrack API integration tests", async (t) => {
  try {
    await t.test("Reject unauthorized access", async () => {
      const result = await request("/projects");

      assert.equal(result.status, 401);
    });

    await t.test("Reject invalid JWT", async () => {
      const result = await request(
        "/projects",
        "GET",
        null,
        "invalid-token"
      );

      assert.equal(result.status, 401);
    });

    await t.test("Register a new user", async () => {
      const result = await request(
        "/auth/register",
        "POST",
        testUser
      );

      assert.equal(result.status, 201);
      assert.equal(result.data.success, true);
      assert.ok(result.data.token);
      assert.equal(result.data.user.password, undefined);

      token = result.data.token;
    });

    await t.test("Reject duplicate registration", async () => {
      const result = await request(
        "/auth/register",
        "POST",
        testUser
      );

      assert.equal(result.status, 409);
    });

    await t.test("Login with valid credentials", async () => {
      const result = await request(
        "/auth/login",
        "POST",
        {
          email: testUser.email,
          password: testUser.password,
        }
      );

      assert.equal(result.status, 200);
      assert.ok(result.data.token);

      token = result.data.token;
    });

    await t.test("Reject incorrect password", async () => {
      const result = await request(
        "/auth/login",
        "POST",
        {
          email: testUser.email,
          password: "IncorrectPassword123",
        }
      );

      assert.equal(result.status, 401);
    });

    await t.test("Get authenticated user", async () => {
      const result = await request(
        "/auth/me",
        "GET",
        null,
        token
      );

      assert.equal(result.status, 200);
      assert.equal(result.data.user.email, testUser.email);
      assert.equal(result.data.user.password, undefined);
    });

    await t.test("Reject invalid project data", async () => {
      const result = await request(
        "/projects",
        "POST",
        { name: "" },
        token
      );

      assert.equal(result.status, 400);
    });

    await t.test("Create a project", async () => {
      const result = await request(
        "/projects",
        "POST",
        {
          name: "Automated Test Project",
          description: "API integration testing",
          status: "Planned",
          priority: "Medium",
        },
        token
      );

      assert.equal(result.status, 201);
      assert.ok(result.data.project._id);

      projectId = result.data.project._id;
    });

    await t.test("Retrieve projects", async () => {
      assert.ok(projectId);

      const result = await request(
        "/projects",
        "GET",
        null,
        token
      );

      assert.equal(result.status, 200);

      assert.ok(
        result.data.projects.some(
          (project) => project._id === projectId
        )
      );
    });

    await t.test("Update project", async () => {
      assert.ok(projectId);

      const result = await request(
        `/projects/${projectId}`,
        "PUT",
        {
          status: "In Progress",
          priority: "High",
        },
        token
      );

      assert.equal(result.status, 200);
      assert.equal(
        result.data.project.status,
        "In Progress"
      );
    });

    await t.test("Create a task", async () => {
      assert.ok(projectId);

      const result = await request(
        "/tasks",
        "POST",
        {
          projectId,
          title: "Automated Test Task",
          description: "Testing task creation",
          type: "Task",
          status: "To Do",
          priority: "Medium",
        },
        token
      );

      assert.equal(result.status, 201);
      assert.ok(result.data.task._id);

      taskId = result.data.task._id;
    });

    await t.test("Update task status", async () => {
      assert.ok(taskId);

      const result = await request(
        `/tasks/${taskId}`,
        "PUT",
        { status: "Done" },
        token
      );

      assert.equal(result.status, 200);
      assert.equal(result.data.task.status, "Done");
    });

    await t.test("Retrieve project tasks", async () => {
      assert.ok(projectId);
      assert.ok(taskId);

      const result = await request(
        `/tasks?projectId=${projectId}`,
        "GET",
        null,
        token
      );

      assert.equal(result.status, 200);

      assert.ok(
        result.data.tasks.some(
          (task) => task._id === taskId
        )
      );
    });

    await t.test("Register a second user", async () => {
      const result = await request(
        "/auth/register",
        "POST",
        {
          name: "Second Test User",
          email: `second-${uniqueId}@example.com`,
          password: "TestPassword@123",
        }
      );

      assert.equal(result.status, 201);
      assert.ok(result.data.token);

      secondToken = result.data.token;
    });

    await t.test("Prevent cross-account project access", async () => {
      assert.ok(secondToken);
      assert.ok(projectId);

      const result = await request(
        `/projects/${projectId}`,
        "GET",
        null,
        secondToken
      );

      assert.equal(result.status, 404);
    });

    await t.test("Prevent cross-account task modification", async () => {
      assert.ok(secondToken);
      assert.ok(taskId);

      const result = await request(
        `/tasks/${taskId}`,
        "PUT",
        { status: "To Do" },
        secondToken
      );

      assert.equal(result.status, 404);
    });

    await t.test("Prevent cross-account project deletion", async () => {
      assert.ok(secondToken);
      assert.ok(projectId);

      const result = await request(
        `/projects/${projectId}`,
        "DELETE",
        null,
        secondToken
      );

      assert.equal(result.status, 404);
    });

    await t.test("Delete project and associated task", async () => {
      assert.ok(projectId);
      assert.ok(taskId);

      const result = await request(
        `/projects/${projectId}`,
        "DELETE",
        null,
        token
      );

      assert.equal(result.status, 200);
      assert.equal(result.data.deletedTasks, 1);
    });

    await t.test("Verify project was deleted", async () => {
      const result = await request(
        `/projects/${projectId}`,
        "GET",
        null,
        token
      );

      assert.equal(result.status, 404);
    });

    await t.test("Verify cascading task deletion", async () => {
      const result = await request(
        `/tasks/${taskId}`,
        "GET",
        null,
        token
      );

      assert.equal(result.status, 404);
    });

  } finally {
    // Clean up test resources if an earlier test failed.
    if (token && projectId) {
      await request(
        `/projects/${projectId}`,
        "DELETE",
        null,
        token
      ).catch(() => {});
    }

    if (token && taskId) {
      await request(
        `/tasks/${taskId}`,
        "DELETE",
        null,
        token
      ).catch(() => {});
    }
  }
});