import { useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import { socket } from "./config/socket";
import App from "./App";
import GamePage from "./pages/GamePage";
import RegisterPage from "./pages/RegisterPage";

function AppRoutes() {
  const navigate = useNavigate();

  useEffect(() => {
    function onConnect() {
      console.log("Connected:", socket.id);
    }

    function onFoundGame(roomId: string) {
      console.log(`Found a game, id ${roomId}`);
      navigate(`/games/${roomId}`);
    }

    socket.on("connect", onConnect);
    socket.on("found-game", onFoundGame);

    socket.connect();

    return () => {
      socket.off("connect", onConnect);
      socket.off("found-game", onFoundGame);
      socket.disconnect();
    };
  }, [navigate]);

  return (
    <Routes>
      <Route path="/" element={<App />} />

      <Route path="/games/:gameId" element={<GamePage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}
export default AppRoutes;
