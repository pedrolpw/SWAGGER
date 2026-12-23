"use strict";
/* ===== EDITE AQUI =====
   Preços e produtos abaixo são EXEMPLOS: troque pelos reais.
   available:false = esgotado | isNew = Novidades | featured = Destaques
   sizes: [] ou colors: [] = produto sem essa opção
   id: único e nunca reutilizado. Quanto maior, mais novo. */
const WHATSAPP = "5581998548080";
const CATEGORIES = ["Camisetas", "Calças", "Acessórios", "Bermudas", "Tenis", "Conjuntos" ];
const ROUPA = ["P", "M", "G", "GG"];
const Tenis = ["38", "39", "40", "41", "42", "41", "42", "43" ];
const img = name => `assets/images/${name}`;
const products = [
  
  { id: 1, name: "Camiseta Corteiz", 
    valor: 89.90, category: "Camisetas", 
    image: img("corteiz1.jpg"), 
    sizes: ROUPA, 
    colors: ["Branco"], 
    description: "Camiseta Básica Corteiz",
    available: true },
  
  { id: 2, name: "Camiseta Corteiz", 
    valor: 89.90, category: "Camisetas", 
    image: img("corteiz2.jpg"), sizes: ROUPA, 
    colors: ["Branco"],
    description: "Camiseta Corteiz (Consultar Cores E Tamanhos).", 
    available: true, featured: true },

  { id: 3, name: "Calça Moletom", 
    valor: 140.00, 
    category: "Calças", 
    image: img("calçamoletom.png"), 
    sizes: ROUPA, 
    colors: ["Cinza"], 
    description: "Calça de moletom de modelagem ampla.", 
    available: true, featured: true, isNew: true },
  
  { id: 4, name: "Tenis Airmax 95 Neon", 
    valor: 350.00, 
    category: "Tenis", 
    image: img("airmaxverdeneon.png"), 
    sizes: [], 
    colors: ["Verde Neon"], 
    description: "Tênis Airmax 95 na cor neon.", 
    available: true, isNew: true },

  { id: 5, name: "Conjunto Syna World Cinza", 
    valor: 300.00, 
    category: "Conjuntos", 
    image: img("syna.jpg"), 
    sizes: ROUPA, 
    colors: ["Cinza"], 
    description: "Moletom Com Capuz E Short Syna World (Consultar Frete)", 
    available: true, isNew: true },

  { id: 6, name: "Conjunto Syna World Laranja", 
    valor: 300.00, 
    category: "Conjuntos", 
    image: img("synaorange.png"), 
    sizes: ROUPA, 
    colors: ["Laranja"], 
    description: "Moletom Com Capuz E Short Syna World (Consultar Frete)", 
    available: true, isNew: true },

  { id: 7, name: "Moletom Dois Lados Azul", 
    valor: 188.99, 
    category: "Conjuntos", 
    image: img("moletomdoisladosazul.png"), 
    sizes: ROUPA, 
    colors: ["Azul"], 
    description: "Moletom Dois Lados Azul (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 8, name: "Moletom Dois Lados Vermelho Carmesim", 
    valor: 188.99, 
    category: "Conjuntos", 
    image: img("moletomdoisladosvermelho.png"), 
    sizes: ROUPA, 
    colors: ["Vermelho Carmesim"], 
    description: "Moletom Dois Lados Vermelho Carmesim (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 9, name: "Moletom Dois Lados Amarelo", 
    valor: 188.99, 
    category: "Conjuntos", 
    image: img("moletomdoisladosamarelo.png"), 
    sizes: ROUPA, 
    colors: ["Amarelo"], 
    description: "Moletom Dois Lados Amarelo (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 10, name: "Camiseta Básica Syna World Verde", 
    valor: 89.99, 
    category: "Camisetas", 
    image: img("synabasicaverdeneon.png"), 
    sizes: ROUPA, 
    colors: ["Verde"], 
    description: "Camiseta Syna World Verde (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },
    
  { id: 11, name: "Camiseta Básica Syna World Branca", 
    valor: 89.99, 
    category: "Camisetas", 
    image: img("synabasicabranca.png"), 
    sizes: ROUPA, 
    colors: ["Branca"], 
    description: "Camiseta Syna World Branca (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 12, name: "Tenis Asics Gel Nyc Azul", 
    valor: 199.99, 
    category: "Tenis", 
    image: img("asicsgelazul.png"), 
    sizes: Tenis, 
    colors: ["Azul"], 
    description: "Tenis Asics Gel Nyc Azul (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 13, name: "Tenis Asics Gel Nyc Cinza", 
    valor: 199.99, 
    category: "Tenis", 
    image: img("asicsgelcinza.png"), 
    sizes: Tenis, 
    colors: ["Cinza"], 
    description: "Tenis Asics Gel Nyc Cinza (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 14, name: "Tenis Nike Airmax 95 Azul", 
    valor: 350.00, 
    category: "Tenis", 
    image: img("airmaxazul.WEBP"), 
    sizes: Tenis, 
    colors: ["Azul"], 
    description: "Tenis Nike Airmax 95 Azul (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 15, name: "Jorts Lavagem Cinza", 
    valor: 80.00, 
    category: "Bermudas", 
    image: img("jortscinza.png"), 
    sizes: ROUPA, 
    colors: ["Cinza"], 
    description: "Bermuda Jorts Lavagem Cinza (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 17, name: "Calça Flare Azul", 
    valor: 169.99, 
    category: "Calças", 
    image: img("calçaflareazul.png"), 
    sizes: ROUPA, 
    colors: ["Azul"], 
    description: "Calça Jeans Flare Azul (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 18, name: "Calça Baggy Camuflada", 
    valor: 169.99, 
    category: "Calças", 
    image: img("calçabaggyverdecamuflada.png"), 
    sizes: ROUPA, 
    colors: ["Verde Camuflada"], 
    description: "Calça Jeans Baggy Verde Camuflada (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 19, name: "Jorts Lavagem Azul Com Desenhos (Acessórios Não Inclusos)", 
    valor: 119.99, 
    category: "Bermudas", 
    image: img("jortsazuldesenho.png"), 
    sizes: ROUPA, 
    colors: ["Azul Com Desenhos"], 
    description: "Jorts Lavagem Azul Com Desenhos - Acessórios Não Inclusos - (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },

  { id: 20, name: "Polo Syna World Preta", 
    valor: 150.00, 
    category: "Camisetas", 
    image: img("polosynapreta.png"), 
    sizes: ROUPA, 
    colors: ["Preta"], 
    description: "Polo Syna World Preta (Consultar As Medidas No Whatsapp)", 
    available: true, isNew: true },
];
/* ===== FIM DA ÁREA DE EDIÇÃO ===== */

const KEY = "swagger-cart-v1";
const $ = id => document.getElementById(id);
const money = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }).replace(/\u00a0/g, " ");
const find = id => products.find(p => p.id === id);
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Cria elementos sem innerHTML: textos nunca são interpretados como HTML.
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k in node) node[k] = v; else node.setAttribute(k, v);
  }
  node.append(...children);
  return node;
}

