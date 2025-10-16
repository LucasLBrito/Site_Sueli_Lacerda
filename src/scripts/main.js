// src/scripts/main.js
(function() {
  // Inicializa EmailJS
  emailjs.init("SEU_USER_ID"); // Substitua pelo seu User ID

  // Seleciona o formulário
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function(e) {
    e.preventDefault(); // Evita recarregar a página

    // Coleta valores dos campos
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validação básica
    if (!name || !email || !message) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Digite um email válido!");
      return;
    }

    // Envia a mensagem usando EmailJS
    emailjs.send("SEU_SERVICE_ID", "SEU_TEMPLATE_ID", {
      from_name: name,
      from_email: email,
      message: message
    })
    .then(function(response) {
      alert("Mensagem enviada com sucesso!");
      form.reset(); // Limpa o formulário
    }, function(error) {
      alert("Erro ao enviar a mensagem, tente novamente.");
      console.error(error);
    });
  });
})();
