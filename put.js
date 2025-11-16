function buscarDados() {
    let id = document.getElementById('identificador').value;

    fetch('http://localhost:3000/pessoas', {
        method: 'GET'
    })
    .then(resposta => resposta.json())
    .then(dados => {
        let pessoaEncontrada = dados.find(pessoa => pessoa.id == id);

        if (pessoaEncontrada) {
            document.getElementById('nomeAtualizar').value = pessoaEncontrada.nome;
            document.getElementById('idadeAtualizar').value = pessoaEncontrada.idade;
            document.getElementById('identificador').value = pessoaEncontrada.id;
        } else {
            alert("Pessoa não encontrada")
            ;
        }
    });
}

function atualizarDados() {
    let id = document.getElementById('identificador').value;
    let nome = document.getElementById('nomeAtualizar').value;
    let idade = document.getElementById('idadeAtualizar').value;

    fetch(`http://localhost:3000/pessoas/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nome: nome, idade: Number(idade) })
    })
    .then(resposta => resposta.json())
    .then(() => {
       

    });
}
