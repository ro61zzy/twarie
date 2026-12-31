import type { Course } from '@/features/lessons/journey';

import { french } from './fr/course';

/** Every course, found by the language it teaches. */
export const courses: Record<string, Course> = { fr: french };
