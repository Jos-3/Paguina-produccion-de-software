// ===== BASE DE DATOS SIMULADA =====
class Database {
  constructor() {
    this.usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  }

  guardar() {
    localStorage.setItem("usuarios", JSON.stringify(this.usuarios));
  }

  registrar(usuario) {
    const existe = this.usuarios.find(u => u.correo === usuario.correo);
    if (existe) return false;

    this.usuarios.push(usuario);
    this.guardar();
    return true;
  }

  login(correo, password) {
    return this.usuarios.find(
      u => u.correo === correo && u.password === password
    );
  }
}

const db = new Database();

// ===== CONTROL DE PÁGINAS =====
function showPage(pageId) {
  const usuario = localStorage.getItem("usuarioActivo");

  if (!usuario && pageId !== "login" && pageId !== "registro") {
    pageId = "login";
  }

  document.querySelectorAll(".page").forEach(p => p.style.display = "none");
  document.getElementById(pageId).style.display = "block";
}

// ===== NAVBAR =====
function actualizarNavbar() {
  const nav = document.getElementById("navButtons");
  const usuario = localStorage.getItem("usuarioActivo");

  if (usuario) {
    nav.innerHTML = `
      <button onclick="showPage('inicio')">Inicio</button>
      <button onclick="showPage('recetas')">Recetas</button>
      <button onclick="cerrarSesion()">Cerrar Sesión</button>
    `;
  } else {
    nav.innerHTML = "";
  }
}

// ===== REGISTRO =====
document.getElementById("registroForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombreReg").value.trim();
  const correo = document.getElementById("correoReg").value.trim();
  const fecha = document.getElementById("fechaReg").value;
  const password = document.getElementById("passwordReg").value;

  const exito = db.registrar({ nombre, correo, fecha, password });

  const mensaje = document.getElementById("mensajeRegistro");

  if (exito) {
    mensaje.style.color = "green";
    mensaje.textContent = "Usuario registrado 🎉";
    showPage("login");
  } else {
    mensaje.style.color = "red";
    mensaje.textContent = "Correo ya registrado ❌";
  }
});

// ===== LOGIN =====
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const correo = document.getElementById("correo").value.trim();
  const password = document.getElementById("password").value;

  const usuario = db.login(correo, password);
  const mensaje = document.getElementById("mensajeLogin");

  if (usuario) {
    localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
    actualizarNavbar();
    showPage("inicio");
  } else {
    mensaje.style.color = "red";
    mensaje.textContent = "Credenciales incorrectas ❌";
  }
});

// ===== CERRAR SESIÓN =====
function cerrarSesion() {
  localStorage.removeItem("usuarioActivo");
  actualizarNavbar();
  showPage("login");
}

// ===== INICIO OBLIGATORIO =====
actualizarNavbar();

if (localStorage.getItem("usuarioActivo")) {
  showPage("inicio");
} else {
  showPage("login");
}