const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function sitePath(path) {
  if (!path || path.startsWith('http') || path.startsWith('mailto:') || path.startsWith('tel:')) {
    return path;
  }

  return `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
}
