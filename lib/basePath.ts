export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * Добавляет basePath к локальным путям вида `/img/...`, `/audio/...`, `/#program`.
 * Внешние ссылки, якоря и спец-схемы остаются без изменений.
 */
export function asset(path: string): string {
  if (!path) {
    return path;
  }

  if (
    /^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(path) ||
    path.startsWith('data:') ||
    path.startsWith('#') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:')
  ) {
    return path;
  }

  return `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
}
