/* Any other address under /custom shows app/custom/not-found.js */
import { notFound } from 'next/navigation';

export default function Page() { notFound(); }
