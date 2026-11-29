export default function ProfessorCard({ professor }) {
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
        <strong>Área:</strong> {professor.area}
      </p>
    </div>
  );
}
