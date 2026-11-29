'use client';

import { useState, useEffect, FormEvent } from 'react';
import Link from 'next/link';

// Interface TypeScript para a entidade Aluno
interface Aluno {
  id: number;
  nome: string;
  curso: string;
}

// Componente AlunoCard declarado diretamente no mesmo arquivo
function AlunoCard({ aluno }: { aluno: Aluno }) {
  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '16px',
      marginBottom: '12px',
      backgroundColor: '#f9f9f9'
    }}>
      <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>{aluno.nome}</h3>
      <p style={{ margin: 0, color: '#666' }}>
        <strong>Curso:</strong> {aluno.curso}
      </p>
    </div>
  );
}

export default function AlunosPage() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [nome, setNome] = useState<string>('');
  const [curso, setCurso] = useState<string>('');
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // 1. GET: Buscar alunos da API no Backend
  const carregarAlunos = async () => {
    try {
      const res = await fetch('http://localhost:3001/alunos');
      const data: Aluno[] = await res.json();
      setAlunos(data);
    } catch (err) {
      console.error("Erro ao buscar alunos:", err);
    }
  };

  useEffect(() => {
    carregarAlunos();
  }, []);

  // 2. POST / PUT: Salvar aluno
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!nome || !curso) return alert('Preencha todos os campos!');

    try {
      if (editandoId !== null) {
        await fetch(`http://localhost:3001/alunos/${editandoId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nome, curso }),
        });
        setEditandoId(null);
      } else {
        await fetch('http://localhost:3001/alunos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nome, curso }),
        });
      }

      setNome('');
      setCurso('');
      carregarAlunos();
    } catch (err) {
      console.error("Erro ao salvar aluno:", err);
    }
  };

  const handleIniciarEdicao = (aluno: Aluno) => {
    setEditandoId(aluno.id);
    setNome(aluno.nome);
    setCurso(aluno.curso);
  };

  const handleCancelarEdicao = () => {
    setEditandoId(null);
    setNome('');
    setCurso('');
  };

  // 3. DELETE: Excluir aluno
  const handleExcluir = async (id: number) => {
    if (!confirm('Deseja realmente excluir este aluno?')) return;

    try {
      await fetch(`http://localhost:3001/alunos/${id}`, { method: 'DELETE' });
      carregarAlunos();
    } catch (err) {
      console.error("Erro ao excluir aluno:", err);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <Link href="/" style={{ textDecoration: 'none', color: '#2563eb' }}>
        ← Voltar para o Início
      </Link>
      
      <h1 style={{ marginTop: '20px' }}>👨‍🎓 Gerenciamento de Alunos</h1>

      {/* Formulário */}
      <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', marginBottom: '30px', backgroundColor: '#f8fafc' }}>
        <h3 style={{ marginTop: 0 }}>
          {editandoId !== null ? '✏️ Editar Aluno' : '➕ Cadastrar Novo Aluno'}
        </h3>
        
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Nome do Aluno"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Curso"
            value={curso}
            onChange={(e) => setCurso(e.target.value)}
            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            type="submit" 
            style={{ 
              backgroundColor: editandoId !== null ? '#d97706' : '#2563eb', 
              color: '#fff', 
              border: 'none', 
              padding: '10px 16px', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            {editandoId !== null ? 'Salvar Alterações' : 'Cadastrar Aluno'}
          </button>

          {editandoId !== null && (
            <button 
              type="button" 
              onClick={handleCancelarEdicao} 
              style={{ backgroundColor: '#64748b', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '4px', cursor: 'pointer' }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      {/* Lista */}
      <h2>Lista de Alunos</h2>
      {alunos.length === 0 ? (
        <p>Nenhum aluno encontrado ou carregando dados...</p>
      ) : (
        alunos.map((aluno) => (
          <div key={aluno.id} style={{ position: 'relative' }}>
            <AlunoCard aluno={aluno} />
            
            <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '8px' }}>
              <button
                onClick={() => handleIniciarEdicao(aluno)}
                style={{ backgroundColor: '#f59e0b', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}
              >
                Editar
              </button>

              <button
                onClick={() => handleExcluir(aluno.id)}
                style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}
              >
                Excluir
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}