// import { useEffect, useState } from "react";
// import "./Gameboard.css";
// import Square from "./Square";
// export default function GameBoard({ occupancy }) {
//   const [squares, setSquares] = useState<string[]>([]);
//   useEffect(() => {
//     const tempSquares = new Array(64);
//     for (let square = 0; square < 64; square++) {
//       tempSquares[square] =
//         (Math.floor(square / 8) + (square % 8)) % 2 === 0 ? "light" : "dark";
//     }
//     setSquares(tempSquares);
//   }, occupancy);
//   return (
//     <>
//       <div className="board">
//         {squares.map((square) => {
//           return <Square colour={square} />;
//         })}
//       </div>
//     </>
//   );
// }
