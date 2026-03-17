export function formatDate(value) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short"
  }).format(new Date(value));
}

export function createMemoId(title) {
  return `${title.toLowerCase().replaceAll(/\s+/g, "-")}-${Date.now()}`;
}
