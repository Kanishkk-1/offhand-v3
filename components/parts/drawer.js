'use client';
/* The industry folders, one open at a time. folders: [{name, colors, inside}] */
import { useState } from 'react';
import { kick } from '@/lib/motion';

export function Drawer({ folders }) {
  const [open, setOpen] = useState(0);
  // once the folder has finished opening everything below has moved, so the parts that follow the scroll look again
  const toggle = i => { setOpen(open === i ? -1 : i); setTimeout(kick, 400); };
  return (
    <div className="drawer">
      {folders.map(({ name, colors, inside }, i) => (
        <section className={i === open ? 'folder open' : 'folder'} style={{ ...colors, '--i': i }} key={name}>
          <h3 className="fh"><button className="ftab" aria-expanded={i === open} aria-controls={`fd${i}`} onClick={() => toggle(i)}>{name}</button></h3>
          <div className="fbody" id={`fd${i}`}><div className="fin">{inside}</div></div>
        </section>
      ))}
    </div>
  );
}
