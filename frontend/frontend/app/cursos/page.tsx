'use client';

import { useState, useEffect, FormEvent } from 'react';
import Link from 'next/link';

// Interface TypeScript para Curso
interface Curso {
  id: number;
  nome: string;
  duracao: string;
}

// Componente CursoCard interno
function CursoCard({ curso }: { curso: Curso }) {
  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '12px',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
    }}>
      <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>{curso.nome}</h3>
      <p style={{ margin: 0, color: '#666' }}>
        <strong>Duração:</strong> {curso.duracao}
      </p>
    </div>
  );
}

export default function CursosPage() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [nome, setNome] = useState<string>('');
  const [duracao, setDuracao] = useState<string>('');

  // 1. GET /cursos - Buscar cursos da API
  const carregarCursos = async () => {
    try {
      const res = await fetch('http://localhost:3001/cursos');
      const data: Curso[] = await res.json();
      setCursos(data);
    } catch (err) {
      console.error("Erro ao buscar cursos:", err);
    }
  };

  useEffect(() => {
    carregarCursos();
  }, []);

  // 2. POST /cursos - Cadastrar novo curso
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!nome || !duracao) return alert('Preencha todos os campos!');

    try {
      await fetch('http://localhost:3001/cursos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, duracao }),
      });

      setNome('');
      setDuracao('');
      carregarCursos();
    } catch (err) {
      console.error("Erro ao cadastrar curso:", err);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <Link href="/" style={{ textDecoration: 'none', color: '#2563eb' }}>
        ← Voltar para o Início
      </Link>

      <h1 style={{ marginTop: '20px' }}>📚 Gerenciamento de Cursos</h1>

      {/* Formulário de Cadastro */}
      <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', marginBottom: '30px', backgroundColor: '#f8fafc' }}>
        <h3 style={{ marginTop: 0 }}>➕ Cadastrar Novo Curso</h3>

        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Nome do Curso (ex: Sistemas de Informação)"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Duração (ex: 4 anos)"
            value={duracao}
            onChange={(e) => setDuracao(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>

        <button
          type="submit"
          style={{ backgroundColor: '#047857', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '4px', cursor: 'pointer' }}
        >
          Cadastrar Curso
        </button>
      </form>

      {/* Listagem */}
      <h2>Lista de Cursos</h2>
      {cursos.length === 0 ? (
        <p>Nenhum curso encontrado ou carregando dados...</p>
      ) : (
        cursos.map((curso) => (
          <CursoCard key={curso.id} curso={curso} />
        ))
      )}
    </div>
  );
}