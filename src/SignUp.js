import { useState } from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  let nav = useNavigate();

  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");

  function handleName(e) {
    setName(e.target.value);
  }

  function handleEmail(e) {
    setEmail(e.target.value);
  }

  function handlePassword(e) {
    setPassword(e.target.value);
  }

  function handleSignUp() {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find((u) => u.email === email);

    if (exists) {
      alert("User already exists");
      return;
    }

    let user = {
      name: name,
      email: email,
      password: password,
    };

    let updatedUsers = [...users, user];

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Signup successful");

    setName("");
    setEmail("");
    setPassword("");

    nav("/login");
  }

  return (
    <div className="d1">
      <h1>Sign Up</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={handleName}
      />
      <br />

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

      <button onClick={handleSignUp}>Sign Up</button>
    </div>
  );
};

export default SignUp;