// ===================== Omar Juarez ========================//
// ===================== Programación ========================//

// Este archivo contiene el codigo de Javascrpit del
// proyecto Nothwood, que es un desarrollo web para
// una venta de libros de muchas variedades

// Primero vamos a darle movimiento al carousel

const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%) `;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

//CLASIFICADOR DE PRODUCTOS//
const ProductosNorthwood = [
    {
      id: 1,
      nombre: "FRUIT FLY",
      categoria: "Best sellers",
      image:"img/img1.webp",
      etiqueta: "Más vendidos 2026",
      descripcion: "Una escritora en busca de un nuevo éxito se obsesiona con la historia de un joven gay, en una novela mordaz sobre identidad, trauma y apropiación.",
      precio: 145
    },
    {
      id: 2,
      nombre: "The Hunger Games: Sunrise on the Reaping",
      categoria: "Best sellers",
      image:"img/img2.jpg.webp",
      etiqueta: "Más vendidos 2026",
      descripcion: "Antes de convertirse en mentor, Haymitch debe sobrevivir los mortales 50.º Juegos del Hambre y encontrar una forma de desafiar al Capitolio.",
      precio: 185
    },
    {
      id: 3,
      nombre: "Threshing Day",
      categoria: "Best sellers",
      image:"img/img3.jpg",
      etiqueta: "Más vendidos 2026",
      descripcion: "Trece relatos del universo Empíreo reviven el día en que distintos cadetes enfrentaron la prueba de vincularse con un dragón.",
      precio: 115
    },
    {
      id: 4,
      nombre: "Whale Harbor",
      categoria: "Best sellers",
      image:"img/img4.jpg.webp",
      etiqueta: "Más vendidos 2026",
      descripcion: "A través de Irlanda y Estados Unidos, una familia de hermanos enfrenta la distancia, las promesas rotas y la posibilidad del perdón.",
      precio: 130
    },
    {
      id: 5,
      nombre: "YESTERYEAR",
      categoria: "Best sellers",
      image:"img/img5.jpg.webp",
      etiqueta: "Más vendidos 2026",
      descripcion: "Una influencer tradicionalista despierta en 1855 y debe descubrir si su nueva vida es una pesadilla, un engaño o algo más inquietante.",
      precio: 65
    },
    {
      id: 6,
      nombre: "A Court of Splintered Harmony",
      categoria: "Best sellers",
      image:"img/img6.jpg.webp",
      etiqueta: "Más vendidos 2026",
      descripcion: "Una nueva amenaza se agita en Prythian mientras las cortes feéricas intentan reconstruirse y proteger las tierras humanas.",
      precio: 75
    },

    {
      id: 7,
      nombre: "TENDER IS FLESH",
      categoria: "Ficción",
      image:"img/img7.jpg.webp",
      etiqueta: "Ficción 2026",
      descripcion: "En un mundo donde la carne humana se convierte en alimento legal, un hombre trabaja en la industria y empieza a cuestionar sus límites.",
      precio: 145
    },
    {
      id: 8,
      nombre: "CIRCE",
      categoria: "Ficción",
      image:"img/img8.jpg.avif",
      etiqueta: "Ficción 2026",
      descripcion: "La hechicera Circe encuentra su propio poder y destino al cruzarse con dioses, héroes y mortales de la mitología griega.",
      precio: 185
    },
    {
      id: 9,
      nombre: "The Song of Achilles",
      categoria: "Ficción",
      image:"img/img9.jpg.webp",
      etiqueta: "Ficción 2026",
      descripcion: "Patroclo cuenta su vínculo con Aquiles, desde su amistad en la juventud hasta la guerra de Troya y el destino que los aguarda.",
      precio: 115
    },
    {
      id: 10,
      nombre: "Sunburn",
      categoria: "Ficción",
      image:"img/img10.jpg.webp",
      etiqueta: "Ficción 2026",
      descripcion: "En un pequeño pueblo irlandés, una joven descubre su identidad y su primer amor mientras lidia con la religión y las expectativas sociales.",
      precio: 130
    },
    {
      id: 11,
      nombre: "The Seven Husbands of Evelyn Hugo",
      categoria: "Ficción",
      image:"img/img11.jpg.webp",
      etiqueta: "Ficción 2026",
      descripcion: "La estrella Evelyn Hugo revela a una periodista los secretos detrás de sus siete matrimonios y su deslumbrante carrera en Hollywood.",
      precio: 65
    },
    {
      id: 12,
      nombre: "A Little Life",
      categoria: "Ficción",
      image:"img/img12.jpg.webp",
      etiqueta: "Ficción 2026",
      descripcion: "Cuatro amigos construyen sus vidas en Nueva York; con los años, su amistad se pone a prueba por el doloroso pasado de Jude.",
      precio: 75
    },

    {
      id: 13,
      nombre: "The Cruel Prince",
      categoria: "Teen/YA",
      image:"img/img13.jpg.webp",
      etiqueta: "Lectura Teen/YA",
      descripcion: "Criada en la peligrosa corte de las hadas, la mortal Jude aprende a sobrevivir entre intrigas, rivalidades y ambiciones reales.",
      precio: 145
    },
    {
      id: 14,
      nombre: "Aristotle and Dante Discover the Secrets of the Universe",
      categoria: "Teen/YA",
      image:"img/img14.jpg.avif",
      etiqueta: "Lectura Teen/YA",
      descripcion: "En El Paso, dos adolescentes mexicano-estadounidenses forjan una amistad que los lleva a explorar quiénes son y qué sienten.",
      precio: 185
    },
    {
      id: 15,
      nombre: "Children of Blood and Bone",
      categoria: "Teen/YA",
      image:"img/img15.jpg.avif",
      etiqueta: "Lectura Teen/YA",
      descripcion: "En el reino de Orïsha, Zélie emprende una peligrosa misión para devolver la magia a su pueblo y enfrentarse al poder del rey.",
      precio: 115
    },
    {
      id: 16,
      nombre: "SCYTHE",
      categoria: "Teen/YA",
      image:"img/img16.jpg.avif",
      etiqueta: "Lectura Teen/YA",
      descripcion: "En un futuro donde la humanidad venció a la muerte, Citra y Rowan son elegidos para aprender el oficio de los segadores.",
      precio: 130
    },
    {
      id: 17,
      nombre: "The perks of being a wallflower",
      categoria: "Teen/YA",
      image:"img/img17.jpg.webp",
      etiqueta: "Lectura Teen/YA",
      descripcion: "Charlie, un adolescente reservado, atraviesa la escuela, la amistad y el primer amor mientras intenta encontrar su lugar.",
      precio: 65
    },
    {
      id: 18,
      nombre: "Last Night at the Telegraph Club",
      categoria: "Teen/YA",
      image:"img/img18.jpg.webp",
      etiqueta: "Lectura Teen/YA",
      descripcion: "En el San Francisco de 1954, Lily descubre el amor y su identidad mientras busca su lugar entre la familia y una sociedad hostil.",
      precio: 75
    },
  ];

  // FILTRO PARA LOS PRODUCTOS //

  const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


function cargarCarritoGuardado() {
  try {
    const carritoGuardado = localStorage.getItem("northwood-carrito");
    if (!carritoGuardado) return;
    const items = JSON.parse(carritoGuardado);
    if (Array.isArray(items)) {
      carrito = items;
    }
  } catch (error) {
    console.error("No se pudo cargar el carrito guardado.", error);
  }
}


function guardarCarrito() {
  try {
    localStorage.setItem("northwood-carrito", JSON.stringify(carrito));
  } catch (error) {
    console.error("No se pudo guardar el carrito.", error);
  }
}


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? ProductosNorthwood
      : ProductosNorthwood.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/remolacha_hamburger.jpg";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = ProductosNorthwood.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/remolacha_hamburger.jpg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  guardarCarrito();
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  if (cartCount) cartCount.textContent = totalUnidades;
  if (cartTotal) cartTotal.textContent = `$${totalPrecio} MXN`;

  if (!cartItemsContainer) return;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    const totalPrecio = carrito.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0
    );
    const compra = {
      fecha: new Date().toISOString(),
      productos: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        precio: item.precio,
        cantidad: item.cantidad,
        subtotal: item.precio * item.cantidad
      })),
      total: totalPrecio
    };

    try {
      const historialGuardado = JSON.parse(localStorage.getItem("northwood-compras") || "[]");
      const historial = Array.isArray(historialGuardado) ? historialGuardado : [];
      historial.push(compra);
      localStorage.setItem("northwood-compras", JSON.stringify(historial));
    } catch (error) {
      console.error("No se pudo registrar la compra.", error);
    }

    alert(`¡Gracias por tu pedido en Northwood! Total pagado: $${totalPrecio} MXN`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
cargarCarritoGuardado();
renderizarProductos(categoriaActual);
actualizarCarritoUI();