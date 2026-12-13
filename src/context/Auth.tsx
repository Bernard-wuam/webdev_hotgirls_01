import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { configureAccesstoke } from "./api/client";
import axios from "axios"
import { router } from "../App";



// type User = {
//   userName: string;
//   email: string;
//   role: "Admin" | "Client";
// };

export type AuthType = {
  // user: User | null;
  accessToken: string | null;
  isLoggingIn: boolean,
  isAuthenticated: boolean,
  isRefreshing: boolean,
  loginError: string | null,
  setAccessToken: (accessToken: string | null) => void,
  login: (userName: string, email: string) => Promise<boolean>;
  logout: () => Promise<void>
};



const AuthContext = createContext<AuthType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  // const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(true)

  const tokenRef = useRef<string | null>(accessToken);
  tokenRef.current = accessToken;

  type AccessToken = {
    data: string
  }
  useEffect(() => {
    configureAccesstoke({
      getAcessToken: () => tokenRef.current,
      setAccessToken: (nextToken) => {
        tokenRef.current = nextToken;
        setAccessToken(nextToken)
      },
      onAuthFailure: () => {
        tokenRef.current = null;
        setAccessToken(null);
      }
    })
  }, [])


  useEffect(
    () => {

      const controller = new AbortController();
      let active = true;

      const refreshSession = async () => {
        //get the refresh token endPoint...
        try {
          const res = await axios.get<AccessToken>("/api/refresh", {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
            signal: controller.signal
          })
          if (!active) return;

          tokenRef.current = res.data.data;
          setAccessToken(res.data.data)
          router.invalidate();
        } catch (error) {
          if (!active || axios.isCancel(error)) return;
          tokenRef.current = null;
          setAccessToken(null);

        } finally {
          if (active) {
            setIsRefreshing(false)
          }
        };

        return () => {
          active = false;
          controller.abort()
        }
      }

      refreshSession();
    }
    ,
    [])
  //const router = useRouter();

  const login = async (userNameOrEmail: string, password: string) => {
    setLoginError(null)
    setIsLoggingIn(true)
    try {
      const res = await axios.post<{ data: string }>("api/loginuser", { userNameOrEmail, password })
      tokenRef.current = res.data.data
      setAccessToken(res.data.data)
      return true;

    } catch (error) {

      if (axios.isAxiosError(error)) {
        const status = error.response?.status;

        if (status === 502) {
          setLoginError("server no Available")
        } else if (status === 404 || status === 404 || status === 401) {
          setLoginError("invalid credentials")
        } else if (!error.response) {
          setLoginError("Network error. unable to reach server.");
        } else {
          setLoginError("Login failed.");
        }

      } else {
        setLoginError("An unexpected error occurred.");
      }
      return false;
    } finally {
      setIsLoggingIn(false)
    }
  };
  const logout = async () => {
    try {
      await axios.post("/api/logout", undefined, { withCredentials: true })
    } finally {
      tokenRef.current = null;
      setAccessToken(null);
    }
  }

  return (<AuthContext.Provider value={{ /*user,*/ login, accessToken, setAccessToken, isLoggingIn, loginError, isRefreshing, logout, isAuthenticated: Boolean(accessToken) }}>
    {children}
  </AuthContext.Provider>)
}

export function useAuth() {
  const useauth = useContext(AuthContext);
  if (!useauth) throw new Error("Autho must be inside a provider");
  return useauth;
}