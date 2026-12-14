import { useParams } from "react-router-dom";

function GamePage() {
  const { gameId } = useParams<{ gameId: string }>();

  return <div>Game ID: {gameId}</div>;
}

export default GamePage;