// Só aceita do localStorage itens que ainda existem e são válidos.
function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return data.filter(i => {
      const p = i && find(i.id);
      return p && p.available && Number.isInteger(i.qty) && i.qty > 0 && i.qty <= 99 &&
        (p.sizes.length ? p.sizes.includes(i.size) : i.size === "") &&
        (p.colors.length ? p.colors.includes(i.color) : i.color === "");
    });
  } catch { return []; }
}
let cart = loadCart();

const totalValue = () => cart.reduce((s, i) => s + Math.round(find(i.id).valor * 100) * i.qty, 0) / 100;
const lineValue = i => Math.round(find(i.id).valor * 100) * i.qty / 100;
const details = i => [i.size && `Tamanho: ${i.size}`, i.color && `Cor: ${i.color}`].filter(Boolean);

function message() {
  const blocks = cart.map(i => [find(i.id).name, ...details(i), `Quantidade: ${i.qty}`, `Valor: ${money(lineValue(i))}`].join("\n"));
  return `Olá! Gostaria de fazer um pedido na SWAGGER®.\n\nMEU PEDIDO:\n\n${blocks.join("\n\n")}\n\nTOTAL: ${money(totalValue())}\n\nGostaria de confirmar a disponibilidade e receber as informações para pagamento.\n\nObrigado!`;
}

