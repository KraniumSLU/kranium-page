"use client";

import { useState } from "react";
import "./dashboard.css";

type Status = "pending" | "progress" | "done" | "problem";

export default function Dashboard() {
  const [active, setActive] = useState<Status>("pending");

  const counts = {
    pending: Math.max(0, 12),
    progress: Math.max(0, 5),
    done: Math.max(0, 20),
    problem: Math.max(0, 2),
  };

  return (
    <div className="dashboard-wrapper">

      {/* 🔷 SIDEBAR */}
      <aside className="sidebar">
        <h2 className="sidebar-title">KRANIUM</h2>

        <nav>
          <button className="sidebar-item">Dashboard</button>
          <button className="sidebar-item">Solicitações</button>
          <button className="sidebar-item">Tratativas com Clientes</button>
          <button className="sidebar-item">Financeiro</button>
          <button className="sidebar-item">Usuários Cadastrados</button>
          <button className="sidebar-item">Gráficos</button>
          <button className="sidebar-item">Configurações</button>
        </nav>
      </aside>

      {/* 🔷 MAIN */}
      <main className="dashboard-main">

        {/* 🔷 STATUS */}
        <div className="status-bar">

          <button
            className={`status-card pending ${active === "pending" ? "active" : ""}`}
            onClick={() => setActive("pending")}
          >
            Pendentes
            <span>{counts.pending}</span>
          </button>

          <button
            className={`status-card progress ${active === "progress" ? "active" : ""}`}
            onClick={() => setActive("progress")}
          >
            Em Andamento
            <span>{counts.progress}</span>
          </button>

          <button
            className={`status-card done ${active === "done" ? "active" : ""}`}
            onClick={() => setActive("done")}
          >
            Finalizadas
            <span>{counts.done}</span>
          </button>

          <button
            className={`status-card problem ${active === "problem" ? "active" : ""}`}
            onClick={() => setActive("problem")}
          >
            Problemas
            <span>{counts.problem}</span>
          </button>

        </div>

        {/* 🔷 CONTENT */}
        <div className="dashboard-content">
          <h1>{active.toUpperCase()}</h1>
          <p>Painel de dados dinâmicos.</p>
        </div>

      </main>
    </div>
  );
}