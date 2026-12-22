import { useEffect, useState } from "react";
import { createContext } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [userState, setUserState] = useState(false);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const getStatus = await fetch("http://localhost:3000/me", {
          method: "GET",
          credentials: "include",
        });
        const userDetail = await getStatus.json();
     
     
        if (userDetail.success) {
          setUserState(true);
        } else {
          setUserState(false);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchStatus();
  }, []);

  return (
    <AuthContext.Provider value={{ userState, setUserState }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
