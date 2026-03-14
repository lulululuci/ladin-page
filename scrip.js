// --- Configuración de la Landing Page ---

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Menú Mobile: Abrir y cerrar
    const menuBtn = document.querySelector('#menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. Smooth Scroll (Desplazamiento suave) para los enlaces
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Cerrar menú mobile si está abierto al hacer click
                navLinks.classList.remove('active');
            }
        });
    });

    // 3. Validación y Envío de Formulario de Contacto
    const contactForm = document.querySelector('#contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulación de carga (Feedback para el usuario)
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Enviando...';
            btn.disabled = true;

            // Recoger datos
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);

            console.log('Datos enviados:', data);

            // Simular respuesta del servidor
            setTimeout(() => {
                alert('¡Gracias! Tu mensaje ha sido enviado con éxito.');
                contactForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }

    // 4. Efecto de Header fijo al hacer scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});  