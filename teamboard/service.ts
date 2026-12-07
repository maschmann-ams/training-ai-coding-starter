import { isValidTitle } from "./validation";

export type Task = { title: string; status: "open" };
export interface TaskRepository {
  save(task: Task): void;
}

export function createTask(title: unknown, repo: TaskRepository): Task | { error: string } {
  if (!isValidTitle(title)) {
    return { error: "invalid title" };
  }
  const task: Task = { title: title.trim(), status: "open" };
  repo.save(task);
  return task;
}
