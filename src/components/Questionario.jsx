import React, { useState, useEffect } from 'react';

const Questionario = ({ userData, onFinalizarTeste }) => {
  const [perguntas, setPerguntas] = useState([]);
  const [respostas, setRespostas] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPerguntas = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/perguntas');
        if (!response.ok) {
          throw new Error('Erro ao buscar as perguntas.');
        }
        const data = await response.json();
        setPerguntas(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPerguntas();
  }, []);

  const handleSelecionarResposta = (perguntaId, respostaId) => {
    setRespostas({
      ...respostas,
      [perguntaId]: respostaId,
    });
  };

  const handleFinalizarTeste = () => {
    const ids_respostas = Object.values(respostas);
    if (ids_respostas.length !== perguntas.length) {
      alert("Por favor, responda a todas as perguntas antes de finalizar.");
      return;
    }
    onFinalizarTeste(userData.id_questionario, ids_respostas);
  };

  if (loading) {
    return <div>Carregando perguntas...</div>;
  }

  if (error) {
    return <div>Erro: {error}</div>;
  }

  return (
    <div>
      <h1>Questionário</h1>
      <p>Bem-vindo, {userData.nome}!</p>
      {perguntas.map((pergunta) => (
        <div key={pergunta.id_pergunta} style={{ marginBottom: '20px' }}>
          <h3>{pergunta.titulo}</h3>
          {pergunta.alternativas.map((alternativa) => (
            <div key={alternativa.id_alternativa}>
              <input
                type="radio"
                id={`alt-${alternativa.id_alternativa}`}
                name={`pergunta-${pergunta.id_pergunta}`}
                value={alternativa.id_alternativa}
                // Adiciona o atributo checked
                checked={respostas[pergunta.id_pergunta] === alternativa.id_alternativa}
                onChange={() => handleSelecionarResposta(pergunta.id_pergunta, alternativa.id_alternativa)}
              />
              <label htmlFor={`alt-${alternativa.id_alternativa}`}>
                {alternativa.descricao}
              </label>
            </div>
          ))}
        </div>
      ))}
      <button onClick={handleFinalizarTeste}>
        Finalizar Teste
      </button>
    </div>
  );
};

export default Questionario;