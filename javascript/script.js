document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // DECLARACIÓN DE ELEMENTOS
    // ----------------------------------------------------
    const splashSuperior = document.getElementById('splash-superior');
    const splashInferior = document.getElementById('splash-inferior');
    const splashLogo = document.getElementById('splash-logo');
    const contenidoPrincipal = document.getElementById('contenido-principal');
    
    // Elementos del Modal de DETALLE
    const modalDetalle = document.getElementById('modal-detalle');
    const botonesAbrirDetalle = document.querySelectorAll('.abrir-modal-detalle');
    const detalleNombre = document.getElementById('detalle-nombre');
    const detallePrecio = document.getElementById('detalle-precio');
    const detalleImagenPrincipal = document.getElementById('detalle-imagen-principal');
    // APUNTAMOS AL ID QUE AÑADIMOS EN EL HTML
    const vistasSecundariasContenedor = document.getElementById('detalle-vistas-secundarias');

    // Elementos del Modal de Compra y Éxito
    const modalCompra = document.getElementById('modal-compra');
    const modalExito = document.getElementById('modal-exito');
    const formularioPago = document.getElementById('formulario-pago');
    const botonesAbrirCompra = document.querySelectorAll('.abrir-modal-compra'); 
    const botonesCerrar = document.querySelectorAll('.boton-cerrar');
    const botonCerrarExito = document.querySelector('.boton-cerrar-exito');
    const direccionReciboSpan = document.getElementById('direccion-recibo');
    const telefonoReciboSpan = document.getElementById('telefono-recibo');

    // Elementos del Menú Móvil
    const menuHamburguesa = document.getElementById('menu-hamburguesa');
    const enlacesNav = document.getElementById('enlaces-nav');

    // Elementos de Filtros del Catálogo
    const filtroTalla = document.getElementById('filtro-talla');
    const filtroPrecio = document.getElementById('filtro-precio');
    const productos = document.querySelectorAll('.item-producto');

    // Botones de navegación ancla
    const botonesAncla = document.querySelectorAll('.boton-ancla');
    
    // Función principal para iniciar todas las funcionalidades después de la carga
    function inicializarFuncionalidades() {
        iniciarContadorSuscripcion();
        configurarEscuchadoresModal();
        configurarModalDetalle(); // <-- Lógica de la galería actualizada
        iniciarCarruselEstilos(); 
        iniciarCuentaRegresivaReal(); 
        configurarMenuMovil();
        configurarFiltrosCatalogo();
        configurarNavegacionAncla(); 
    }


    // ----------------------------------------------------
    // 1. CÓDIGO DEL EFECTO DE CARGA (SPLASH SCREEN)
    // ----------------------------------------------------
    setTimeout(() => {
        if (splashLogo) {
            splashLogo.style.opacity = '0';
        }
        if (splashSuperior) {
            splashSuperior.classList.add('splash-superior-abierto');
        }
        if (splashInferior) {
            splashInferior.classList.add('splash-inferior-abierto');
        }
        
        setTimeout(() => {
            if (splashSuperior) splashSuperior.remove();
            if (splashInferior) splashInferior.remove();
            
            if (contenidoPrincipal) {
                contenidoPrincipal.classList.remove('oculto');
                contenidoPrincipal.style.opacity = '1';
            }
            
            inicializarFuncionalidades(); 
            
        }, 1500); 
    }, 500);


    // ----------------------------------------------------
    // 2. LÓGICA DE MODALES DE COMPRA Y ÉXITO (ACTUALIZADA PARA TELÉFONO)
    // ----------------------------------------------------
    function configurarEscuchadoresModal() {
        // Abrir el modal de compra (desde el modal de detalle)
        botonesAbrirCompra.forEach(button => {
            button.addEventListener('click', () => {
                if (modalCompra) modalCompra.style.display = 'block';
                // Si el modal de detalle está abierto, ciérralo
                if (modalDetalle) modalDetalle.style.display = 'none';
            });
        });

        // Cerrar modales (compra y detalle)
        botonesCerrar.forEach(button => {
            button.addEventListener('click', () => {
                // Cierra el modal más cercano (funciona para detalle y compra)
                button.closest('.modal').style.display = 'none';
            });
        });
        
        // Cerrar el modal de éxito
        if (botonCerrarExito) {
            botonCerrarExito.addEventListener('click', () => {
                if (modalExito) modalExito.style.display = 'none';
            });
        }

        // Cerrar modales al hacer clic fuera de ellos
        window.addEventListener('click', (event) => {
            if (event.target == modalCompra) modalCompra.style.display = 'none';
            if (event.target == modalExito) modalExito.style.display = 'none';
            if (event.target == modalDetalle) modalDetalle.style.display = 'none';
        });

        // Simulación del envío del formulario de pago
        if (formularioPago) {
            formularioPago.addEventListener('submit', (event) => {
                event.preventDefault(); 
                
                // CAPTURA DE DATOS
                const direccion = document.getElementById('direccion').value;
                const telefono = document.getElementById('telefono').value; // CAPTURA EL TELÉFONO
                
                if (modalCompra) modalCompra.style.display = 'none';
                
                // Muestra la dirección y el teléfono en el modal de recibo
                if (direccionReciboSpan) direccionReciboSpan.textContent = direccion;
                if (telefonoReciboSpan) telefonoReciboSpan.textContent = telefono; // MUESTRA EL TELÉFONO
                
                if (modalExito) modalExito.style.display = 'block';
                formularioPago.reset();
            });
        }
    }

    function iniciarContadorSuscripcion() {
        // Simulación de un pop-up de suscripción después de un tiempo
        setTimeout(() => {
            console.log("POP-UP DE SUSCRIPCIÓN ACTIVADO: (Modal discreto)");
        }, 30000); // 30 segundos
    }


    // ----------------------------------------------------
    // 3. LÓGICA DEL MODAL DE DETALLE Y GALERÍA (ACTUALIZADA)
    // ----------------------------------------------------
    function configurarModalDetalle() {
        if (!modalDetalle) return;

        botonesAbrirDetalle.forEach(button => {
            button.addEventListener('click', (event) => {
                const productoCard = event.currentTarget.closest('.item-producto') || event.currentTarget.closest('.tarjeta-producto');
                if (!productoCard) return;

                // 1. EXTRAER DATOS (Lógica robusta)
                const nombre = productoCard.getAttribute('data-nombre');
                
                // Extraer el precio (funciona para ambos tipos de tarjeta)
                let precio;
                const precioElement = productoCard.querySelector('[data-precio-valor]');
                if (precioElement) {
                    precio = precioElement.textContent; // $120.00 USD
                } else {
                    precio = productoCard.getAttribute('data-precio'); // $120.00 USD
                }
                
                // 2. EXTRAER RUTAS DE IMAGEN (NUEVA LÓGICA)
                const vistas = [
                    { tipo: 'frontal', src: productoCard.getAttribute('data-img-frontal'), alt: 'Vista Frontal' },
                    { tipo: 'trasera', src: productoCard.getAttribute('data-img-trasera'), alt: 'Vista Trasera' },
                    { tipo: 'detalle', src: productoCard.getAttribute('data-img-detalle'), alt: 'Detalle' }
                ];
                
                // 3. Rellenar la información principal
                detalleNombre.textContent = nombre;
                detallePrecio.textContent = precio; 
                
                // 4. Configurar la imagen principal (usando la frontal)
                detalleImagenPrincipal.src = vistas[0].src;
                
                // 5. Limpiar y llenar la galería de vistas secundarias
                vistasSecundariasContenedor.innerHTML = ''; // Limpiar vistas anteriores
                
                vistas.forEach((vista, index) => {
                    // Solo crear el thumbnail si la imagen existe (data-img-frontal, etc.)
                    if (vista.src) { 
                        const img = document.createElement('img');
                        img.src = vista.src;
                        img.alt = vista.alt;
                        img.classList.add('vista-thumbnail');
                        
                        // Marcar la primera (frontal) como activa
                        if (index === 0) {
                            img.classList.add('activo');
                        }
                        
                        // Añadir evento de clic para cambiar la imagen principal
                        img.addEventListener('click', () => {
                            detalleImagenPrincipal.src = img.src;
                            
                            // Resaltar el thumbnail activo
                            vistasSecundariasContenedor.querySelectorAll('.vista-thumbnail').forEach(t => t.classList.remove('activo'));
                            img.classList.add('activo');
                        });

                        vistasSecundariasContenedor.appendChild(img);
                    }
                });

                // 6. Mostrar el modal de detalle
                modalDetalle.style.display = 'block';
            });
        });
    }

    // ----------------------------------------------------
    // 4. LÓGICA DE LA CUENTA REGRESIVA EN TIEMPO REAL (10 Días)
    // ----------------------------------------------------
    function iniciarCuentaRegresivaReal() {
        const contadorElement = document.getElementById('cuenta-regresiva');
        if (!contadorElement) return;

        const diasADecrementar = 10;
        const fechaFinal = new Date().getTime() + (diasADecrementar * 24 * 60 * 60 * 1000); 

        const actualizarContador = setInterval(function() {
            const ahora = new Date().getTime();
            const diferencia = fechaFinal - ahora;

            const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
            const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

            contadorElement.innerHTML = 
                `${String(dias).padStart(2, '0')}D ${String(horas).padStart(2, '0')}H ${String(minutos).padStart(2, '0')}M ${String(segundos).padStart(2, '0')}S`;

            if (diferencia < 0) {
                clearInterval(actualizarContador);
                contadorElement.innerHTML = "¡AGOTADO!";
                
                const botonCompra = contadorElement.closest('.modulo-destacado').querySelector('.boton-cta');
                if (botonCompra) {
                    botonCompra.textContent = "VER CATÁLOGO";
                    botonCompra.classList.remove('abrir-modal-detalle');
                    botonCompra.classList.add('boton-ancla'); // Convertir en ancla
                    botonCompra.setAttribute('href', '#catalogo');
                }
            }
        }, 1000);
    }


    // ----------------------------------------------------
    // 5. LÓGICA DEL CARRUSEL (Auto-Scroll)
    // ----------------------------------------------------
    function iniciarCarruselEstilos() {
        const carrusel = document.querySelector('.carrusel-contenedor');
        if (!carrusel) return; 

        const items = carrusel.querySelectorAll('.item-carrusel');
        if (items.length === 0) return;

        let currentIndex = 0;
        
        setTimeout(() => {
            const itemWidth = items.length > 0 ? items[0].offsetWidth + 15 : 0; // +15 por el gap

            function moveToNextSet() {
                currentIndex++; 
                if (currentIndex >= items.length) {
                    currentIndex = 0; 
                    carrusel.scroll({ left: 0, behavior: 'auto' });
                    return; 
                }
                carrusel.scroll({
                    left: itemWidth * currentIndex,
                    behavior: 'smooth' 
                });
            }

            setInterval(moveToNextSet, 5000); 
        }, 500); 
    }


    // ----------------------------------------------------
    // 6. LÓGICA DEL MENÚ MÓVIL
    // ----------------------------------------------------
    function configurarMenuMovil() {
        if (!menuHamburguesa || !enlacesNav) return;

        menuHamburguesa.addEventListener('click', () => {
            menuHamburguesa.classList.toggle('activo');
            enlacesNav.classList.toggle('activo');
        });

        enlacesNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (enlacesNav.classList.contains('activo')) {
                    menuHamburguesa.classList.remove('activo');
                    enlacesNav.classList.remove('activo');
                }
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                menuHamburguesa.classList.remove('activo');
                enlacesNav.classList.remove('activo');
            }
        });
    }

    // ----------------------------------------------------
    // 7. LÓGICA DE FILTROS DEL CATÁLOGO
    // ----------------------------------------------------
    function configurarFiltrosCatalogo() {
        if (!filtroTalla || !filtroPrecio || productos.length === 0) return;

        filtroTalla.addEventListener('change', aplicarFiltros);
        filtroPrecio.addEventListener('change', aplicarFiltros);

        function aplicarFiltros() {
            const tallaSeleccionada = filtroTalla.value;
            const precioSeleccionado = filtroPrecio.value;

            productos.forEach(producto => {
                const tallaProducto = producto.getAttribute('data-talla');
                const precioProducto = producto.getAttribute('data-precio');
                let mostrar = true; 

                if (tallaSeleccionada !== 'todos' && tallaProducto !== tallaSeleccionada) {
                    mostrar = false;
                }
                if (precioSeleccionado !== 'todos' && precioProducto !== precioSeleccionado) {
                    mostrar = false;
                }

                if (mostrar) {
                    producto.style.display = 'block';
                    producto.style.opacity = '1';
                } else {
                    producto.style.opacity = '0';
                    setTimeout(() => {
                        if (producto.style.opacity === '0') {
                            producto.style.display = 'none';
                        }
                    }, 300); 
                }
            });
        }
    }

    // ----------------------------------------------------
    // 8. LÓGICA DE NAVEGACIÓN POR ANCLA (Smooth Scroll)
    // ----------------------------------------------------
    function configurarNavegacionAncla() {
        // Incluye los enlaces del nav principal Y los botones CTA
        const todosLosAnclas = document.querySelectorAll('.boton-ancla, #enlaces-nav a');

        todosLosAnclas.forEach(ancla => {
            ancla.addEventListener('click', (event) => {
                const href = ancla.getAttribute('href');
                if (href && href.startsWith('#')) {
                    event.preventDefault(); 
                    const targetElement = document.querySelector(href);
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        });
    }
});