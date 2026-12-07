import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createTask, type Task, type TaskRepository } from "./service";

class FakeRepo implements TaskRepository {
  items: Task[] = [];

  save(task: Task): void {
    this.items.push(task);
  }
}

test("createTask", () => {
  const repo = new FakeRepo();
  const result = createTask("Planung", repo);
  assert.equal("status" in result && result.status, "open");
  assert.equal(repo.items.length, 1);
});
