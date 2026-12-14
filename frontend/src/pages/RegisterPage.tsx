import { useState } from "react";

interface RegisterDTO {
  username: string;
  password: string;
  email: string;
}
function resetCredentials(): RegisterDTO {
  return {
    username: "",
    password: "",
    email: "",
  };
}
export default function RegisterPage() {
  const [registerCredentials, setRegisterCredentials] =
    useState<RegisterDTO>(resetCredentials());
  const [user, setUser] = useState<any | null>(null);

  async function handleSubmit(e: Event): Promise<void> {
    e.preventDefault();
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify(registerCredentials),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    setUser(data.user);
  }

  return (
    <>
      <h1>Register</h1>
      {registerCredentials.username}
      {registerCredentials.email}
      {registerCredentials.password}
      <form onSubmit={(e) => handleSubmit(e)}>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={registerCredentials.email}
          onChange={(e) =>
            setRegisterCredentials({
              ...registerCredentials,
              email: e.target.value,
            })
          }
          required
        />
        <input
          id="username"
          type="username"
          placeholder="you@example.com"
          value={registerCredentials.username}
          onChange={(e) =>
            setRegisterCredentials({
              ...registerCredentials,
              username: e.target.value,
            })
          }
          required
        />
        <input
          id="password"
          type="password"
          placeholder="you@example.com"
          value={registerCredentials.password}
          onChange={(e) =>
            setRegisterCredentials({
              ...registerCredentials,
              password: e.target.value,
            })
          }
          required
        />
        <button type="submit" className="login-btn">
          'Sign In'
        </button>
      </form>
    </>
  );
}
