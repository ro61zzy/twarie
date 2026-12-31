import type { Course } from '@/features/lessons/journey';

import { english } from './en/course';
import { french } from './fr/course';
import { swahili } from './sw/course';
import { chinese } from './zh/course';

/** Every course, found by the language it teaches. */
export const courses: Record<string, Course> = { en: english, sw: swahili, fr: french, zh: chinese };
