let amigos = [];

function adicionar() {

    let nomeAmigo = document.getElementById('nome-amigo').value;

    if (nomeAmigo.trim() === '') {
        alert('O nome do amigo não pode ser vazio. Por favor, insira um nome válido.');
        return;
    }

    if (amigos.includes(nomeAmigo)) {
        alert('Este amigo já foi adicionado. Por favor, insira um nome diferente.');
        return;
    }

    let listaAmigos = document.getElementById('lista-amigos');
    amigos.push(nomeAmigo);

    if (listaAmigos.textContent == '') {
        listaAmigos.textContent = nomeAmigo;
}   else {
        listaAmigos.textContent = listaAmigos.textContent + ', ' + nomeAmigo;
    }   

    nomeAmigo.value = '';
}

function sortear() {

    if (amigos.length < 4) {
        alert('É necessário ter pelo menos 4 amigos para realizar o sorteio. Por favor, adicione mais amigos.');
        return;
    }

    embaralha(amigos);
    let sorteio = document.getElementById('lista-sorteio');

    for (let i = 0; i < amigos.length; i++) {

        if (i == amigos.length - 1) {
        sorteio.innerHTML = sorteio.innerHTML + amigos[i] + '--->' + amigos[0] + '<br>';
    }  else {
        sorteio.innerHTML = sorteio.innerHTML + amigos[i] + '--->' + amigos[i + 1] + '<br>';
    }
}

function embaralha(listaAmigos) {

    for (let indice = listaAmigos.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [listaAmigos[indice - 1], listaAmigos[indiceAleatorio]] = 
            [listaAmigos[indiceAleatorio], listaAmigos[indice - 1]];
    }
    }
}

function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').textContent = '';
    document.getElementById('lista-sorteio').textContent = '';
}

