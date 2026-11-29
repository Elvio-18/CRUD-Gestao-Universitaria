'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="main-container">
      {/* Estilos CSS para suporte a gradientes, animações de hover e tipografia */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        body {
          margin: 0;
          font-family: 'Plus Jakarta Sans', sans-serif;
          background-color: #0f172a;
          color: #f8fafc;
          min-height: 100vh;
        }

        .main-container {
          min-height: 100vh;
          background: radial-gradient(circle at 50% -20%, #1e1b4b 0%, #0f172a 75%);
          padding: 40px 20px;
        }

        /* Banner Hero Superior */
        .hero-banner {
          text-align: center;
          padding: 50px 20px 30px;
          max-width: 800px;
          margin: 0 auto 50px auto;
        }

        .badge {
          display: inline-block;
          padding: 6px 16px;
          border-radius: 9999px;
          background: rgba(99, 102, 241, 0.15);
          border: 1px solid rgba(129, 140, 248, 0.3);
          color: #818cf8;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 20px;
          backdrop-filter: blur(8px);
        }

        .gradient-title {
          font-size: 3rem;
          font-weight: 800;
          margin: 0 0 16px 0;
          background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 50%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.025em;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: #94a3b8;
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
        }

        /* Grid de Cards Interativos */
        .grid-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
          max-width: 1000px;
          margin: 0 auto 60px auto;
        }

        .nav-card {
          position: relative;
          background: rgba(30, 41, 59, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          padding: 32px 24px;
          text-decoration: none;
          color: inherit;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          backdrop-filter: blur(12px);
          display: flex;
          flex-direction: column;
        }

        /* Linha com gradiente no topo do card */
        .nav-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--card-gradient);
          opacity: 0.7;
          transition: opacity 0.3s ease;
        }

        /* Efeito de Elevação e Brilho no Hover */
        .nav-card:hover {
          transform: translateY(-10px) scale(1.02);
          border-color: rgba(255, 255, 255, 0.25);
          box-shadow: 0 20px 30px -10px rgba(0, 0, 0, 0.6), var(--card-glow);
        }

        .nav-card:hover::before {
          opacity: 1;
        }

        .icon-wrapper {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.75rem;
          margin-bottom: 20px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .card-title {
          font-size: 1.4rem;
          font-weight: 700;
          margin: 0 0 10px 0;
          color: #f8fafc;
        }

        .card-description {
          font-size: 0.95rem;
          color: #94a3b8;
          line-height: 1.5;
          margin: 0 0 24px 0;
          flex-grow: 1;
        }

        .card-action {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--action-color);
          display: flex;
          align-items: center;
          gap: 6px;
          transition: gap 0.2s ease;
        }

        .nav-card:hover .card-action {
          gap: 12px;
        }

        /* Banner de Rodapé de Status */
        .footer-banner {
          max-width: 1000px;
          margin: 0 auto;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(168, 85, 247, 0.08) 100%);
          border: 1px solid rgba(168, 85, 247, 0.2);
          border-radius: 16px;
          padding: 20px 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .footer-text h4 {
          margin: 0 0 4px 0;
          font-size: 1rem;
          color: #f8fafc;
        }

        .footer-text p {
          margin: 0;
          font-size: 0.85rem;
          color: #94a3b8;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 185, 129, 0.15);
          color: #34d399;
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .dot {
          width: 8px;
          height: 8px;
          background-color: #34d399;
          border-radius: 50%;
          box-shadow: 0 0 8px #34d399;
        }
      `}</style>

      {/* Hero Banner */}
      <header className="hero-banner">
        <span className="badge">✨ Painel Administrativo AV2</span>
        <h1 className="gradient-title">Sistema Acadêmico Fullstack</h1>
        <p className="hero-subtitle">
          Gerenciamento integrado de alunos, cursos e docentes com comunicação em tempo real via API REST.
        </p>
      </header>

      {/* Cards de Navegação com Hover e Cores Gradientes */}
      <main className="grid-cards">
        {/* Card Alunos */}
        <Link
          href="/alunos"
          className="nav-card"
          style={{
            '--card-gradient': 'linear-gradient(90deg, #3b82f6, #6366f1)',
            '--card-glow': '0 0 25px rgba(59, 130, 246, 0.25)',
            '--action-color': '#60a5fa'
          }}
        >
          <div className="icon-wrapper">👨‍🎓</div>
          <h2 className="card-title">Alunos</h2>
          <p className="card-description">
            CRUD completo para cadastrar, visualizar, editar dados e remover registros de alunos.
          </p>
          <span className="card-action">Acessar Alunos →</span>
        </Link>

        {/* Card Cursos */}
        <Link
          href="/cursos"
          className="nav-card"
          style={{
            '--card-gradient': 'linear-gradient(90deg, #10b981, #14b8a6)',
            '--card-glow': '0 0 25px rgba(16, 185, 129, 0.25)',
            '--action-color': '#34d399'
          }}
        >
          <div className="icon-wrapper">📚</div>
          <h2 className="card-title">Cursos</h2>
          <p className="card-description">
            Consulta e cadastro das ofertas de graduação e cursos da instituição.
          </p>
          <span className="card-action">Acessar Cursos →</span>
        </Link>

        {/* Card Professores */}
        <Link
          href="/professores"
          className="nav-card"
          style={{
            '--card-gradient': 'linear-gradient(90deg, #f59e0b, #ec4899)',
            '--card-glow': '0 0 25px rgba(245, 158, 11, 0.25)',
            '--action-color': '#fbbf24'
          }}
        >
          <div className="icon-wrapper">👨‍🏫</div>
          <h2 className="card-title">Professores</h2>
          <p className="card-description">
            Gestão do corpo docente e suas respectivas áreas de especialização.
          </p>
          <span className="card-action">Acessar Professores →</span>
        </Link>
      </main>

      {/* Banner de Status do Backend */}
      <footer className="footer-banner">
        <div className="footer-text">
          <h4>API Node.js & Express</h4>
          <p>Endereço: http://localhost:3001</p>
        </div>
        <div className="status-badge">
          <span className="dot"></span> Backend Conectado
        </div>
      </footer>
    </div>
  );
}
