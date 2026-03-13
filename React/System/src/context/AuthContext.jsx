import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading , setIsLoading] = useState(true)

  // 🔁 Auto login on refresh
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    console.log("Auth loading from localStorage:", { storedToken, storedUser }); // Debug

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        console.log("User loaded successfully"); // Debug
      } catch (error) {
        console.error("Error parsing user data:", error);
        localStorage.clear();
      }
    }
    
    setIsLoading(false); // Done loading
  }, []);

  // 🔐 LOGIN
  const login = (token, userData) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));

    setToken(token);
    setUser(userData);


    console.log("Login Successful" , userData)
  };

  // 🚪 LOGOUT
  const logout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);


    console.log("Logged out")
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout , loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// 🪝 Custom hook
export const useAuth = () => useContext(AuthContext);
