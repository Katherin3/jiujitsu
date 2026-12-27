import { notFound } from 'next/navigation';

// Unknown addresses show the translated "page not found" page.
export default function CatchAllPage() {
  notFound();
}
