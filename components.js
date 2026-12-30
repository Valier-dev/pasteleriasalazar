const pages = [
  ["index.html", "Inicio"],
  ["catalogo.html", "Catálogo"],
  ["novedades.html", "Novedades"],
  ["nosotros.html", "Quiénes somos"],
  ["sucursales.html", "Sucursales"],
  ["preguntas.html", "Preguntas"]
];

const currentPage = window.location.pathname.split("/").pop() || "index.html";
const navigation = pages.map(([href, label]) => {
  const current = href === currentPage ? ' aria-current="page"' : "";
  return `<a href="${href}"${current}>${label}</a>`;
}).join("");

const header = document.querySelector("[data-site-header]");
if (!header) {
  throw new Error("No se encontró el contenedor de navegación del sitio.");
}

header.outerHTML = `
<<<<<<< HEAD
=======
  <div class="aviso">Av. 135 Plaza Arka Center · Av. Rancho Viejo · Cancún</div>
>>>>>>> 8ba02e7ae5ce7773108509f66d54c6d5c0f316af
  <header>
    <a class="marca" href="index.html">
      <img src="logo.png" alt="Pastelería Salazar">
      <span>Pastelería Salazar Cancún</span>
    </a>
    <nav aria-label="Navegación principal">${navigation}</nav>
  </header>
`;

const footer = document.querySelector("[data-site-footer]");
if (!footer) {
  throw new Error("No se encontró el contenedor del pie de página.");
}

footer.outerHTML = `
  <footer>
    <p class="neon">¿Pastel?<br>¡Siempre Salazar!</p>
    <div class="pie">
      <div class="pie-marca">
        <img src="logo.png" alt="Pastelería Salazar">
        <p>Pastelería artesanal en Cancún, Quintana Roo.</p>
      </div>
      <div>
        <h3>Explora</h3>
        <ul>
          <li><a href="catalogo.html">Catálogo</a></li>
          <li><a href="novedades.html">Novedades</a></li>
          <li><a href="nosotros.html">Quiénes somos</a></li>
          <li><a href="preguntas.html">Preguntas frecuentes</a></li>
        </ul>
      </div>
      <div>
        <h3>Sucursales</h3>
        <ul>
          <li><a href="sucursales.html">Av. 135, Plaza Arka Center</a></li>
          <li><a href="sucursales.html">Av. Rancho Viejo 238</a></li>
          <li>Todos los días · 11:00 a 20:00</li>
        </ul>
      </div>
    </div>
    <div class="redes">
      <a href="https://www.facebook.com/PasteleriaSalazarCancun" target="_blank" rel="noopener">Facebook</a>
      <a href="https://www.instagram.com/pasteleriasalazar/" target="_blank" rel="noopener">Instagram</a>
    </div>
    <div class="pie-inferior">
      <span><span class="punto-menta" aria-hidden="true"></span>Pastelería Salazar Cancún</span>
      <span>Hecho para celebrar</span>
    </div>
  </footer>
`;
