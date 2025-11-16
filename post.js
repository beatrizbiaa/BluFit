async function enviarDados(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const idade = document.getElementById('idade').value.trim();

  if (!nome || !idade) {
    Swal.fire({
      title: "Campos vazios",
      text: "Por favor, preencha todos os campos.",
      icon: "warning",
      confirmButtonText: "OK"
    });
    return;
  }

  const payload = { nome, idade: Number(idade) };

  try {
    const response = await fetch('http://localhost:3000/pessoas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error("Erro no servidor: " + response.status);
    }

    Swal.fire({
      title: "Dados enviados!",
      html: `Nome: <b>${nome}</b><br>Idade: <b>${idade}</b>`,
      icon: "success",
      confirmButtonText: "OK"
    });

    document.getElementById('nome').value = '';
    document.getElementById('idade').value = '';

  } catch (erro) {
    Swal.fire({
      title: "Erro ao enviar",
      text: erro.message,
      icon: "error",
      confirmButtonText: "OK"
    });
  }
}
