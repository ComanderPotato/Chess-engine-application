import { useEffect, useState } from "react";
import GameBoard from "./features/games/components/GameBoard";

// export default function App() {
//   const [occupancy, setOccupancy] = useState({});
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch(
//           "/api/games/6b1958c5a31a7f0fe087df98/occupancy",
//           {
//             method: "GET",
//             headers: {
//               "Content-Type": "application/json",
//             },
//           },
//         );
//         const data = await response.json();
//         setOccupancy(data);
//       } finally {
//         console.log("balls");
//       }
//     };
//     fetchData();
//   }, []);
//   return (
//     <>
//       <h1>Hello</h1>
//       <p>{JSON.stringify(occupancy)}</p>
//     </>
//   );
// }
export default function App() {
  return (
    <>
      <GameBoard />
    </>
  );
}
