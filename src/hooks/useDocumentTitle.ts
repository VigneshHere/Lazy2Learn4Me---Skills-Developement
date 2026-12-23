import { useEffect } from 'react';

const BASE_TITLE = 'Lazy2Learn4Me Academy';

export function useDocumentTitle(pageTitle?: string): void {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} · ${BASE_TITLE}` : `${BASE_TITLE} — Discover Your Skills`;
  }, [pageTitle]);
}
