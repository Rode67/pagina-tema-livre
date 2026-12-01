
"use strict";

const formulario = document.getElementById("auraForm");
const resultado = document.getElementById("resultado");

if (formulario && resultado) {
    formulario.addEventListener("submit", function(event) {
        event.preventDefault();
        resultado.textContent = "";

        try {
            // Valida o campo numérico
            const quantidade = document.getElementById("quantidade");
            const numero = Number(quantidade.value);

            if (quantidade.value.trim() === "" || !Number.isInteger(numero) || numero < 0 || numero > 20) {
                throw new Error("Digite um número inteiro entre 0 e 20!");
            }

            let pontos = 0;

            // Verifica se todas as perguntas foram respondidas
            for (let i = 1; i <= 5; i++) {
                const resposta = formulario.querySelector(
                    `input[name="q${i}"]:checked`
                );

                if (!resposta) {
                    throw new Error(`Responda à pergunta ${i} antes de revelar sua aura!`);
                }

                const valor = Number(resposta.value);

                if (![0, 2, 4].includes(valor)) {
                    throw new Error("Resposta inválida detectada.");
                }

                pontos += valor;
            }

            // Calcula a aura de 0 a 100
            const aura = (pontos * 4) + numero;

            let titulo;
            let mensagem;

            if (aura <= 20) {
                titulo = "NPC SUPREMO";
                mensagem = "Sua aura foi confiscada pelo conselho dos betinhas.";
            } else if (aura <= 40) {
                titulo = "BETINHA EM TREINAMENTO";
                mensagem = "Você ainda precisa estudar o caminho do sigma.";
            } else if (aura <= 60) {
                titulo = "CHAD EM EVOLUÇÃO";
                mensagem = "O rizz está começando a despertar.";
            } else if (aura <= 80) {
                titulo = "MOGGER LENDÁRIO";
                mensagem = "Os betinhas sentem sua presença de longe.";
            } else {
                titulo = "ADMIN DO BRAINROT";
                mensagem = "Sua aura ultrapassou os limites da realidade. O servidor é seu.";
            }

            resultado.innerHTML = `
                <h3>☠️ RESULTADO DO TESTE ☠️</h3>
                <p>${aura} / 100 AURA POINTS</p>
                <p>${titulo}</p>
                <p>${mensagem}</p>
            `;

        } catch (erro) {
            resultado.textContent = erro.message;
        }
    });
}
