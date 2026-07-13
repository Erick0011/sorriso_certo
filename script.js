// Formulário de marcação — placeholder pronto a ligar a um serviço real
// (Web3Forms, Formspree, ou a API própria da Pixel24 no Hetzner)
document.getElementById("marcacaoForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const servico = document.getElementById("servico").value;

  // TODO: substituir por fetch real para o endpoint de formulário escolhido
  // Exemplo (Web3Forms):
  // fetch("https://api.web3forms.com/submit", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ access_key: "TUA_CHAVE", ...Object.fromEntries(new FormData(this)) })
  // });

  alert(`Obrigado, ${nome}! Recebemos o seu pedido de marcação para "${servico}" — entraremos em contacto em breve.`);
  this.reset();
});
