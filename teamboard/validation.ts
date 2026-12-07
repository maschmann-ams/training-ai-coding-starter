export function isValidTitle(title: unknown): title is string {
  return typeof title === "string" && title.length > 0;
}
