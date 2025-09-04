import React from "react";

const Resultado = ({ nome, pontuacaoTotal, onEnviarEmail, onReiniciarTeste }) => {
    return (
        <div>
            <h1>Resultado do Teste</h1>
            <p>Parabens, {nome}!</p>
            <p>Sua pontuação final é: <strong>{pontuacaoTotal}</strong></p>

            <button onClick={onEnviarEmail} style={{ marginRight: '10px' }}>
                Enviar Resultado por E-mail
            </button>

            <button onClick={onReiniciarTeste}>
                Iniciar Novo Teste
            </button>
        </div>
    );
}

export default Resultado;