import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

function Login() {
  const [userName, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit =(e)=>{
    e.preventDefault();
    if (login(userName,password)){
      navigate("/add");
    }else{
      alert("Invalid user");
    }
  };

  return(
    <form onSubmit={submit}>
      <h2>Login</h2>
      <input value={userName} onChange={e => setUsername(e.target.value)} placeholder="Username" />
      <br /><br />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
      <br /><br />
      <button>Login</button>
    </form>
  );
}

export default Login;
