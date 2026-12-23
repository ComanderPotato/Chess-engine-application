import "./Square.css";
// function getFileRank(coords: string): [number, number] {
//   const file = Number(coords.charCodeAt(0) - "a".charCodeAt(0));
//   const rank = 8 - Number(coords.at(1)!);
//
//   const flipped = false;
//   const x = flipped ? 7 - file : file;
//   const y = flipped ? 7 - rank : rank;
//   return [x, y];
// }

export default function HintSquare({
  isHidden,
  square,
}: {
  isHidden: boolean;
  square: string;
}) {
  // const [file, rank] = getFileRank(square);

  return (
    <div
      className={`hint square-${square} ${isHidden ? "hidden" : ""}`}

      // style={{
      //   transform: `translate(${file}00%, ${rank}00%)`,
      // }}
    ></div>
  );
}
