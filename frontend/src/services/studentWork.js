export function buildStudentWork({ quizzes, activities, lessons }) {
  const pendingQuizzes = quizzes
    .filter(quiz => !quiz.submitted)
    .map(quiz => ({
      id: quiz.id,
      title: quiz.title,
      kind: 'quiz',
      href: `/student/quizzes/${quiz.id}`,
    }));

  const availableActivities = activities
    .filter(activity => !activity.locked && activity.attempts.length < activity.max_attempts)
    .map(activity => ({
      id: activity.id,
      title: activity.title,
      kind: 'activity',
      href: '/student/studio',
    }));

  const assignedLessons = lessons.map(lesson => ({
    id: lesson.id,
    title: lesson.content.title,
    kind: 'lesson',
    href: '/student/inclusive',
  }));

  return [...pendingQuizzes, ...availableActivities, ...assignedLessons];
}
