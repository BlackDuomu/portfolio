const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function path(url = '/'): string {
  return base + (url.startsWith('/') ? url : '/' + url);
}

export function projectPath(id: string): string {
  return path(`/projects/${id}/`);
}
