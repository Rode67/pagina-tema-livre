
"use strict";

// Seleciona o formulário e a área de resultado
const formulario = document.getElementById("auraForm");
const resultado = document.getElementById("resultado");

// Verifica se o formulário existe
if (formulario && resultado) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        try {
            let pontos = 0;

            // Verifica as cinco perguntas
            for (let i = 1; i <= 5; i++) {

                const resposta = formulario.querySelector(
                    `input[name="q${i}"]:checked`
                );

                if (!resposta) {
                    throw new Error(
                        `Você esqueceu de responder a pergunta ${i}!`
                    );
                }

                const valor = Number(resposta.value);

                if (![0, 2, 4].includes(valor)) {
                    throw new Error("Resposta inválida!");
                }

                pontos += valor;
            }

            // Calcula a porcentagem de aura
            const aura = pontos * 5;

            let titulo;
            let mensagem;

            if (aura <= 20) {
                titulo = "NPC SUPREMO";
                mensagem = "Sua aura foi confiscada pelo conselho dos betinhas.";
            }
            else if (aura <= 40) {
                titulo = "BETINHA EM TREINAMENTO";
                mensagem = "Você ainda precisa estudar o caminho do sigma.";
            }
            else if (aura <= 60) {
                titulo = "CHAD EM EVOLUÇÃO";
                mensagem = "O rizz está começando a despertar.";
            }
            else if (aura <= 80) {
                titulo = "MOGGER LENDÁRIO";
                mensagem = "Os betinhas sentem sua presença de longe.";
            }
            else {
                titulo = "ADMIN DO BRAINROT";
                mensagem = "Sua aura ultrapassou os limites da realidade. O servidor é seu.";
            }

            // Mostra o resultado
            resultado.innerHTML = `
                <h3>☠️ RESULTADO DO TESTE ☠️</h3>
                <p>${aura} / 100 AURA POINTS</p>
                <p>${titulo}</p>
                <p>${mensagem}</p>
            `;

        } catch (erro) {

            // Mostra mensagens de erro
            resultado.textContent = erro.message;

        }

    });

}
