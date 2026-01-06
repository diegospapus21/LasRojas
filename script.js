// Datos de productos
const products = [
    {
        id: 1,
        name: "Vestido Rojo Elegante",
        price: 89.99,
        category: "vestidos",
        description: "Vestido de fiesta en color rojo vino, perfecto para ocasiones especiales.",
        image: "fas fa-tshirt"
    },
    {
        id: 2,
        name: "Blusa de Seda Negra",
        price: 49.99,
        category: "blusas",
        description: "Blusa elegante de seda en color negro, ideal para el trabajo o eventos.",
        image: "fas fa-tshirt"
    },
    {
        id: 3,
        name: "Pantalón de Cuero",
        price: 79.99,
        category: "pantalones",
        description: "Pantalón de cuero sintético en color negro, con corte moderno.",
        image: "fas fa-tshirt"
    },
    {
        id: 4,
        name: "Chaqueta Roja de Piel",
        price: 129.99,
        category: "chaquetas",
        description: "Chaqueta de piel sintética en color rojo vino, abrigo perfecto para el invierno.",
        image: "fas fa-tshirt"
    },
    {
        id: 5,
        name: "Vestido Negro de Noche",
        price: 99.99,
        category: "vestidos",
        description: "Vestido largo de noche en color negro, con detalles elegantes.",
        image: "fas fa-tshirt"
    },
    {
        id: 6,
        name: "Blusa Roja de Encaje",
        price: 59.99,
        category: "blusas",
        description: "Blusa de encaje en color rojo vino, perfecta para una cita especial.",
        image: "fas fa-tshirt"
    },
    {
        id: 7,
        name: "Pantalón Rojo de Vestir",
        price: 69.99,
        category: "pantalones",
        description: "Pantalón de vestir en color rojo vino, corte recto y elegante.",
        image: "fas fa-tshirt"
    },
    {
        id: 8,
        name: "Bufanda de Lana Negra",
        price: 29.99,
        category: "accesorios",
        description: "Bufanda de lana en color negro, suave y abrigadora.",
        image: "fas fa-scarf"
    },
    {
        id: 9,
        name: "Vestido Corto Rojo",
        price: 75.99,
        category: "vestidos",
        description: "Vestido corto en color rojo vino, perfecto para salir por la noche.",
        image: "fas fa-tshirt"
    },
    {
        id: 10,
        name: "Chaqueta Negra de Cuero",
        price: 119.99,
        category: "chaquetas",
        description: "Chaqueta de cuero sintético en color negro, estilo motero.",
        image: "fas fa-tshirt"
    },
    {
        id: 11,
        name: "Blusa Negra de Seda",
        price: 54.99,
        category: "blusas",
        description: "Blusa de seda en color negro, con botones perlados.",
        image: "fas fa-tshirt"
    },
    {
        id: 12,
        name: "Bolso Rojo de Mano",
        price: 89.99,
        category: "accesorios",
        description: "Bolso de mano en color rojo vino, con cadena dorada.",
        image: "fas fa-shopping-bag"
    }
];

