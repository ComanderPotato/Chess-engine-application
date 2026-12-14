import { useState } from "react";

interface LoginDTO {
  username: string;
  password: string;
}
function resetCredentials(): LoginDTO {
  return {
    username: "",
    password: "",
  };
}
export default function LoginPage() {
  const [loginCredentials, setLoginCredentials] =
    useState<LoginDTO>(resetCredentials());
}
