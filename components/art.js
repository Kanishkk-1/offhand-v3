/* The drawings: one per industry (the trade, plus the one thing the red pen caught) and the small icons on the connection map.
   .w is white, .c the industry's folder colour, .t thin lines, .r the red pen. See "spot drawings" in site.css. */

const DRAWINGS = {
  shop: <>
    <path className="w" d="M10 8h180v134H10z"/><path className="c" d="M42 98V38h26v32h66v28z"/><circle className="w" cx="55" cy="52" r="6"/>
    <circle className="w" cx="116" cy="84" r="6"/><path className="t" d="M42 27h26M42 22v10M68 22v10M42 112h92M42 107v10M134 107v10M148 70v28M143 70h10M143 98h10"/>
    <path d="M118 122h72M118 122v20M154 122v20"/><text x="123" y="136">6061</text><text x="159" y="136">C</text><path className="r" d="M157 133c0-13 27-13 28-1s-27 13-29 0"/>
  </>,
  boxes: <>
    <path className="w" d="M20 58h52v44H20zM72 58h52v44H72zM44 16h54v42H44z"/><path className="t" d="M40 58v13h13V58M92 58v13h13V58M65 16v12h13V16"/>
    <path className="c" d="M8 102h128v9H8zM8 123h128v8H8z"/><path d="M16 111v12M72 111v12M128 111v12"/><path className="w" d="M146 34h42v64h-42z"/>
    <path className="t" d="M153 46h28M153 56h20M153 80h28"/><text x="154" y="73">$1.84</text><path className="r" d="M148 70c0-13 40-13 41-1s-41 13-41 0"/>
  </>,
  truck: <>
    <path className="w" d="M8 28h118v78H8z"/><path className="t" d="M20 44h60M20 56h44M20 68h52"/><path className="c" d="M130 52h30l26 27v27h-56z"/>
    <path className="w" d="M142 61h15l15 17h-30z"/><path d="M2 122h196"/><circle className="w" cx="34" cy="110" r="12"/><circle className="w" cx="64" cy="110" r="12"/>
    <circle className="w" cx="158" cy="110" r="12"/><circle cx="34" cy="110" r="3"/><circle cx="64" cy="110" r="3"/><circle cx="158" cy="110" r="3"/>
    <text x="86" y="94">$150</text><path className="r" d="M80 90c0-13 40-13 41-1s-41 13-41 0"/>
  </>,
  lots: <>
    <path className="w" d="M18 28v98c0 10 72 10 72 0V28"/><ellipse className="c" cx="54" cy="28" rx="36" ry="10"/><path d="M18 58c0 10 72 10 72 0M18 98c0 10 72 10 72 0"/>
    <path className="w" d="M118 54h62v68a10 10 0 0 1-10 10h-42a10 10 0 0 1-10-10z"/><path className="c" d="M112 36h74v18h-74z"/><path className="w" d="M127 72h44v40h-44z"/>
    <path className="t" d="M133 82h30"/><text x="133" y="103">0.09</text><path className="r" d="M128 99c0-12 40-12 41-1s-41 12-41 0"/>
  </>,
  hat: <>
    <path className="w" d="M26 104h148l16 36H10z"/><path className="t" d="M44 116h44l-4 14H38M104 116h38"/><path className="c" d="M44 88c0-40 24-64 56-64s56 24 56 64z"/>
    <path className="w" d="M84 26c0-12 32-12 32 0v34H84z"/><path className="w" d="M30 88h140c8 0 8 15 0 15H30c-8 0-8-15 0-15z"/><text x="112" y="133">EXP 3/3</text>
    <path className="r" d="M106 129c0-12 56-12 57-1s-57 13-57 0"/>
  </>,
  policy: <>
    <path className="w" d="M56 62h90v80H56z"/><path className="t" d="M68 80h46M68 92h62M68 128h52"/><path className="r" d="M66 109c0-11 66-11 67-1s-67 11-67 0"/>
    <path className="t" d="M74 108h50"/>
    <path className="c" d="M12 64C18 28 54 8 100 8s82 20 88 56c-9-9-20-9-29 0-9-9-19-9-29 0-10-9-20-9-30 0-10-9-20-9-30 0-10-9-20-9-29 0-9-9-20-9-29 0z"/>
    <path d="M100 8V2M100 64v66c0 14 20 14 20 0"/>
  </>,
  clip: <>
    <path className="w" d="M40 18h120v126H40z"/><path className="c" d="M78 7h44v23H78z"/><path d="M56 48h15v15H56zM56 78h15v15H56zM56 108h15v15H56z"/>
    <path className="g" d="M59 55l4 5 10-13M59 85l4 5 10-13"/><path className="t" d="M84 56h58M84 86h48M84 116h40"/>
    <path className="r" d="M48 116c0-17 30-17 31-1s-31 17-31 0"/>
  </>,
  device: <>
    <path className="w" d="M10 12h84v128H10z"/><path className="c" d="M10 12h84v20L52 46 10 32z"/><path className="c" d="M35 58h34v12H35z"/>
    <path className="w" d="M43 70h18v46l-9 14-9-14z"/><path d="M39 80l26 6M39 92l26 6M39 104l26 6"/><path className="w" d="M108 18h84v122h-84z"/>
    <path className="t" d="M117 32h44M117 45h64M117 58h52M117 71h60M117 126h40"/><text x="116" y="105">14 OK</text><path d="M158 107h25"/>
    <path className="r" d="M151 100c0-15 38-15 39-1s-39 15-39 0"/>
  </>,
  pharma: <>
    <path className="w" d="M14 48h54v86a7 7 0 0 1-7 7H21a7 7 0 0 1-7-7z"/><path className="c" d="M10 22h62v26H10z"/>
    <path className="t" d="M22 28v14M34 28v14M46 28v14M58 28v14"/><path className="w" d="M14 70h54v42H14z"/><path className="t" d="M22 83h36M22 97h26"/>
    <path className="c" d="M94 14h32a9 9 0 0 1 9 9v104a9 9 0 0 1-9 9H94a9 9 0 0 1-9-9V23a9 9 0 0 1 9-9z"/><path className="w" d="M99 34h22v46H99z"/>
    <path d="M104 47h12M104 61h12"/><circle className="w" cx="110" cy="107" r="11"/><path className="w" d="M147 38h47v76h-47z"/>
    <path className="t" d="M155 51h31M155 63h22M155 102h31"/><text x="153" y="87">93.1%</text><path className="r" d="M149 83c0-14 43-14 44-1s-44 14-44 0"/>
  </>,
};

