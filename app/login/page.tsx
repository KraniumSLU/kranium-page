"use client";

import { useState } from "react";
import "./login.css";
import Particles from "../components/Particles";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <div className="login-wrapper relative">

      {/* 🔷 BACKGROUND DINÂMICO */}
      <Particles />

      {/* 🔷 CONTAINER */}
      <div className="login-container relative z-10">

        {/* 🔷 LOGO + GLITCH */}
        <h1 className="login-title glitch" data-text="KRANIUM">
          KRANIUM
        </h1>

        <p className="login-subtitle neon-pulse">
          Automating a Better World
        </p>

        {/* 🔷 FORM */}
        <form onSubmit={handleLogin} className="login-form">

          <div className="input-group">
            <label>Email</label>
            <input
              className="input-kranium"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              className="input-kranium"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="login-button btn-primary">
            Access System
          </button>
        </form>

        {/* 🔷 FOOTER */}
        <p className="login-footer">
          Secure access • IoT • AI • Automation
        </p>

      </div>
    </div>
  );
}