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
  setDestination,
  square,
  isPromotion,
}: {
  isHidden: boolean;
  setDestination: (destination: string, isPromotion: boolean) => void;
  square: string;
  isPromotion: boolean;
}) {
  // const [file, rank] = getFileRank(square);

  return (
    <div
      className={`hint square-${square} ${isHidden ? "hidden" : ""}`}

      onClick={() => setDestination(square, isPromotion)}
      // style={{
      //   transform: `translate(${file}00%, ${rank}00%)`,
      // }}
    ></div>
  );
}
