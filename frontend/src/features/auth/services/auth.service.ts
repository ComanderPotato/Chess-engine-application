import type { LoginDTO } from "../components/LoginForm";
import type { RegisterDTO } from "../types/auth.types";

export const authService = {
  root: "/api/auth",

  async checkAuth() {},
  async loginUser(loginDTO: LoginDTO): Promise<void> {
    const url = `${this.root}/login`;
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginDTO),
      });
      const data = await response.json();
      return data;
    } catch {}
  },
  async getCurrentUser() {
    const url = `api/users/me`;
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      return data;
    } catch {
      return null;
    }
  },
  async registerUser(registerDTO: RegisterDTO): Promise<any | null> {
    const url = `${this.root}/register`;
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(registerDTO),
      });
      const data = await response.json();
      return data;
    } catch {
      return null;
    }
  },
  // async logout( username: string,
  //   email: string,
  //   password: string,
  // ): Promise<void> {},
};
