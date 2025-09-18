function fazerLogin(event) {
  if (event) event.preventDefault();

  const user = document.getElementById("usuario").value;
  const pass = document.getElementById("senha").value;

  if (user === "leandro" && pass === "1234") {
    const userData = {
      id: 1,
      name: "Leandro",
      email: "leandro@email.com",
    };

    localStorage.setItem("currentUser", JSON.stringify(userData));
    window.location.href = "/";
  } else {
    alert("Login inválido. Use: usuário: leandro, senha: 1234");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", fazerLogin);
  }

  const currentUser = localStorage.getItem("currentUser");
  if (currentUser && window.location.pathname === "/login.html") {
    window.location.href = "/";
  }
});
