// The only place the nav lives. Add or remove pages here.
const PAGES = [
  ["index.html", "Home"],
  ["products.html", "Products"],
  ["stay.html", "Stay with us"],
  ["contact.html", "Get in touch"],
  ["employment.html", "Employment"],
  ["algaculture.html", "What is algaculture?"],
];

// Cloudflare serves /products.html as /products, so normalize before comparing
const slug = p => p.replace(/\.html$/, "").replace(/\/$/, "").replace(/^\//, "") || "index";
const here = slug(location.pathname);

document.getElementById("site-header").innerHTML = `
  <div class="wrap">
    <a class="brand" href="index.html">tolkien.farm</a>
    <nav><ul>
      ${PAGES.map(([href, label]) =>
        `<li><a href="${href}"${slug(href) === here ? ' aria-current="page"' : ""}>${label}</a></li>`
      ).join("")}
    </ul></nav>
  </div>`;
