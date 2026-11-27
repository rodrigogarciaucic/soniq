fetch("header.html")
    .then(respuesta => {
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        return respuesta.text();
    })
    .then(datos => {
        document.getElementById("header").innerHTML = datos;
        const terminoBusqueda = new URLSearchParams(window.location.search).get('q');
        const buscador = document.querySelector('.header__search-input');
        if (buscador && terminoBusqueda) buscador.value = terminoBusqueda;

        function actualizarContadorHeader() {
            const enlaceCarrito = document.querySelector('.header__icons-placeholder a[href*="carrito.html"]');
            if (!enlaceCarrito) return;

            const contenedor = enlaceCarrito.parentElement;
            if (window.getComputedStyle(contenedor).position === 'static') {
                contenedor.style.position = 'relative';
            }

            let contadorEl = document.getElementById('cart-count');
            if (!contadorEl) {
                contadorEl = document.createElement('span');
                contadorEl.id = 'cart-count';
                contadorEl.className = 'cart-counter hidden';
                enlaceCarrito.appendChild(contadorEl);
            }

            try {
                const crudo = localStorage.getItem('carrito');
                if (!crudo) {
                    contadorEl.classList.add('hidden');
                    return;
                }

                const datosStorage = JSON.parse(crudo);
                if (!Array.isArray(datosStorage) || datosStorage.length === 0) {
                    contadorEl.classList.add('hidden');
                    return;
                }

                const totalArticulos = datosStorage.reduce((acc, p) => acc + Math.max(1, parseInt(p.cantidad, 10) || 1), 0);

                if (totalArticulos > 0) {
                    contadorEl.textContent = totalArticulos > 99 ? '99+' : totalArticulos;
                    contadorEl.classList.remove('hidden');
                } else {
                    contadorEl.classList.add('hidden');
                }
            } catch (err) {
                console.error('SONIQ: no se pudo actualizar el contador del carrito', err);
                contadorEl.classList.add('hidden');
            }
        }

        actualizarContadorHeader();
        window.addEventListener('storage', actualizarContadorHeader);
        window.addEventListener('soniq:cart-updated', actualizarContadorHeader);
    })
    .catch(error => console.error('SONIQ: no se pudo cargar el encabezado', error));

fetch("footer.html")
    .then(respuesta => {
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        return respuesta.text();
    })
    .then(datos => {
        document.getElementById("footer").innerHTML = datos;
    })
    .catch(error => console.error('SONIQ: no se pudo cargar el pie de página', error));