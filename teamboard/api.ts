import { createTask, type TaskRepository } from "./service";

export function postTask(body: { title?: unknown }, repo: TaskRepository) {
  const title = body.title ?? "";
  return createTask(title, repo);
}
