/** The part of a course needed to know who can take it. */
type Courses = Record<string, { lessons: { explanations: Record<string, unknown> }[] }>;

/** Languages a course is explained in. */
function getExplanationLanguages(course: Courses[string]) {
  return course.lessons.flatMap(({ explanations }) => Object.keys(explanations));
}

/** Languages someone can learn from, because at least one course is explained in them. */
export function getLanguagesToSpeak(courses: Courses) {
  return [...new Set(Object.values(courses).flatMap(getExplanationLanguages))];
}

/** Languages someone who speaks `speaks` can learn. */
export function getLanguagesToLearn(courses: Courses, speaks: string) {
  return Object.keys(courses).filter(
    (learns) => learns !== speaks && getExplanationLanguages(courses[learns]).includes(speaks),
  );
}
