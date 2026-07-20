let listaDeNumerosSorteados = [];
let numeroLimite = 100;
let numeroSecreto = gerarnumeroSecreto();
let tentativas = 1;
''

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', `Tente adivinhar o número secreto entre 1 e ${numeroLimite}!`);


function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1', 'Você acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mesagemTentativas = `Voce acertou o número secreto em ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mesagemTentativas);

    } else if (chute < numeroSecreto) {
        exibirTextoNaTela('h1', 'Você errou!');
        exibirTextoNaTela('p', 'O número secreto é maior do que ' + chute + '. Tente novamente!');

    } else {
        exibirTextoNaTela('h1', 'Você errou!');
        exibirTextoNaTela('p', 'O número secreto é menor do que ' + chute + '. Tente novamente!');

    }
    tentativas++;
    limparCampo();
    document.getElementById('reiniciar').removeAttribute('disabled');
}

function gerarnumeroSecreto() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeNumerosSorteados = listaDeNumerosSorteados.length;

    if (quantidadeDeNumerosSorteados >= numeroLimite) {
        alert(`Todos os números entre 1 e ${numeroLimite}} já foram sorteados. Reinicie o jogo para sortear novamente.`);
        return null;
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarnumeroSecreto();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}


function reiniciarJogo() {
    numeroSecreto = gerarnumeroSecreto();
    tentativas = 1;
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', `Tente adivinhar o número secreto entre 1 e ${numeroLimite}!`);
    limparCampo();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