// Elementos del DOM
let authModal, loginBtn, registerBtn, closeModal, loginForm, registerForm;
let modalTabs, tabBtns, authForms;
let productsGrid, productsContainer;
let categoryFilter, priceFilter;
let reservationProduct, selectedProductSummary;
let reservationForm, contactForm;

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Elementos de autenticación
    authModal = document.getElementById('authModal');
    loginBtn = document.getElementById('loginBtn');
    registerBtn = document.getElementById('registerBtn');
    closeModal = document.querySelector('.close-modal');
    
    // Formularios de autenticación
    if (document.getElementById('loginForm')) {
        loginForm = document.getElementById('loginForm');
        registerForm = document.getElementById('registerForm');
        modalTabs = document.querySelector('.modal-tabs');
        tabBtns = document.querySelectorAll('.tab-btn');
        authForms = document.querySelectorAll('.auth-form');
        
        // Configurar tabs del modal
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tab = this.getAttribute('data-tab');
                
                // Actualizar botones activos
                tabBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Mostrar formulario correspondiente
                authForms.forEach(form => {
                    form.classList.remove('active');
                    if (form.id === `${tab}Form`) {
                        form.classList.add('active');
                    }
                });
            });
        });
        
        // Manejar envío de formulario de login
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Aquí normalmente enviaríamos los datos al servidor
            // Por ahora simulamos un login exitoso
            alert(`Inicio de sesión exitoso para: ${email}`);
            closeAuthModal();
            
            // Cambiar botones de autenticación
            if (loginBtn && registerBtn) {
                loginBtn.textContent = `Hola, ${email.split('@')[0]}`;
                loginBtn.classList.remove('btn-secondary');
                loginBtn.classList.add('btn-primary');
                registerBtn.style.display = 'none';
            }
        });
        
        // Manejar envío de formulario de registro
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            // Validar contraseñas
            if (password !== confirmPassword) {
                alert('Las contraseñas no coinciden');
                return;
            }
            
            // Aquí normalmente enviaríamos los datos al servidor
            // Por ahora simulamos un registro exitoso
            alert(`Registro exitoso para: ${name} (${email})`);
            closeAuthModal();
            
            // Cambiar botones de autenticación
            if (loginBtn && registerBtn) {
                loginBtn.textContent = `Hola, ${name}`;
                loginBtn.classList.remove('btn-secondary');
                loginBtn.classList.add('btn-primary');
                registerBtn.style.display = 'none';
            }
        });
    }
    
    // Botones para abrir modal de autenticación
    if (loginBtn) {
        loginBtn.addEventListener('click', openAuthModal);
    }
    
    if (registerBtn) {
        registerBtn.addEventListener('click', openAuthModal);
    }
    
    // Cerrar modal
    if (closeModal) {
        closeModal.addEventListener('click', closeAuthModal);
    }
    
    // Cerrar modal al hacer clic fuera de él
    window.addEventListener('click', function(e) {
        if (e.target === authModal) {
            closeAuthModal();
        }
    });
    
    // Cargar productos en la página principal
    if (document.querySelector('.products-grid')) {
        productsGrid = document.querySelector('.products-grid');
        loadFeaturedProducts();
    }
    
    // Cargar productos en la página de productos
    if (document.getElementById('productsContainer')) {
        productsContainer = document.getElementById('productsContainer');
        categoryFilter = document.getElementById('categoryFilter');
        priceFilter = document.getElementById('priceFilter');
        
        loadAllProducts();
        
        // Aplicar filtros
        if (categoryFilter) {
            categoryFilter.addEventListener('change', filterProducts);
        }
        
        if (priceFilter) {
            priceFilter.addEventListener('change', filterProducts);
        }
    }
    
    // Configurar página de reserva
    if (document.getElementById('reservationProduct')) {
        reservationProduct = document.getElementById('reservationProduct');
        selectedProductSummary = document.getElementById('selectedProductSummary');
        
        // Llenar select de productos
        populateReservationProducts();
        
        // Actualizar resumen cuando se selecciona un producto
        reservationProduct.addEventListener('change', updateReservationSummary);
        
        // Manejar formulario de reserva
        reservationForm = document.getElementById('reservationForm');
        if (reservationForm) {
            reservationForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const productId = reservationProduct.value;
                const name = document.getElementById('reservationName').value;
                const email = document.getElementById('reservationEmail').value;
                const phone = document.getElementById('reservationPhone').value;
                const date = document.getElementById('reservationDate').value;
                const size = document.getElementById('reservationSize').value;
                const notes = document.getElementById('reservationNotes').value;
                
                const product = products.find(p => p.id === parseInt(productId));
                
                // Aquí normalmente enviaríamos los datos al servidor
                alert(`Reserva exitosa!\n\nProducto: ${product.name}\nNombre: ${name}\nFecha de recogida: ${date}\n\nTe hemos enviado un correo de confirmación a: ${email}`);
                
                // Resetear formulario
                reservationForm.reset();
                updateReservationSummary();
            });
        }
    }
    
    // Configurar formulario de contacto
    if (document.getElementById('contactForm')) {
        contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const subject = document.getElementById('contactSubject').value;
            const message = document.getElementById('contactMessage').value;
            
            // Aquí normalmente enviaríamos los datos al servidor
            alert(`Mensaje enviado exitosamente!\n\nGracias ${name}, hemos recibido tu mensaje y nos pondremos en contacto contigo pronto.`);
            
            // Resetear formulario
            contactForm.reset();
        });
    }
    
    // Configurar menú móvil
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Establecer fecha mínima para reservas (hoy + 1 día)
    const reservationDate = document.getElementById('reservationDate');
    if (reservationDate) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const minDate = tomorrow.toISOString().split('T')[0];
        reservationDate.min = minDate;
        
        // Establecer valor por defecto (mañana)
        reservationDate.value = minDate;
    }
});

