// Keep the stored class name and identifiers intact; shorten only known
// sample-dataset labels in the interface.
export function classDisplayName(className, topic) {
  if (!className) return '';

  const isSampleClass =
    className === `${topic} Synthetic Demo Class` ||
    (topic === 'Fractions' && className === 'Synthetic Fractions demonstration') ||
    className.startsWith('Synthetic ClassPulse · ');

  return isSampleClass && topic ? topic : className;
}
