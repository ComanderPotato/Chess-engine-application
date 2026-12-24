import { useEffect } from "react";
import Input from "../../../components/ui/Input";
import useForm from "../hooks/useForm.hook";
import "./RegisterForm.css";
import { authService } from "../services/auth.service";

export interface LoginDTO {
  username: string;
  password: string;
  rememberMe: boolean;
}

export default function LoginForm() {
  const {
    formCredentials: loginCredentials,
    updateFormCredentials,
    resetForm,
    handleSubmit,
  } = useForm<LoginDTO>(
    { username: "", password: "", rememberMe: false },
    (credentials) => authService.loginUser(credentials),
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
      <form className="form form--login" onSubmit={(e) => handleSubmit(e)}>
        <Input
          id="username"
          type="username"
          placeholder="username"
          value={loginCredentials.username}
          onChange={(e) =>
            updateFormCredentials({
              username: e.target.value,
            })
          }
          required
        />
        <Input
          id="password"
          type="password"
          placeholder="**********"
          value={loginCredentials.password}
          onChange={(e) =>
            updateFormCredentials({
              password: e.target.value,
            })
          }
          required
        />
        <Input
          type="checkbox"
          checked={loginCredentials.rememberMe}
          onChange={(e) =>
            updateFormCredentials({ rememberMe: e.target.checked })
          }
        />
        <input type="submit" className="login-btn" value={"Log in"} />
      </form>
    </main>
  );
}
