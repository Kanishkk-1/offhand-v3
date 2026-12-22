'use client';
/* The <body>, and two things that work on every page. */
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function Shell({ children }) {
  const page = usePathname().slice(1), router = useRouter();

  // the eyes follow the pointer
  useEffect(() => {
    const look = e => document.querySelectorAll('[data-eye]').forEach(el => {
      const r = el.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
      const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)), k = r.width * .16;
      el.style.setProperty('--ex', `${Math.cos(a) * k}px`);
      el.style.setProperty('--ey', `${Math.sin(a) * k}px`);
    });
    addEventListener('pointermove', look, { passive: true });
    return () => removeEventListener('pointermove', look);
  }, []);

  // links written inside content.js are plain <a> tags. This opens them without a reload, like every other link on the site
  function follow(e) {
    const a = e.target.closest('a[href^="/"]');
    if (!a || a.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    router.push(a.getAttribute('href'));
  }

  // site.css uses data-page to hide the menu on the booking page, and the closing offer on both form pages
  return <body data-page={page === 'start' || page === 'book' ? page : undefined} onClick={follow}>{children}</body>;
}
