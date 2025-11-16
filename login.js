// Função que é chamada quando o botão de login é clicado
function fazerLogin() {
    // Obter os valores dos inputs
    var nome = document.getElementById('nome').value;
    var senha = document.getElementById('senha').value;

    // Fazer uma requisição GET - READ e buscar a pessoa
    fetch('http://localhost:3000/pessoas')
    .then(resposta => resposta.json())
    .then(data => {
        // Busca a pessoa cujo nome e senha estejam com os valores digitados
        var pessoa = data.find(pessoas => pessoas.nome === nome && pessoas.senha === senha);  
       
        // Se existir tal pessoa...
        if (pessoa) {
            // Deixa tudo em minúsculo para evitar erros de digitação
            const nomeUsuario = pessoa.nome.toLowerCase();

            // Verifica o nome e redireciona para a página correspondente
            if (nomeUsuario === "deleta") {
                window.location.href = "./delete_ad.html";
            } else if (nomeUsuario === "post") {
                window.location.href = "./post_admin.html";
            } else if (nomeUsuario === "get") {
                window.location.href = "./get_admin.html";
            } else if (nomeUsuario === "put") {
                window.location.href = "./put_admin.html";
            } else {
                // Senão, redireciona para a página normal
                window.location.href = "./bemvindo.html";
            }
        } else {
            // Caso contrário, exibir um alerta com erro de usuário ou senha
            alert("Usuário/Senha incorretos! Tente novamente!");
        }
    });
}