// Funciones
function openAuthModal() {
    if (authModal) {
        authModal.style.display = 'flex';
    }
}

function closeAuthModal() {
    if (authModal) {
        authModal.style.display = 'none';
    }
}

function loadFeaturedProducts() {
    if (!productsGrid) return;
    
    // Mostrar solo 4 productos destacados
    const featuredProducts = products.slice(0, 4);
    
    productsGrid.innerHTML = '';
    
    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function loadAllProducts() {
    if (!productsContainer) return;
    
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product, true);
        productsContainer.appendChild(productCard);
    });
}

function createProductCard(product, showReserveBtn = false) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);
    card.setAttribute('data-price', product.price);
    
    card.innerHTML = `
        <div class="product-image">
            <i class="${product.image}"></i>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <p class="product-description">${product.description}</p>
            ${showReserveBtn ? `<a href="reserva.html?product=${product.id}" class="btn btn-primary" style="width: 100%; margin-top: 10px;">Reservar</a>` : ''}
        </div>
    `;
    
    return card;
}

function filterProducts() {
    if (!productsContainer) return;
    
    const selectedCategory = categoryFilter.value;
    const selectedPrice = priceFilter.value;
    
    const filteredProducts = products.filter(product => {
        // Filtrar por categoría
        if (selectedCategory !== 'all' && product.category !== selectedCategory) {
            return false;
        }
        
        return true;
    });
    
    // Ordenar por precio si es necesario
    if (selectedPrice === 'low-high') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (selectedPrice === 'high-low') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    
    // Mostrar productos filtrados
    productsContainer.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product, true);
        productsContainer.appendChild(productCard);
    });
}

function populateReservationProducts() {
    if (!reservationProduct) return;
    
    products.forEach(product => {
        const option = document.createElement('option');
        option.value = product.id;
        option.textContent = `${product.name} - $${product.price.toFixed(2)}`;
        reservationProduct.appendChild(option);
    });
}

function updateReservationSummary() {
    if (!selectedProductSummary || !reservationProduct) return;
    
    const productId = reservationProduct.value;
    
    if (!productId) {
        selectedProductSummary.innerHTML = `<p>Selecciona un producto para ver detalles</p>`;
        return;
    }
    
    const product = products.find(p => p.id === parseInt(productId));
    
    if (product) {
        selectedProductSummary.innerHTML = `
            <h4>${product.name}</h4>
            <p><strong>Precio:</strong> $${product.price.toFixed(2)}</p>
            <p><strong>Categoría:</strong> ${getCategoryName(product.category)}</p>
            <p>${product.description}</p>
        `;
    }
}

function getCategoryName(category) {
    const categoryNames = {
        'vestidos': 'Vestidos',
        'blusas': 'Blusas',
        'pantalones': 'Pantalones',
        'chaquetas': 'Chaquetas',
        'accesorios': 'Accesorios'
    };
    
    return categoryNames[category] || category;
}

function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    const authButtons = document.querySelector('.auth-buttons');
    
    if (nav.style.display === 'flex') {
        nav.style.display = 'none';
        if (authButtons) authButtons.style.display = 'none';
    } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '100%';
        nav.style.left = '0';
        nav.style.width = '100%';
        nav.style.backgroundColor = 'var(--black)';
        nav.style.padding = '20px';
        
        const navUl = nav.querySelector('ul');
        navUl.style.flexDirection = 'column';
        navUl.style.gap = '15px';
        
        if (authButtons) {
            authButtons.style.display = 'flex';
            authButtons.style.flexDirection = 'column';
            authButtons.style.gap = '10px';
            authButtons.style.marginTop = '20px';
        }
    }
}