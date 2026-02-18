function comprar() {

    let tipo = document.getElementById('tipo-ingresso');
    let quantidade = document.getElementById('qtd').value;

    if (quantidade <= 0) {
        alert('A quantidade deve ser maior que zero. Verifique!');
        return;
    }

    if (tipo.value == 'pista') {
        comprarPista(quantidade);
    } else if (tipo.value == 'inferior') {
        comprarInferior(quantidade);
    } else  {
        comprarSuperior(quantidade);
    }
}

function comprarPista(quantidade) {

    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);

    if (quantidade > qtdPista) {
        alert('Desculpe, não temos ingressos suficientes para a quantidade solicitada. Por favor, reduza a quantidade ou escolha outro tipo de ingresso.');
    } else {
        qtdPista = qtdPista - quantidade;
        document.getElementById('qtd-pista').textContent = qtdPista;
        alert(`Você comprou ${quantidade} ingresso(s) Pista! Aproveite o show!`);
    }
}

function comprarInferior(quantidade) {

    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);

    if (quantidade > qtdInferior) {
        alert('Desculpe, não temos ingressos suficientes para a quantidade solicitada. Por favor, reduza a quantidade ou escolha outro tipo de ingresso.');
    } else {
        qtdInferior = qtdInferior - quantidade;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        alert(`Você comprou ${quantidade} ingresso(s) Inferior! Aproveite o show!`);
    }
}

function comprarSuperior(quantidade) {

    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);

    if (quantidade > qtdSuperior) {
        alert('Desculpe, não temos ingressos suficientes para a quantidade solicitada. Por favor, reduza a quantidade ou escolha outro tipo de ingresso.');
    } else {
        qtdSuperior = qtdSuperior - quantidade;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        alert(`Você comprou ${quantidade} ingresso(s) Superior! Aproveite o show!`);
    }
}