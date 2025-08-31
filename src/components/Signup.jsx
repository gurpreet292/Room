import React, { useState, useEffect } from "react";
import Dashboard from "./Dashboard.jsx";

function App1() {
  const [isLogin, setIsLogin] = useState(false);
  const [isDashboard, setIsDashboard] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ Check if user already logged in
  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setIsDashboard(true);
    }
  }, []);

  // Signup
  function handleSignup(e) {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find((u) => u.email === email)) {
      alert("Email already exists!");
      return;
    }
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful! Please login.");
    setIsLogin(true);
    setName("");
    setEmail("");
    setPassword("");
  }

  // Login
  function handleLogin(e) {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      alert("Welcome back " + user.name);
      setIsDashboard(true);
    } else {
      alert("Invalid credentials!");
    }
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem("currentUser");
    setIsDashboard(false);
    setIsLogin(true);
  }

  // ✅ Show Dashboard ONLY when logged in
  if (isDashboard) {
    return <Dashboard onLogout={handleLogout} />;
  }

  // ✅ Else show Login / Signup Page
  return (
    <div className="page">
      <header className="header">
        <h2>Recipe</h2>
       
      </header>

      <div className="form-container">
        <h1>{isLogin ? "Login" : "Sign Up"}</h1>
        <p>
          {isLogin
            ? "Login to your account"
            : "New to Recipe? Create an account"}
        </p>

        <form onSubmit={isLogin ? handleLogin : handleSignup}>
          {!isLogin && (
            <div className="input-box">
              <span className="icon">👤</span>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          <div className="input-box">
            <span className="icon">📧</span>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-box">
            <span className="icon">🔒</span>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
        </form>

        <div className="divider">or</div>

        <p className="toggle" onClick={() => setIsLogin(!isLogin)}>
          {isLogin
            ? "New to Recipe? Create an account"
            : "Login to your account"}
        </p>
      </div>
    </div>
  );
}

export default App1;
