'use client';
/* The switch between the paperwork side and the custom side. It is in the hero of the home page and in the custom menu */
import { useRouter } from 'next/navigation';
import { useRef } from 'react';
import { cross, getReady } from './crossing';

export function SideSwitch({ side }) {
  const ref = useRef(null), router = useRouter(), to = side === 'custom' ? '/' : '/custom', ready = () => getReady(router, to);
  const flip = () => { const r = ref.current.querySelector('.thumb').getBoundingClientRect(); cross(router, to, [r.left + r.width / 2, r.top + r.height / 2]); };
  return (
    <button type="button" role="switch" aria-checked={side === 'custom'} aria-label="Custom builds, for work that isn’t paperwork" className={`side-switch on-${side === 'custom' ? 'custom' : 'desk'}`} ref={ref} onPointerEnter={ready} onFocus={ready} onClick={flip}>
      <span>Paperwork</span><span>Custom</span><i className="thumb" aria-hidden="true"><b /></i>
    </button>
  );
}
