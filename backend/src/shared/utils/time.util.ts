export function dateDiffInMs(a: Date, b: Date): number {
  return Math.abs(a.getTime() - b.getTime());
}
