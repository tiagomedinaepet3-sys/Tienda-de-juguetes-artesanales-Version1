import { useEffect, useMemo, useState } from "react";
import { authenticate, signOut } from "./lib/auth";

type IconName =
  | "search"
  | "user"
  | "bag"
  | "menu"
  | "close"
  | "arrow"
  | "chevron"
  | "heart"
  | "minus"
  | "plus"
  | "check"
  | "instagram"
  | "sparkle"
  | "leaf"
  | "shield"
  | "truck";

const Icon = ({ name, size = 20 }: { name: IconName; size?: number }) => {
  const paths: Record<IconName, React.ReactNode> = {
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5.5 20c.5-4 2.7-6 6.5-6s6 2 6.5 6" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14l-1 12H6L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    heart: <path d="M20.8 5.7c-1.5-2-4.5-2.2-6.2-.4L12 8l-2.6-2.7C7.7 3.5 4.7 3.7 3.2 5.7c-1.4 1.9-1 4.5.6 6.1L12 20l8.2-8.2c1.6-1.6 2-4.2.6-6.1Z" />,
    minus: <path d="M6 12h12" />,
    plus: <path d="M12 6v12M6 12h12" />,
    check: <path d="m5 12 4 4L19 6" />,
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" />
      </>
    ),
    sparkle: <path d="M12 2c.5 5.8 4.2 9.5 10 10-5.8.5-9.5 4.2-10 10-.5-5.8-4.2-9.5-10-10 5.8-.5 9.5-4.2 10-10Z" />,
    leaf: <path d="M20 4C10 4 5 9 5 16c4 1 11 0 15-12ZM4 20c3-5 7-8 12-11" />,
    shield: <path d="M12 3 5 6v5c0 4.8 2.7 8.3 7 10 4.3-1.7 7-5.2 7-10V6l-7-3Zm-3 9 2 2 4-5" />,
    truck: (
      <>
        <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
};

const ages = [
  { range: "0—12 meses", title: "Sensorial", position: "0%" },
  { range: "1—3 años", title: "Primeros pasos", position: "33.3%" },
  { range: "3—6 años", title: "Juego simbólico", position: "66.6%" },
  { range: "+6 años", title: "Construcción y lógica", position: "100%" },
];

const products = [
  {
    id: 1,
    name: "Arcoíris Bosque",
    category: "Bloques",
    age: "1 a 3 años",
    price: 34900,
    tag: "Más elegido",
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=900&q=85",
    color: "#E6D8C5",
  },
  {
    id: 2,
    name: "Camioncito Olmo",
    category: "Vehículos",
    age: "3 a 6 años",
    price: 28700,
    tag: "Hecho a mano",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=900&q=85",
    color: "#D5DFD2",
  },
  {
    id: 3,
    name: "Torre Equilibrio",
    category: "Encastres",
    age: "1 a 3 años",
    price: 31500,
    tag: "Hecho a mano",
    image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=900&q=85",
    color: "#E7CCB9",
  },
  {
    id: 4,
    name: "Cocinita Lino",
    category: "Cocina y hogar",
    age: "3 a 6 años",
    price: 128000,
    tag: "Edición limitada",
    image: "https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=900&q=85",
    color: "#E3DED2",
  },
  {
    id: 5,
    name: "Familia del Bosque",
    category: "Muñecos de tela",
    age: "3 a 6 años",
    price: 42600,
    tag: "Nuevo",
    image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=900&q=85",
    color: "#D7DFD5",
  },
  {
    id: 6,
    name: "Bloques Villa",
    category: "Bloques",
    age: "+6 años",
    price: 51900,
    tag: "Hecho a mano",
    image: "https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9d?auto=format&fit=crop&w=900&q=85",
    color: "#E8D9C6",
  },
  {
    id: 7,
    name: "Tabla de Formas",
    category: "Encastres",
    age: "0 a 12 meses",
    price: 24500,
    tag: "Montessori",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=900&q=85",
    color: "#DCE1D7",
  },
  {
    id: 8,
    name: "Caravana Nómade",
    category: "Vehículos",
    age: "+6 años",
    price: 47800,
    tag: "Edición limitada",
    image: "https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=900&q=85",
    color: "#E8D0BF",
  },
  {
    id: 9,
    name: "Set Matero Pampeano",
    category: "Cocina y hogar",
    age: "3 a 6 años",
    price: 38900,
    tag: "Hecho en La Pampa",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=85",
    color: "#E5D7C3",
  },
  {
    id: 10,
    name: "Balero Criollo",
    category: "Encastres",
    age: "+6 años",
    price: 14900,
    tag: "Clásico argentino",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=900&q=85",
    color: "#DCE0D4",
  },
  {
    id: 11,
    name: "Ta-Te-Ti de Algarrobo",
    category: "Juegos de mesa",
    age: "+6 años",
    price: 21900,
    tag: "Hecho a mano",
    image: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=900&q=85",
    color: "#E6D6C2",
  },
  {
    id: 12,
    name: "Dominó del Monte",
    category: "Juegos de mesa",
    age: "+6 años",
    price: 26500,
    tag: "Madera maciza",
    image: "https://6b1959813783fc8fbff5c992.imgix.net/sandbox/61AuhfGcUJL._AC_UF894,1000_QL80_.jpg",
    color: "#D7DFD4",
  },
  {
    id: 13,
    name: "Fauna Argentina",
    category: "Encastres",
    age: "3 a 6 años",
    price: 32900,
    tag: "Carpincho · Yaguareté · Hornero",
    image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=900&q=85",
    color: "#E7CDB9",
  },
  {
    id: 14,
    name: "Camión Chañar",
    category: "Vehículos",
    age: "3 a 6 años",
    price: 41900,
    tag: "Madera maciza",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=900&q=85",
    color: "#CCD8C9",
  },
  {
    id: 15,
    name: "Autitos Ruta 35",
    category: "Vehículos",
    age: "1 a 3 años",
    price: 29500,
    tag: "Set x 3",
    image: "https://images.unsplash.com/photo-1599443015574-be5fe8a05783?auto=format&fit=crop&w=900&q=85",
    color: "#E7D2C1",
  },
  {
    id: 16,
    name: "Caballito de Arrastre",
    category: "Vehículos",
    age: "1 a 3 años",
    price: 37600,
    tag: "Primeros pasos",
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=900&q=85",
    color: "#DDD7C7",
  },
  {
    id: 17,
    name: "Arcoíris Waldorf Pampa",
    category: "Bloques",
    age: "1 a 3 años",
    price: 44900,
    tag: "Pinturas al agua",
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=900&q=85",
    color: "#E8CDB9",
  },
  {
    id: 18,
    name: "Bloques Guatambú & Paraíso",
    category: "Bloques",
    age: "+6 años",
    price: 56900,
    tag: "42 piezas",
    image: "https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9d?auto=format&fit=crop&w=900&q=85",
    color: "#E4D7C2",
  },
  {
    id: 19,
    name: "Frutas Cortables",
    category: "Cocina y hogar",
    age: "3 a 6 años",
    price: 35500,
    tag: "Unión con abrojo",
    image: "https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=900&q=85",
    color: "#E8D1BE",
  },
  {
    id: 20,
    name: "Trencito Apilable",
    category: "Encastres",
    age: "1 a 3 años",
    price: 39900,
    tag: "Hecho a mano",
    image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=900&q=85",
    color: "#D4DED0",
  },
  {
    id: 21,
    name: "Muñeco de Apego Calandria",
    category: "Muñecos de tela",
    age: "0 a 12 meses",
    price: 28900,
    tag: "Tela natural",
    image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=900&q=85",
    color: "#E5DCCF",
  },
];

const categories = ["Todos", "Encastres", "Vehículos", "Cocina y hogar", "Bloques", "Juegos de mesa", "Muñecos de tela"];
const formatPrice = (value: number) => `$ ${value.toLocaleString("es-AR")} ARS`;

type CartItem = { product: (typeof products)[number]; quantity: number };
type User = { name: string; email: string };

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [category, setCategory] = useState("Todos");
  const [ageFilter, setAgeFilter] = useState("Todas las edades");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customer, setCustomer] = useState({ name: "", delivery: "" });
  const [selected, setSelected] = useState<(typeof products)[number] | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState<number[]>([]);
  const [cartNotice, setCartNotice] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [user, setUser] = useState<User | null>(() => {
    try {
      return JSON.parse(localStorage.getItem("nido-user") || "null");
    } catch {
      return null;
    }
  });
  const [authBusy, setAuthBusy] = useState(false);

  const filtered = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === "Todos" || product.category === category) &&
          (ageFilter === "Todas las edades" || product.age === ageFilter) &&
          product.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [category, ageFilter, query],
  );

  useEffect(() => {
    document.body.style.overflow = selected || mobileOpen || cartOpen || accountOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected, mobileOpen, cartOpen, accountOpen]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const addToCart = (product: (typeof products)[number], amount = 1) => {
    setCart((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      return existing
        ? items.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + amount } : item)
        : [...items, { product, quantity: amount }];
    });
    setCartNotice(true);
    window.setTimeout(() => setCartNotice(false), 2200);
  };

  const updateCart = (id: number, amount: number) => {
    setCart((items) =>
      items
        .map((item) => item.product.id === id ? { ...item, quantity: item.quantity + amount } : item)
        .filter((item) => item.quantity > 0),
    );
  };

  const handleAuth = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthBusy(true);
    const fields = new FormData(event.currentTarget);
    const authenticated = await authenticate(authMode, {
      name: String(fields.get("name") || ""),
      email: String(fields.get("email") || ""),
      phone: String(fields.get("phone") || ""),
      password: String(fields.get("password") || ""),
    });
    setUser(authenticated);
    localStorage.setItem("nido-user", JSON.stringify(authenticated));
    setAuthBusy(false);
  };

  const finishOrder = (event: React.FormEvent) => {
    event.preventDefault();
    const lines = cart.map((item) => `• ${item.product.name} x${item.quantity} — ${formatPrice(item.product.price * item.quantity)}`);
    const message = [
      "Hola Nido & Roble, quiero realizar este pedido:",
      "",
      `Nombre: ${customer.name}`,
      `Entrega en: ${customer.delivery}`,
      "",
      "Productos:",
      ...lines,
      "",
      `TOTAL: ${formatPrice(cartTotal)}`,
      "",
      "¿Me confirman disponibilidad y forma de pago? ¡Gracias!",
    ].join("\n");
    window.location.href = `https://wa.me/?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="site-shell">
      <header className="header">
        <a href="#inicio" className="brand" aria-label="Nido y Roble, inicio">
          <span className="brand-mark"><span /></span>
          <span>Nido <em>&</em> Roble</span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#edades">Por edades</a>
          <a href="#historia">Nuestra historia</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={() => setSearchOpen(!searchOpen)} aria-label="Buscar">
            <Icon name="search" />
          </button>
          <button className="icon-button account-button" onClick={() => setAccountOpen(true)} aria-label={user ? `Cuenta de ${user.name}` : "Mi cuenta"}><Icon name="user" /></button>
          {user && <button className="user-chip" onClick={() => setAccountOpen(true)}>Hola, {user.name.split(" ")[0]}</button>}
          <button className="icon-button bag-button" onClick={() => setCartOpen(true)} aria-label={`Carrito con ${cartCount} productos`}>
            <Icon name="bag" />
            <span>{cartCount}</span>
          </button>
          <button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Abrir menú">
            <Icon name="menu" />
          </button>
        </div>
        <div className={`search-panel ${searchOpen ? "open" : ""}`}>
          <Icon name="search" size={18} />
          <input
            autoFocus={searchOpen}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar juguetes..."
            aria-label="Buscar juguetes"
          />
          <button onClick={() => { setSearchOpen(false); setQuery(""); }} aria-label="Cerrar búsqueda"><Icon name="close" size={18} /></button>
        </div>
      </header>

      <div className={`mobile-drawer ${mobileOpen ? "open" : ""}`}>
        <button onClick={() => setMobileOpen(false)} aria-label="Cerrar menú"><Icon name="close" /></button>
        <div className="brand">Nido <em>&</em> Roble</div>
        {["Inicio", "Catálogo", "Por edades", "Nuestra historia", "Contacto"].map((link) => (
          <a key={link} href={`#${link.toLowerCase().split(" ")[0]}`} onClick={() => setMobileOpen(false)}>{link}<Icon name="arrow" /></a>
        ))}
      </div>
      {mobileOpen && <div className="drawer-backdrop" onClick={() => setMobileOpen(false)} />}

      <main>
        <section className="hero" id="inicio">
          <img src="/images/hero-playroom.png" alt="Niños jugando con juguetes de madera en un ambiente luminoso" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="eyebrow light"><span /> Hecho en General Pico, La Pampa</div>
            <h1>Juguetes hechos a mano para <em>imaginar sin límites</em></h1>
            <p>Materiales nobles, pinturas no tóxicas y diseño consciente. Creamos en La Pampa juguetes que acompañan la infancia, con envíos locales y a todo el país.</p>
            <div className="hero-buttons">
              <a className="button primary" href="#catalogo">Explorar catálogo <Icon name="arrow" /></a>
              <a className="button ghost" href="#historia">Conocer nuestro taller</a>
            </div>
          </div>
          <div className="hero-note">
            <Icon name="leaf" />
            <span><b>100% natural</b>Hechos para durar</span>
          </div>
        </section>

        <section className="age-section section" id="edades">
          <div className="section-heading split-heading">
            <div>
              <div className="eyebrow"><span /> Cada etapa es un mundo</div>
              <h2>Encontrá su próximo <em>descubrimiento</em></h2>
            </div>
            <p>Juguetes pensados para acompañar cada momento del desarrollo, respetando los ritmos y la curiosidad de cada infancia.</p>
          </div>
          <div className="age-grid">
            {ages.map((age) => (
              <button className="age-card" key={age.range} onClick={() => { setAgeFilter(age.range.replace("—", " a ").replace("0 a 12", "0 a 12")); document.querySelector("#catalogo")?.scrollIntoView({ behavior: "smooth" }); }}>
                <img className="age-photo" src="/images/age-stages.png" style={{ objectPosition: age.position }} alt={`${age.title}: niños jugando con juguetes de madera`} />
                <div className="age-shade" />
                <div>
                  <small>{age.range}</small>
                  <h3>{age.title}</h3>
                </div>
                <span className="circle-arrow"><Icon name="arrow" /></span>
              </button>
            ))}
          </div>
        </section>

        <section className="catalog section" id="catalogo">
          <div className="section-heading catalog-title">
            <div>
              <div className="eyebrow"><span /> Nuestros favoritos</div>
              <h2>Juguetes con <em>historia</em></h2>
            </div>
            <a href="#catalogo">Ver todo el catálogo <Icon name="arrow" /></a>
          </div>
          <div className="filters">
            <div className="filter-scroll">
              {categories.map((item) => (
                <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>
              ))}
            </div>
            <label>
              <select value={ageFilter} onChange={(event) => setAgeFilter(event.target.value)}>
                <option>Todas las edades</option>
                <option>0 a 12 meses</option>
                <option>1 a 3 años</option>
                <option>3 a 6 años</option>
                <option>+6 años</option>
              </select>
              <Icon name="chevron" size={16} />
            </label>
          </div>

          {filtered.length > 0 ? (
            <div className="product-grid">
              {filtered.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image" style={{ background: product.color }}>
                    <img src={product.image} alt={product.name} loading="lazy" />
                    <span className="product-tag">{product.tag}</span>
                    <button
                      className={`favorite ${favorite.includes(product.id) ? "active" : ""}`}
                      onClick={() => setFavorite((items) => items.includes(product.id) ? items.filter((id) => id !== product.id) : [...items, product.id])}
                      aria-label="Guardar en favoritos"
                    >
                      <Icon name="heart" />
                    </button>
                    <button className="quick-add" onClick={() => addToCart(product)}>Agregar al carrito <Icon name="plus" size={18} /></button>
                  </div>
                  <button className="product-info" onClick={() => { setSelected(product); setQuantity(1); }}>
                    <span>{product.category} · {product.age}</span>
                    <h3>{product.name}</h3>
                    <b>{formatPrice(product.price)}</b>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Icon name="search" size={32} />
              <h3>No encontramos juguetes con esos filtros</h3>
              <button onClick={() => { setCategory("Todos"); setAgeFilter("Todas las edades"); setQuery(""); }}>Limpiar filtros</button>
            </div>
          )}
        </section>

        <section className="story section" id="historia">
          <div className="story-image">
            <img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1400&q=85" alt="Manos de artesano trabajando una pieza de madera" loading="lazy" />
            <div className="story-stamp"><Icon name="sparkle" /><span>Hecho lento<br />Hecho con amor</span></div>
          </div>
          <div className="story-content">
            <div className="eyebrow"><span /> De General Pico a sus manos</div>
            <h2>Pequeñas piezas,<br /><em>grandes historias</em></h2>
            <p>En nuestro taller de General Pico, cada juguete comienza con una pieza de madera seleccionada con respeto. La cortamos, lijamos y pintamos a mano, cuidando cada detalle y celebrando sus marcas naturales.</p>
            <p>Diseñamos objetos simples que invitan a crear infinitos mundos, que pasan de mano en mano y se vuelven parte de la historia familiar.</p>
            <a className="text-link" href="#contacto">Conocé cómo trabajamos <Icon name="arrow" /></a>
            <div className="story-stats">
              <div><strong>8</strong><span>Años creando</span></div>
              <div><strong>12k</strong><span>Familias felices</span></div>
              <div><strong>100%</strong><span>Hecho a mano</span></div>
            </div>
          </div>
        </section>

        <section className="values">
          <div><Icon name="leaf" /><span><b>Maderas responsables</b>Con certificación de origen</span></div>
          <div><Icon name="shield" /><span><b>Juego seguro</b>Pinturas al agua no tóxicas</span></div>
          <div><Icon name="sparkle" /><span><b>Hecho a mano</b>Cada pieza es única</span></div>
          <div><Icon name="truck" /><span><b>Envíos locales y nacionales</b>Desde General Pico a todo el país</span></div>
        </section>

        <section className="newsletter section" id="contacto">
          <div>
            <div className="eyebrow light"><span /> Un rincón para inspirarnos</div>
            <h2>Crezcamos <em>jugando</em></h2>
            <p>Ideas de juego, novedades del taller y un 10% de regalo en tu primera compra.</p>
          </div>
          <form onSubmit={(event) => event.preventDefault()}>
            <input type="email" placeholder="Tu correo electrónico" aria-label="Tu correo electrónico" required />
            <button type="submit">Quiero sumarme <Icon name="arrow" /></button>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <div className="brand"><span className="brand-mark"><span /></span><span>Nido <em>&</em> Roble</span></div>
            <p>Juguetes nobles para infancias libres. Diseñados y hechos a mano en General Pico, La Pampa, Argentina.</p>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="instagram" /></a>
          </div>
          <div><h4>Explorá</h4><a href="#catalogo">Todos los juguetes</a><a href="#edades">Por edades</a><a href="#catalogo">Novedades</a><a href="#catalogo">Tarjetas de regalo</a></div>
          <div><h4>Te ayudamos</h4><a href="#">Preguntas frecuentes</a><a href="#">Envíos y cambios</a><a href="#">Cuidado de juguetes</a><a href="#contacto">Contacto</a></div>
          <div><h4>Nosotros</h4><a href="#historia">Nuestra historia</a><a href="#historia">El taller</a><a href="#">Materiales</a><a href="#">Mayoristas</a></div>
        </div>
        <div className="footer-bottom"><span>© 2025 Nido & Roble</span><span>Hecho con cuidado en General Pico, La Pampa, Argentina</span><div><a href="#">Privacidad</a><a href="#">Términos</a></div></div>
      </footer>

      {selected && (
        <div className="modal-backdrop" onMouseDown={() => setSelected(null)}>
          <div className="product-modal" role="dialog" aria-modal="true" aria-label={`Detalle de ${selected.name}`} onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Cerrar detalle"><Icon name="close" /></button>
            <div className="modal-gallery">
              <img src={selected.image} alt={selected.name} />
              <div className="gallery-dots"><span className="active" /><span /><span /></div>
            </div>
            <div className="modal-content">
              <span className="modal-kicker">{selected.category} · {selected.age}</span>
              <h2>{selected.name}</h2>
              <div className="modal-price">{formatPrice(selected.price)}</div>
              <p>Una pieza noble y versátil, lijada a mano para un tacto suave. Diseñada para despertar la curiosidad, la imaginación y el juego libre.</p>
              <div className="details-list">
                <div><span>Material</span><b>Madera maciza certificada</b></div>
                <div><span>Dimensiones</span><b>24 × 16 × 8 cm</b></div>
                <div><span>Terminación</span><b>Aceite natural y pintura al agua</b></div>
              </div>
              <div className="stock"><Icon name="check" size={17} /> En stock · Listo para enviar</div>
              <div className="modal-actions">
                <div className="quantity">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Restar cantidad"><Icon name="minus" size={17} /></button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} aria-label="Sumar cantidad"><Icon name="plus" size={17} /></button>
                </div>
                <button className="add-modal" onClick={() => { addToCart(selected, quantity); setSelected(null); }}>Agregar al carrito · {formatPrice(selected.price * quantity)}</button>
              </div>
              <small className="shipping-note"><Icon name="truck" size={18} /> Envíos en General Pico y a todo el país</small>
            </div>
          </div>
        </div>
      )}

      {accountOpen && (
        <div className="modal-backdrop" onMouseDown={() => setAccountOpen(false)}>
          <section className="account-modal" role="dialog" aria-modal="true" aria-label="Mi cuenta" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setAccountOpen(false)} aria-label="Cerrar cuenta"><Icon name="close" /></button>
            <div className="account-icon"><Icon name="user" size={28} /></div>
            {user ? (
              <div className="account-welcome">
                <span>Tu cuenta</span>
                <h2>Hola, {user.name}</h2>
                <p>{user.email}</p>
                <p className="account-message">Desde acá vas a poder consultar tus pedidos cuando conectes la tienda con la base de datos.</p>
                <button onClick={async () => { await signOut(); setUser(null); setAccountOpen(false); }}>Cerrar sesión</button>
              </div>
            ) : (
              <>
                <div className="auth-tabs">
                  <button className={authMode === "login" ? "active" : ""} onClick={() => setAuthMode("login")}>Iniciar sesión</button>
                  <button className={authMode === "register" ? "active" : ""} onClick={() => setAuthMode("register")}>Registrarse</button>
                </div>
                <div className="account-heading">
                  <h2>{authMode === "login" ? "Qué lindo verte de nuevo" : "Creá tu cuenta"}</h2>
                  <p>{authMode === "login" ? "Ingresá para ver tus datos y pedidos." : "Guardá tus datos para comprar más rápido."}</p>
                </div>
                <form className="auth-form" onSubmit={handleAuth}>
                  {authMode === "register" && (
                    <label>Nombre completo<input name="name" type="text" placeholder="Tu nombre" required /></label>
                  )}
                  <label>Correo electrónico<input name="email" type="email" placeholder="nombre@correo.com" required /></label>
                  {authMode === "register" && (
                    <label>Teléfono<input name="phone" type="tel" placeholder="Ej. 2302 123456" required /></label>
                  )}
                  <label>Contraseña<input name="password" type="password" placeholder="Mínimo 6 caracteres" minLength={6} required /></label>
                  <button type="submit" disabled={authBusy}>{authBusy ? "Ingresando..." : authMode === "login" ? "Iniciar sesión" : "Crear cuenta"}</button>
                </form>
                <small>Al continuar aceptás nuestros términos y política de privacidad.</small>
              </>
            )}
          </section>
        </div>
      )}

      <div className={`side-backdrop ${cartOpen ? "open" : ""}`} onClick={() => setCartOpen(false)} />
      <aside className={`cart-drawer ${cartOpen ? "open" : ""}`} aria-hidden={!cartOpen}>
        <div className="cart-header">
          <div>
            <span>Tu selección</span>
            <h2>Carrito <small>({cartCount})</small></h2>
          </div>
          <button onClick={() => setCartOpen(false)} aria-label="Cerrar carrito"><Icon name="close" /></button>
        </div>
        {cart.length === 0 ? (
          <div className="cart-empty">
            <div><Icon name="bag" size={35} /></div>
            <h3>Tu carrito está esperando</h3>
            <p>Descubrí juguetes hechos con tiempo y cariño desde nuestro taller pampeano.</p>
            <a href="#catalogo" onClick={() => setCartOpen(false)}>Explorar catálogo <Icon name="arrow" /></a>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <article className="cart-item" key={item.product.id}>
                  <img src={item.product.image} alt={item.product.name} />
                  <div>
                    <span>{item.product.category}</span>
                    <h3>{item.product.name}</h3>
                    <b>{formatPrice(item.product.price)}</b>
                    <div className="cart-quantity">
                      <button onClick={() => updateCart(item.product.id, -1)} aria-label="Restar"><Icon name="minus" size={14} /></button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateCart(item.product.id, 1)} aria-label="Sumar"><Icon name="plus" size={14} /></button>
                    </div>
                  </div>
                  <button className="remove-item" onClick={() => setCart((items) => items.filter((cartItem) => cartItem.product.id !== item.product.id))} aria-label="Quitar producto"><Icon name="close" size={16} /></button>
                </article>
              ))}
            </div>
            <div className="cart-checkout">
              <div className="cart-total"><span>Total</span><strong>{formatPrice(cartTotal)}</strong></div>
              <p>Envío a coordinar desde General Pico.</p>
              {checkoutOpen ? (
                <form onSubmit={finishOrder}>
                  <label>Nombre y apellido<input value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} placeholder="¿Quién recibe?" required /></label>
                  <label>Dirección o localidad de entrega<input value={customer.delivery} onChange={(event) => setCustomer({ ...customer, delivery: event.target.value })} placeholder="Ej. Calle 10 123, General Pico" required /></label>
                  <button type="submit">Comprar por WhatsApp <Icon name="arrow" /></button>
                </form>
              ) : (
                <button className="checkout-button" onClick={() => setCheckoutOpen(true)}>Continuar compra <Icon name="arrow" /></button>
              )}
              <small><Icon name="shield" size={15} /> Te confirmamos stock, envío y forma de pago por WhatsApp.</small>
            </div>
          </>
        )}
      </aside>

      <div className={`cart-toast ${cartNotice ? "show" : ""}`}>
        <span><Icon name="check" size={17} /></span>
        Producto agregado al carrito
      </div>
    </div>
  );
}
