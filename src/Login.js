import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

const Login = () => {
  let nav = useNavigate();

  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");

  function handleEmail(e) {
    setEmail(e.target.value);
  }

  function handlePassword(e) {
    setPassword(e.target.value);
  }

  function handleLogin() {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (validUser) {
      localStorage.setItem("loggedUser", JSON.stringify(validUser));
      alert("Login successful");
      nav("/search");
    } else {
      alert("Invalid email or password");
    }

    setEmail("");
    setPassword("");
  }

  return (
    <div className="d1">
      <h1>Sign In</h1>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={handleEmail}
      />
      <br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={handlePassword}
      />
      <br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;