let toastTimer;
function toast(text) {
  const box = $("toast");
  ($("cart").open ? $("cart") : document.body).append(box);
  box.textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.textContent = "", 2500);
}

function add(id, size, color, qty) {
  const item = cart.find(i => i.id === id && i.size === size && i.color === color);
  if (item) item.qty = Math.min(99, item.qty + qty); else cart.push({ id, size, color, qty });
  save();
  toast(`${find(id).name} adicionado à sacola`);
  const bag = $("bag-btn");
  bag.classList.remove("bump"); void bag.offsetWidth; bag.classList.add("bump");
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* navegação restrita */ }
  renderCart();
}

function renderCart() {
  $("count").textContent = cart.reduce((s, i) => s + i.qty, 0);
  $("items").replaceChildren(...(cart.length ? cart.map((i, n) => {
    const p = find(i.id);
    const step = (label, text, delta) => el("button", { type: "button", textContent: text, ariaLabel: `${label} quantidade de ${p.name}`, onclick: () => {
      i.qty = Math.max(1, Math.min(99, i.qty + delta)); save();
      $("items").children[n].querySelectorAll("button")[delta < 0 ? 0 : 1].focus();
    } });
    return el("li", {},
      el("img", { src: p.image, alt: "", width: 72, height: 90 }),
      el("div", {},
        el("h3", { textContent: p.name }),
        el("p", { className: "muted", textContent: details(i).join(" | ") }),
        el("p", { textContent: `${i.qty}x ${money(p.valor)} = ${money(lineValue(i))}` }),
        el("div", { className: "qty" }, step("Diminuir", "−", -1), el("span", { textContent: i.qty }), step("Aumentar", "+", 1),
          el("button", { type: "button", className: "plain", textContent: "Remover", onclick: () => { cart.splice(n, 1); save(); $("cart").querySelector("[data-close]").focus(); } }))));
  }) : [el("p", { textContent: "Sua sacola está vazia. Explore a coleção para escolher suas peças." })]));
  $("subtotal").textContent = $("total").textContent = money(totalValue());
  const link = $("checkout");
  if (cart.length) link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message())}`;
  else link.removeAttribute("href");
  link.setAttribute("aria-disabled", String(!cart.length));
  $("clear").hidden = !cart.length;
}

function card(p) {
  const url = `#produto/${p.id}`;
  const quick = () => {
    if (p.sizes.length || p.colors.length) { location.hash = url; toast("Escolha as opções da peça"); }
    else add(p.id, "", "", 1);
  };
  return el("article", { className: "card" },
    el("a", { href: url, className: "photo", tabIndex: -1, ariaHidden: "true" }, el("img", { src: p.image, alt: "", loading: "lazy", width: 800, height: 1000 })),
    el("p", { className: "muted", textContent: p.category }),
    el("p", { className: "seal", textContent: "CONSULTAR FRETE!" }),
    el("h3", { textContent: p.name }),
    el("p", { textContent: money(p.valor) }),
    el("div", { className: "actions" },
      el("a", { href: url, className: "btn ghost", textContent: "Ver peça", ariaLabel: `Ver peça ${p.name}` }),
      el("button", { type: "button", className: "btn", disabled: !p.available, textContent: p.available ? "Adicionar" : "Esgotado", ariaLabel: `${p.available ? "Adicionar" : "Esgotado"}: ${p.name}`, onclick: quick })));
}

function renderCatalog() {
  const term = plain($("search").value.trim()), cat = $("category").value, order = $("sort").value;
  const list = products.filter(p => (!cat || p.category === cat) && plain(p.name).includes(term))
    .sort((a, b) => order === "asc" ? a.valor - b.valor : order === "desc" ? b.valor - a.valor : b.id - a.id);
  $("catalog").replaceChildren(...list.map(card));
  $("status").textContent = list.length ? `Peças encontradas: ${list.length}` : "Nenhuma peça encontrada. Mude a busca ou a categoria.";
}

