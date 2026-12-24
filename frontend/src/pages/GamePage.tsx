import GameBoard from "../features/games/components/GameBoard";
import { useParams } from "react-router-dom";
export default function GameGame() {
  let params = useParams();
  return <h1>{params.gameId!}</h1>;
}
