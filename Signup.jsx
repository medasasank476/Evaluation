import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [firstName, setFirst] = useState("");
  const [lastName, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (password !== confirm) {
      alert("Passwords do not match!");
      return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some((u) => u.email === email)) {
      alert("Email already registered!");
      return;
    }
    users.push({ firstName, lastName, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created successfully! Please login.");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="auth-wrapper">
        <div className="auth-form">
          <h2>Create Account</h2>
          <form onSubmit={handleSignup}>
            <input type="text" placeholder="First Name" onChange={(e) => setFirst(e.target.value)} required />
            <input type="text" placeholder="Last Name" onChange={(e) => setLast(e.target.value)} required />
            <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
            <input type="password" placeholder="Confirm Password" onChange={(e) => setConfirm(e.target.value)} required />
            <button type="submit">Sign Up</button>
          </form>
          <p>Already have an account? <Link to="/">Login</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
