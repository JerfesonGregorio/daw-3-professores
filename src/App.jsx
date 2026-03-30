import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useParams, Navigate } from 'react-router-dom';
import './App.css';

const PROFESSORES = [
  {
    id: 'prof1',
    nome: 'Prof. Rodolfo',
    disciplinas: [
      { nome: 'Algoritmos e Estrutura de Dados', curso: 'Ciência da Computação', semestre: '2º Semestre' },
      { nome: 'Inteligência Artificial', curso: 'Sistemas de Informação', semestre: '6º Semestre' }
    ]
  },
  {
    id: 'prof2',
    nome: 'Profa. Ada Lovelace',
    disciplinas: [
      { nome: 'Lógica de Programação', curso: 'Engenharia de Software', semestre: '1º Semestre' },
      { nome: 'Arquitetura de Computadores', curso: 'Ciência da Computação', semestre: '3º Semestre' }
    ]
  },
  {
    id: 'prof3',
    nome: 'Prof. John von Neumann',
    disciplinas: [
      { nome: 'Matemática Discreta', curso: 'Sistemas de Informação', semestre: '1º Semestre' },
      { nome: 'Sistemas Operacionais', curso: 'Engenharia de Software', semestre: '4º Semestre' }
    ]
  }
];

const Modal = ({ dados, onClose }) => {
  if (!dados) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Contato Enviado com Sucesso!</h3>
        <div className="modal-body">
          <p><strong>Nome do Aluno:</strong> {dados.nome}</p>
          <p><strong>Assunto:</strong> {dados.assunto}</p>
          <p><strong>Mensagem:</strong> {dados.mensagem}</p>
        </div>
        <button onClick={onClose} className="btn-fechar">Fechar</button>
      </div>
    </div>
  );
};

const PaginaProfessor = ({ professor }) => {
  const [formData, setFormData] = useState({ nome: '', assunto: '', mensagem: '' });
  const [modalDados, setModalDados] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setModalDados(formData);
    setFormData({ nome: '', assunto: '', mensagem: '' });
  };

  return (
    <div className="page-container">
      <h2>{professor.nome}</h2>
      
      <div className="disciplinas-section">
        <h3>Disciplinas Lecionadas</h3>
        <ul>
          {professor.disciplinas.map((disc, index) => (
            <li key={index}>
              <strong>{disc.nome}</strong> - {disc.curso} ({disc.semestre})
            </li>
          ))}
        </ul>
      </div>

      <div className="form-section">
        <h3>Entrar em Contato</h3>
        <form onSubmit={handleSubmit} className="contato-form">
          <label>
            Nome do Aluno:
            <input type="text" name="nome" value={formData.nome} onChange={handleChange} required />
          </label>
          <label>
            Assunto:
            <input type="text" name="assunto" value={formData.assunto} onChange={handleChange} required />
          </label>
          <label>
            Mensagem:
            <textarea name="mensagem" value={formData.mensagem} onChange={handleChange} rows="4" required />
          </label>
          <button type="submit" className="btn-enviar">Enviar Mensagem</button>
        </form>
      </div>

      {modalDados && <Modal dados={modalDados} onClose={() => setModalDados(null)} />}
    </div>
  );
};

const ProfessorWrapper = () => {
  const { id } = useParams();
  const professor = PROFESSORES.find(p => p.id === id);

  if (!professor) {
    return <Navigate to="/" />;
  }

  return <PaginaProfessor key={professor.id} professor={professor} />;
};

const PaginaInicial = () => (
  <div className="page-container">
    <h2>Bem-vindo ao Portal Docente</h2>
    <p>Utilize o menu acima para navegar entre as páginas dos professores, visualizar suas disciplinas e entrar em contato.</p>
  </div>
);

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="menu-navegacao">
          <NavLink 
            to="/" 
            end 
            className={({ isActive }) => isActive ? 'ativo' : ''}
          >
            Página Inicial
          </NavLink>
          
          {PROFESSORES.map(prof => (
            <NavLink 
              key={prof.id} 
              to={`/professor/${prof.id}`} 
              className={({ isActive }) => isActive ? 'ativo' : ''}
            >
              {prof.nome}
            </NavLink>
          ))}
        </nav>

        <main className="conteudo-principal">
          <Routes>
            <Route path="/" element={<PaginaInicial />} />
            <Route path="/professor/:id" element={<ProfessorWrapper />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}