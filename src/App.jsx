import './App.css'
import React, { useState } from 'react';
import Questionario from './components/Questionario';
import Resultado from './components/Resultado';

function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [currentPage, setCurrentPage] = useState('home');
  const [userData, setUserData] = useState(null);
  const [resultadoFinal, setResultadoFinal] = useState(null);

  const handleIniciarTeste = async () => {
    if (!nome || !email) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/api/usuario', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nome, email }),
      });

      if (!response.ok) {
        throw new Error('Erro ao iniciar o teste. Tente novamente.');
      }

      const data = await response.json();
      console.log("Teste iniciado com sucesso!", data);

      setUserData(data);
      setCurrentPage('questionario');

    } catch (error) {
      console.error("Erro na requisição:", error);
      alert(error.message);
    }
  };

  const handleFinalizarTeste = async (id_questionario, ids_respostas) => {
    try {
      const response = await fetch('http://localhost:3001/api/questionario', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id_questionario, ids_respostas }),
      });

      if (!response.ok) {
        throw new Error('Erro ao finalizar o teste. Tente novamente.');
      }

      const data = await response.json();
      console.log("Teste finalizado com sucesso!", data);
      
      setResultadoFinal(data);
      setCurrentPage('resultado');

    } catch (error) {
      console.error("Erro na requisição:", error);
      alert(error.message);
    }
  };

  const handleEnviarEmail = async () => {

    console.log("Dados do usuário para email:", userData);
    console.log("Resultado final para email:", resultadoFinal);

  if (!userData || !userData.id_questionario || !resultadoFinal || resultadoFinal.pontuacao === undefined) {
    alert("Dados do questionário ou pontuação não encontrados.");
    return;
  }

  try {
    const response = await fetch('http://localhost:3001/api/questionario/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        id_questionario: userData.id_questionario,
        pontuacao_total: resultadoFinal.pontuacao, 
      }),
    });

    if (!response.ok) {
      throw new Error('Erro ao enviar o email. Tente novamente.');
    }

    alert("Email enviado com sucesso!");

  } catch (error) {
    console.error("Erro no envio do email:", error);
    alert(error.message);
  }
};

  const handleReiniciarTeste = () => {
    setNome('');
    setEmail('');
    setUserData(null);
    setResultadoFinal(null);
    setCurrentPage('home');
  };

  
  if (currentPage === 'questionario' && userData) {
    return (
      <Questionario 
        userData={userData}
        onFinalizarTeste={handleFinalizarTeste} 
      />
    );
  }

  if (currentPage === 'resultado' && resultadoFinal) {
    return (
      <Resultado 
        nome={resultadoFinal.nome} 
        pontuacaoTotal={resultadoFinal.pontuacao} 
        onEnviarEmail={handleEnviarEmail} 
        onReiniciarTeste={handleReiniciarTeste} 
      />
    );
  }

  return (
    <div className="App">
      <h1>Questionário de Perfil</h1>
      <p>Bem-vindo! Para começar o teste, por favor, insira seu nome e e-mail.</p>
      
      <form>
        <div>
          <label htmlFor="nome">Nome: </label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="email">E-mail: </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button type="button" onClick={handleIniciarTeste}>
          Iniciar Teste
        </button>
      </form>
    </div>
  );
}

export default App;