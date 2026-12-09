import React from 'react';
import { useState } from "react";
import { demoUsers } from "../data/users";
import { Users, Lock, Mail, Eye, EyeOff } from "lucide-react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    setError("");
    const user = demoUsers.find(
      (candidate) =>
        candidate.email.toLowerCase() === email.trim().toLowerCase() &&
        candidate.password === password
    );
    if (!user) {
      setError("Invalid email or password. Please try again.");
      return;
    }
    onLogin(user);
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="brand">
          <div className="brand-icon"><Users size={27} /></div>
          <h2>Crystal People</h2>
          <p>Performance made meaningful.</p>
        </div>

        <div className="login-heading">
          <h1>Welcome back</h1>
          <p>Sign in to your workspace to continue.</p>
        </div>

        <form onSubmit={handleLogin}>
          <label htmlFor="email">Email address</label>
          <div className="input-wrapper">
            <Mail size={18} />
            <input id="email" type="email" placeholder="Enter your email"
              value={email} onChange={(event) => setEmail(event.target.value)} required />
          </div>

          <label htmlFor="password">Password</label>
          <div className="input-wrapper">
            <Lock size={18} />
            <input id="password" type={showPassword ? "text" : "password"}
              placeholder="Enter your password" value={password}
              onChange={(event) => setPassword(event.target.value)} required />
            <button type="button" className="password-toggle"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((visible) => !visible)}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <div className="error-message" role="alert">{error}</div>}
          <button type="submit" className="login-button">Sign in to workspace</button>
        </form>

        <div className="demo-box">
          <strong>Demo accounts</strong>
          <button type="button" onClick={() => { setEmail("manager@crystal.com"); setPassword("manager123"); setError(""); }}>
            Manager – Use demo credentials
          </button>
          <button type="button" onClick={() => { setEmail("employee@crystal.com"); setPassword("employee123"); setError(""); }}>
            Employee – Use demo credentials
          </button>
        </div>
        <p className="login-footer">© 2026 Crystal Group. All rights reserved.</p>
      </section>
    </main>
  );
}
