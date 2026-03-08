import { useQuery } from "@tanstack/react-query";
import { createContext, useState } from "react";
import { getProfileInfo } from "../../Services/profile.service";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [userToken, setUserToken] = useState(() =>
    localStorage.getItem("user_token"),
  );

  function saveUserToken(token) {
    setUserToken(token);
    localStorage.setItem("user_token", token);
  }

  function removeUserToken() {
    setUserToken(null);
    localStorage.removeItem("user_token");
  }


  const { data } = useQuery({
    queryKey: ["user-profile"],
    queryFn: getProfileInfo,
    select: (data)=> data.data.data.user
  });
  

  return (
    <AuthContext.Provider
      value={{ userToken, saveUserToken, removeUserToken, userInfo: data }}
    >
      {children}
    </AuthContext.Provider>
  );
}