export const Art = ({ name }) => <svg className="art" viewBox="0 0 200 150" aria-hidden="true">{DRAWINGS[name]}</svg>;

const ICONS = {
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3.5 3 3.5 15 0 18M12 3c-3.5 3-3.5 15 0 18',
  cam: 'M3 8h4l2-3h6l2 3h4v11H3zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  scan: 'M6 9V4h12v5M7 17H4V9h16v8h-3M7 14h10v6H7z',
  grid: 'M3 4h18v16H3zM3 9.5h18M3 15h18M9 4v16',
  tag: 'M3 12V4h8l10 10-8 8zM7.5 8v.01',
  doc: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5',
  book: 'M6 4h13v16H6zM10 4v16M6 8H3M6 12H3M6 16H3',
  screen: 'M3 4h18v12H3zM8 20h8M12 16v4',
  hold: 'M8 3h8l5 5v8l-5 5H8l-5-5V8zM8 12h8',
  check: 'M5 4h14v17H5zM9 2.5h6V6H9zM8.5 13l2.5 2.5 4.5-5',
  box: 'M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9',
  temp: 'M9.5 13.6V5a2.5 2.5 0 0 1 5 0v8.6a4.5 4.5 0 1 1-5 0zM12 9v7',
};

// Picks an icon from the words themselves. The first match wins, so the order matters
const RULES = [
  [/photo/i, 'cam'],
  [/logger/i, 'temp'],
  [/scan|fax|paper batch/i, 'scan'],
  [/portal|procore/i, 'globe'],
  [/draft certificate|drafted certificate|filled form|marked-up|billing packet|outgoing|subcontract|contracts|binder|policies|prints|provider documents|formulas|label|proof|drawing|master batch/i, 'doc'],
  [/draft|reply|email|inbox|acknowledg|request/i, 'mail'],
  [/hold|short list|not-cleared|missing|expired|differences|gaps/i, 'hold'],
  [/spreadsheet/i, 'grid'],
  [/price|rate con|terms|billing rules|accessorial|schedule of values|budget/i, 'tag'],
  [/system|tms|quickbooks|accounting/i, 'screen'],
  [/checklist|approved|release|requirement|spec/i, 'check'],
  [/stock|orders|pos$|load/i, 'box'],
];

export const Icon = ({ of }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[RULES.find(([words]) => words.test(of))?.[1] ?? 'book']} /></svg>
);
