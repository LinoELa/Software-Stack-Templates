export function formatDate(value) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short"
  }).format(new Date(value));
}

export function slugify(value) {
  return value.toLowerCase().replaceAll(/\s+/g, "-");
}
