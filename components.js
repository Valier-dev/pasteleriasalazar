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

const whatsappButton = document.createElement("a");
whatsappButton.className = "whatsapp-flotante";
whatsappButton.href = "https://wa.me/529983955892";
whatsappButton.target = "_blank";
whatsappButton.rel = "noopener";
whatsappButton.setAttribute("aria-label", "Contactar a Pastelería Salazar por WhatsApp");
whatsappButton.innerHTML = `
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L0 24l6.5-1.7a11.8 11.8 0 0 0 5.6 1.4h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.4ZM12.1 21.7a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.9 1 1-3.8-.2-.4a9.8 9.8 0 0 1-1.5-5.2c0-5.5 4.5-10 10-10 2.7 0 5.2 1 7.1 2.9a9.9 9.9 0 0 1 2.9 7.1c0 5.5-4.5 10-10 10Zm5.5-7.5c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-1 1.1-.2.2-.4.2-.7.1-.3-.1-1.2-.5-2.3-1.4-.8-.7-1.4-1.6-1.6-1.9-.2-.3 0-.5.1-.7l.5-.6.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3.1 4.8 4.3.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.3.2-.6.2-1.1.1-1.3 0-.2-.2-.3-.5-.4Z"/>
  </svg>
  <span>WhatsApp</span>
`;
document.body.append(whatsappButton);
