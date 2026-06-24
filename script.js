function toggleTema() {
  document.documentElement.classList.toggle("dark");

  localStorage.setItem(
    "tema",
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );
}

function toggleTexto() {
  document.getElementById("extra").classList.toggle("ativo");
}

function toggleEmail() {
  document.getElementById("email-box").classList.toggle("ativo");
}