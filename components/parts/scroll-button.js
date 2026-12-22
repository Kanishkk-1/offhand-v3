'use client';
import { scrollToPart } from '@/lib/motion';

// A button that scrolls to a part of the same page. `to` is that part's id
export const ScrollButton = ({ to, className = 'btn', children }) => (
  <button type="button" className={className} onClick={() => scrollToPart(to)}>{children}</button>
);
