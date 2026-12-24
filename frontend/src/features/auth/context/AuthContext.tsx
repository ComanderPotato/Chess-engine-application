import {
  createContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";
import { authService } from "../services/auth.service";

interface AuthContextType {
  // user: PublicUser | null;
  user: any | null;
  isLoading: boolean;
  setUser: (user: any | null) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export default function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  useEffect(() => {
    const checkAuth = async () => {
      console.log("Hello");
      try {
        const user = await authService.getCurrentUser();

        setUser(user.user);
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);
  return (
    <AuthContext.Provider value={{ user, setUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}
