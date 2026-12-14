import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { socket } from "./config/socket";
import AppRoutes from "./AppRoutes";

function App() {
  const [user, setUser] = useState<any | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);
  // const navigate = useNavigate();
  // useEffect(() => {
  //   socket.connect();
  //   function onConnect() {
  //     console.log("Connected:", socket.id);
  //   }
  //   function onFoundGame(roomId: string) {
  //     setRoomId(roomId);
  //     navigate(`/games/${roomId}`);
  //     console.log(`Found a game, id ${roomId}`);
  //   }
  //   socket.on("connect", onConnect);
  //   socket.on("found-game", onFoundGame);
  //   socket.connect();
  //
  //   return () => {
  //     socket.off("connect", onConnect);
  //     socket.off("found-game", onFoundGame);
  //     socket.disconnect();
  //   };
  // }, [navigate]);
  async function loginAs(login: {
    username: string;
    password: string;
    email: string;
  }): Promise<any> {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(login),
      headers: { "Content-Type": "application/json" },
    });
    const data = await response.json();
    setUser(data.user);
  }

  return (
    <BrowserRouter>
      <AppRoutes />
      <div>
        Chess
        {user && user._id}
        {roomId}
        <button
          onClick={() =>
            loginAs({
              username: "whiteplayer",
              password: "Password123",
              email: "whiteplayer@outlook.com",
            })
          }
        >
          whiteplayer
        </button>
        <button
          onClick={() =>
            loginAs({
              username: "blackplayer",
              password: "Password123",
              email: "blackplayer@outlook.com",
            })
          }
        >
          blackplayer
        </button>
        <button onClick={() => user && socket.emit("find-game", user._id)}>
          click
        </button>
        <button onClick={() => socket.emit("test", "balls")}>baalls</button>
      </div>
    </BrowserRouter>
  );
}
export default App;
// interface I {
//   message: string;
// }
// function App() {
//   const [i, setI] = useState<I>({ message: "Balls" });
//   useEffect(() => {
//     async function fetchData() {
//       const response = await fetch("/api/games", {
//         method: "POST",
//         body: JSON.stringify({ whitePlayer: "123", blackPlayer: "456" }),
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });
//       const data = await response.json();
//       setI(data);
//     }
//
//     fetchData();
//   });
//   return <>{i.message}</>;
// }
//
// export default App;
