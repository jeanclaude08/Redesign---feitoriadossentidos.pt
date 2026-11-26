// <!-- Este script serve para guardar no amazenamento local do browser, o modo escolhido pelo utilizador -->
// <!-- Vai buscar a checkbox que controla o tema no CSS -->
const checkboxTema = document.getElementById("modo-escuro");

// Ao carregar a página, verifica se o utilizador tinha escolhido o modo escuro
if (localStorage.getItem("tema") === "dark") {
  checkboxTema.checked = true;
}

// Sempre que o botão muda, guarda a escolha ("dark" ou "light") no armazenamento local do browser
checkboxTema.addEventListener("change", function () {
  if (checkboxTema.checked) {
    localStorage.setItem("tema", "dark");
  } else {
    localStorage.setItem("tema", "light");
  }
});
