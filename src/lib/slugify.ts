export function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

export function createProductSlug(name: string, id: string): string {
  return `${slugify(name)}-${id}`;
}

export function createBlogSlug(title: string, id: string): string {
  return `${slugify(title)}-${id}`;
}

export function extractIdFromSlug(slug: string): string {
  // MongoDB ObjectId is exactly 24 hex chars at the end of the slug
  const match = slug.match(/-([0-9a-f]{24})$/i);
  return match ? match[1] : slug;
}
