export function toFile(square: number): number {
  return square & 7;
}
export function toRank(square: number): number {
  return square >> 3;
}
export function coordToFile(coord: string): number {
  const fileLetter = coord.at(0)!;
  if (fileLetter < "a" || fileLetter > "h")
    throw new Error("Invalid file coordinates");
  return fileLetter.charCodeAt(0) - "a".charCodeAt(0);
}
export function coordToRank(coord: string): number {
  const rankChar = coord.at(1)!;
  if (rankChar < "1" || rankChar > "8")
    throw new Error("Invalid rank coordinates");
  return Number(rankChar) - 1;
}
export function coordToSquare(coord: string): number {
  if (coord.length !== 2) throw new Error("Invalid input coordinates");

  const rank = coordToRank(coord);
  const file = coordToFile(coord);
  return 64 * rank + file;
}
export function squareToCoord(value: number): string {
  const rank = toRank(value);
  const file = toFile(value);

  const fileLetter = String.fromCharCode("a".charCodeAt(0) + file);

  return `${fileLetter}${rank + 1}`;
}
