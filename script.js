const botao = document.getElementById('calcular');
const resultado = document.getElementById('resultado');
const classificacao = document.getElementById('classificacao');

botao.addEventListener('click', function() {
    const peso = Number(document.getElementById('peso').value);
    const altura = Number(document.getElementById('altura').value);

    if (peso === 0 || altura ===0) {
        resultado.textContent = 'Por favor, preencha todos os campos.';
        classificacao.textContent = '';
        return;
    }
    const imc = peso / (altura * altura);
    resultado.textContent = 'Seu IMC é: '+ imc.toFixed(2);

    if (imc < 18.5) {
        classificacao.textContent = 'Classificação: Abaixo do peso';
    } else if (imc < 25) {
        classificacao.textContent = 'Classificação: Peso normal';
    } else if (imc < 30) {
        classificacao.textContent = 'Classificação: Sobrepeso';
    } else {
        classificacao.textContent = 'Classificação: Obesidade';
    }
});