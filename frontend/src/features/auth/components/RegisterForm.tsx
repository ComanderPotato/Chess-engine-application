import { useEffect, useState } from "react";
import Input from "../../../components/ui/Input";
import { authService } from "../services/auth.service";
import type { RegisterDTO } from "../types/auth.types";
import "./RegisterForm.css";
import useForm from "../hooks/useForm.hook";

export default function RegisterForm() {
  const {
    formCredentials: registerCredentials,
    updateFormCredentials,
    resetForm,
    handleSubmit,
  } = useForm<RegisterDTO>(
    { email: "", username: "", password: "" },
    (credentials) => authService.registerUser(credentials),
  );

  useEffect(() => {
    resetForm();
  }, []);

  return (
    <main className="form-container">
      <div>
        <h1 className="form__title">Join Now</h1>
        <h2 className="form__subtitle">And start playing</h2>
      </div>
      <form className="form form--register" onSubmit={(e) => handleSubmit(e)}>
        <Input
          id="username"
          type="username"
          placeholder="username"
          value={registerCredentials.username}
          onChange={(e) =>
            updateFormCredentials({
              username: e.target.value,
            })
          }
          required
        />
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={registerCredentials.email}
          onChange={(e) =>
            updateFormCredentials({
              email: e.target.value,
            })
          }
          required
        />
        <Input
          id="password"
          type="password"
          placeholder="**********"
          value={registerCredentials.password}
          onChange={(e) =>
            updateFormCredentials({
              password: e.target.value,
            })
          }
          required
        />
        <input type="submit" className="login-btn" value={"Sign Up"} />
      </form>
    </main>
  );
}
