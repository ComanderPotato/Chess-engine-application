// // import GameBoard from "./features/games/components/GameBoard";
// import { useParams } from "react-router-dom";
// import HomePage from "./pages/HomePage";
import { useContext, useState } from "react";
import { AuthContext } from "./features/auth/context/AuthContext";
import RegisterForm from "./features/auth/components/RegisterForm";
import HomePage from "./pages/HomePage";
import LoginForm from "./features/auth/components/LoginForm";
export default function App() {
  const context = useContext(AuthContext)!;
  const [button, toggleButton] = useState(false);
  return (
    <>
      <button onClick={() => toggleButton(!button)}>Click</button>
      {button ? <RegisterForm /> : <LoginForm />}
    </>
  );
}
// <HomePage />
// <GameBoard gameId="6b1958c5a31a7f0fe087df98" />
