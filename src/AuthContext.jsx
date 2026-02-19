import { createContext, useState } from "react";

export const AuthContext=createContext();

export function AuthProvider({children}){
  const users = [
    { username:"fasil",password:"2006"},
    { username:"zaim",password:"2025"}
  ];
  const [user,setUser]=useState(null);
  const [blogs,setBlogs]=useState([]);

  const login = (username, password) => {
    const match = users.find(u=>u.username === username && u.password === password);
    if (match) {
      setUser(match);
      return true;
    }
    return false;
  };

  const addBlog = (title,desc) => {
    setBlogs([...blogs,{id:Date.now(),title,desc}]);
  };

  return (
    <AuthContext.Provider value={{user,login,blogs,addBlog}}>
      {children}
    </AuthContext.Provider>
  );
}
