'use client';
/* Our Calendly calendar, drawn by Calendly's own script. It shows the hours in the visitor's own time zone, and Calendly emails both sides when somebody books. */
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

export function Calendar({ url }) {
  const box = useRef(null), [ready, setReady] = useState(false);

  // Calendly tells the page when the calendar can be seen
  useEffect(() => {
    const hear = e => { if (e.origin === 'https://calendly.com' && e.data?.event === 'calendly.event_type_viewed') setReady(true); };
    addEventListener('message', hear);
    return () => removeEventListener('message', hear);
  }, []);

  // this runs every time the page opens, so look first whether the calendar is already there
  const draw = () => { if (!box.current.querySelector('iframe')) window.Calendly.initInlineWidget({ url, parentElement: box.current, resize: true }); };

  return <>
    <div className="sheet cal" ref={box}>
      {!ready && <p>Our calendar is opening. If nothing shows up, <a className="link" href={url} target="_blank" rel="noopener">open it in a new tab</a>.</p>}
    </div>
    <Script src="https://assets.calendly.com/assets/external/widget.js" onReady={draw} />
  </>;
}
