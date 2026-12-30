import { useEffect, useState } from "react";
import { createContext } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [userState, setUserState] = useState(false);
  const [userId, setUserId] = useState("");

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const getStatus = await fetch("http://localhost:3000/api/users/me", {
          method: "GET",
          credentials: "include",
        });
        const userDetail = await getStatus.json();    
        if (userDetail.success) {
          setUserId(userDetail.user._id)
          setUserState(true);
        } else {
          setUserState(false);
        }
      } catch (error) {

        console.log(error);
      }
    };
    fetchStatus();
  }, []);
 
  return (
    <AuthContext.Provider value={{ userState, setUserState, userId, setUserId }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
