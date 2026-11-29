'use client';

import { notFound, useParams } from 'next/navigation';
import MicroLesson from '@/components/lesson/micro/MicroLesson';
import { getMicroLesson } from '@/components/lesson/micro/registry';

// Every lesson is a data-driven micro-lesson (see components/lesson/micro/registry.ts).
// Unknown ids are a real 404.
export default function LessonPage() {
  const params = useParams();
  const micro = getMicroLesson(params.id as string);
  if (!micro) notFound();
  return <MicroLesson data={micro} />;
}
