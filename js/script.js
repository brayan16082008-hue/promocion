document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú Hamburguesa Responsivo
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show');
        });

        // Cerrar menú al hacer clic en cualquier enlace
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('show');
            });
        });
    }

    // 2. Lógica del Avatar IA flotante
    const bubble = document.getElementById('aiBubble');
    const messageEl = document.getElementById('aiMessage');
    const avatarToggleBtn = document.getElementById('avatarToggleBtn');
    const quoteBtn = document.getElementById('quoteBtn');
    const nextTipBtn = document.getElementById('nextTipBtn');

    const tips = [
        "¡Hola! 👋 Soy <strong>Nova</strong>, tu asistente IA. ¿Sabías que todos nuestros proyectos tienen <strong>7 días de garantía</strong>?",
        "🚀 Podemos tener tu <strong>Landing Page</strong> lista en tiempo récord y conectada a tu WhatsApp.",
        "🎬 ¿Quieres anuncios para TikTok o Reels? Creamos <strong>videos con avatares IA</strong> sin necesidad de grabarte.",
        "🛡️ Cero riesgos: si algo falla en la primera semana y no lo arreglamos, <strong>te devolvemos tu dinero</strong>."
    ];
    let currentTip = 0;

    setTimeout(() => {
        bubble.classList.add('active');
    }, 2500);

    function toggleBubble() {
        bubble.classList.toggle('active');
    }

    function changeTip() {
        currentTip = (currentTip + 1) % tips.length;
        messageEl.innerHTML = tips[currentTip];
    }

    avatarToggleBtn.addEventListener('click', toggleBubble);
    quoteBtn.addEventListener('click', toggleBubble);
    nextTipBtn.addEventListener('click', changeTip);

    // 3. Envío de formulario directo a WhatsApp
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const telefono = "525528090024"; 
        const nombre = document.getElementById('clientName').value;
        const servicio = document.getElementById('serviceType').value;
        const detalles = document.getElementById('projectDetails').value;

        const texto = encodeURIComponent(`Hola, soy *${nombre}*. Me interesa cotizar el servicio de *${servicio}* (con la garantía de 7 días).\n\nDetalles: ${detalles}`);
        
        const sub = "api";
        const dom = "whatsapp";
        const ext = "com";
        const urlFinal = "https://" + sub + "." + dom + "." + ext + "/send?phone=" + telefono + "&text=" + texto;
        
        window.location.href = urlFinal;
    });
});
