'use client';

import { useState, useEffect, FormEvent } from 'react';
import Link from 'next/link';

// Interface TypeScript para Professor
interface Professor {
  id: number;
  nome: string;
  area: string;
}

// Componente ProfessorCard interno
function ProfessorCard({ professor }: { professor: Professor }) {
  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '12px',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
    }}>
      <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>{professor.nome}</h3>
      <p style={{ margin: 0, color: '#666' }}>
        <strong>Área de Atuação:</strong> {professor.area}
      </p>
    </div>
  );
}

export default function ProfessoresPage() {
  const [professores, setProfessores] = useState<Professor[]>([]);
  const [nome, setNome] = useState<string>('');
  const [area, setArea] = useState<string>('');

  // 1. GET /professores - Buscar professores da API
  const carregarProfessores = async () => {
    try {
      const res = await fetch('http://localhost:3001/professores');
      const data: Professor[] = await res.json();
      setProfessores(data);
    } catch (err) {
      console.error("Erro ao buscar professores:", err);
    }
  };

  useEffect(() => {
    carregarProfessores();
  }, []);

  // 2. POST /professores - Cadastrar novo professor
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!nome || !area) return alert('Preencha todos os campos!');

    try {
      await fetch('http://localhost:3001/professores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, area }),
      });

      setNome('');
      setArea('');
      carregarProfessores();
    } catch (err) {
      console.error("Erro ao cadastrar professor:", err);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <Link href="/" style={{ textDecoration: 'none', color: '#2563eb' }}>
        ← Voltar para o Início
      </Link>

      <h1 style={{ marginTop: '20px' }}>👨‍🏫 Gerenciamento de Professores</h1>

      {/* Formulário de Cadastro */}
      <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', marginBottom: '30px', backgroundColor: '#f8fafc' }}>
        <h3 style={{ marginTop: 0 }}>➕ Cadastrar Novo Professor</h3>

        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Nome do Professor"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Área de Atuação (ex: Desenvolvimento Web)"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>

        <button
          type="submit"
          style={{ backgroundColor: '#b45309', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '4px', cursor: 'pointer' }}
        >
          Cadastrar Professor
        </button>
      </form>

      {/* Listagem */}
      <h2>Lista de Professores</h2>
      {professores.length === 0 ? (
        <p>Nenhum professor encontrado ou carregando dados...</p>
      ) : (
        professores.map((professor) => (
          <ProfessorCard key={professor.id} professor={professor} />
        ))
      )}
    </div>
  );
}