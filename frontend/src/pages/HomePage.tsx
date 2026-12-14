import { socket } from "../config/socket";
import { useState } from "react";

export default function HomePage() {
  const [user, setUser] = useState<any | null>(null);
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
    <>
      <h1>Home page</h1>
      user id: {user && user._id}
      socket id: {socket.id}
      <button onClick={() => user && socket.emit("find-game", user._id)}>
        click
      </button>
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
    </>
  );
}
