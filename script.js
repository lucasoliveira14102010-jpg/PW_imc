const alturaInput = document.querySelector('#altura');
const pesoInput = document.querySelector('#peso');
const resultadoElement = document.querySelector('#resultado');
const botao = document.querySelector('#btn');

botao.addEventListener('click', calcularImc);

function calcularImc() {
    const altura = Number(alturaInput.value);
    const peso = Number(pesoInput.value);

    if (!Number.isFinite(altura) || !Number.isFinite(peso) || altura <= 0 || peso <= 0) {
        resultadoElement.textContent = 'Informe uma altura e um peso válidos.';
        return;
    }

    const imc = peso / (altura * altura);
    let classificacao;

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
    } else if (imc < 25) {
        classificacao = 'Peso normal';
    } else if (imc < 30) {
        classificacao = 'Sobrepeso';
    } else if (imc < 35) {
        classificacao = 'Obesidade grau 1';
    } else if (imc < 40) {
        classificacao = 'Obesidade grau 2';
    } else {
        classificacao = 'Obesidade grau 3';
    }

    resultadoElement.textContent = `Seu IMC é ${imc.toFixed(2)} — ${classificacao}.`;
}