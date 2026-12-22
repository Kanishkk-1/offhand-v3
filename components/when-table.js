/* What happens when... by hand, scanning software, a temp, Offhand. The rows are WHEN in content.js. */
import { WHEN } from '@/content';

export const WhenTable = () => (
  <div className="tblw" tabIndex={0} role="region" aria-label="Comparison table">
    <table className="when">
      <thead><tr>{['What happens when', 'By hand', 'Scanning software', 'A temp', 'Offhand’s AI'].map(t => <th scope="col" key={t}>{t}</th>)}</tr></thead>
      <tbody>{WHEN.map(([when, ...cells]) => <tr key={when}><th scope="row">{when}</th>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);