function renderProduct(p) {
  const options = (title, name, values) => values.length ? el("fieldset", {}, el("legend", { textContent: title }),
    ...values.map(v => el("label", { className: "opt" }, el("input", { type: "radio", name, value: v }), el("span", { textContent: v })))) : "";
  const qty = el("input", { type: "number", name: "qty", min: 1, max: 99, value: 1, required: true });
  const error = el("p", { className: "error", role: "alert" });
  const form = el("form", { className: "info", noValidate: true },
    el("p", { className: "muted", textContent: p.category }),
    el("h1", { textContent: p.name, tabIndex: -1 }),
    el("p", { textContent: money(p.valor) }),
    el("p", { textContent: p.description }),
    el("p", { className: "seal", textContent: "100% original" }),
    options("Tamanho", "size", p.sizes), options("Cor", "color", p.colors),
    el("label", {}, "Quantidade", qty), error,
    el("button", { className: "btn", disabled: !p.available, textContent: p.available ? "Adicionar ao carrinho" : "Esgotado" }),
    el("a", { href: "#colecao", textContent: "Voltar à coleção" }));
  form.onsubmit = e => {
    e.preventDefault();
    const data = new FormData(form), size = data.get("size") || "", color = data.get("color") || "", n = Number(qty.value);
    const missing = [p.sizes.length && !size && "o tamanho", p.colors.length && !color && "a cor"].filter(Boolean);
    if (missing.length) error.textContent = `Selecione ${missing.join(" e ")}.`;
    else if (!Number.isInteger(n) || n < 1 || n > 99) error.textContent = "Informe uma quantidade de 1 a 99.";
    else { error.textContent = ""; add(p.id, size, color, n); }
  };
  $("product").replaceChildren(el("img", { src: p.image, alt: p.name, width: 800, height: 1000 }), form);
}

function route() {
  const match = location.hash.match(/^#produto\/(\d+)$/);
  const p = match && find(Number(match[1]));
  const wasProduct = !$("product").hidden;
  $("home").hidden = !!p;
  $("product").hidden = !p;
  document.title = p ? `${p.name} | SWAGGER` : "SWAGGER";
  if (p) {
    renderProduct(p);
    window.scrollTo({ top: 0, behavior: "instant" });
    $("product").querySelector("h1").focus({ preventScroll: true });
  } else if (wasProduct && location.hash.length > 1) {
    $(location.hash.slice(1))?.scrollIntoView();
  }
}

function closeMenu() {
  $("menu").classList.remove("open");
  $("menu-btn").setAttribute("aria-expanded", "false");
}
function closeCart() {
  const d = $("cart");
  const done = () => { d.classList.remove("closing"); d.close(); };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
  d.classList.add("closing");
  setTimeout(done, 240);
}

$("menu-btn").onclick = () => $("menu-btn").setAttribute("aria-expanded", String($("menu").classList.toggle("open")));
$("menu").onclick = e => { if (e.target.closest("a")) closeMenu(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
$("bag-btn").onclick = () => $("cart").showModal();
document.querySelectorAll("[data-close]").forEach(b => b.onclick = closeCart);
$("cart").onclick = e => { if (e.target === $("cart") && e.offsetX < 0) closeCart(); };
$("clear").onclick = () => { if ($("clear").dataset.sure) { cart = []; save(); delete $("clear").dataset.sure; $("clear").textContent = "Limpar sacola"; }
  else { $("clear").dataset.sure = "1"; $("clear").textContent = "Toque de novo para limpar"; } };
window.addEventListener("storage", e => { if (e.key === KEY) { cart = loadCart(); renderCart(); } });

CATEGORIES.forEach(c => {
  $("category").append(el("option", { value: c, textContent: c }));
  $("categories").append(el("button", { type: "button", textContent: c, onclick: () => {
    $("category").value = c; $("search").value = ""; renderCatalog(); $("colecao").scrollIntoView();
  } }));
});
$("search").oninput = $("category").onchange = $("sort").onchange = renderCatalog;
$("news").replaceChildren(...products.filter(p => p.isNew).slice(-4).reverse().map(card));
$("featured").replaceChildren(...products.filter(p => p.featured).slice(0, 4).map(card));
renderCatalog();
renderCart();
window.addEventListener("hashchange", route);
route();

// Animação ao rolar a página
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
  }), { threshold: 0.05 });
  document.querySelectorAll("main section.wrap:not(#product), .about").forEach(s => { s.classList.add("reveal"); io.observe(s); });
}
