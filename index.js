document.addEventListener("DOMContentLoaded", function () {
    const targetElement = document.getElementById("typing-text");
    const subtitle = document.querySelector(".hero-subtitle");
    const textToType = "Kami adalah Mahasiswa Ahli Teknologi";
    
    if (targetElement) {
        let index = 0;
        targetElement.textContent = "";

        function typeCharacter() {
            if (index < textToType.length) {
                targetElement.textContent += textToType.charAt(index);
                index++;
                setTimeout(typeCharacter, 75); 
            } else {
                targetElement.classList.add("typing-done");
                if (subtitle) {
                    subtitle.classList.add("show");
                }
            }
        }
        setTimeout(typeCharacter, 400); 
    }

    const bgContainer = document.getElementById("tech-matrix-bg");
    const techIcons = ['code-2', 'cpu', 'database', 'terminal', 'shield', 'layers', 'globe', 'binary', 'braces', 'laptop'];
    
    function createPopIcon() {
        if (!bgContainer) return;

        const iconWrapper = document.createElement("div");
        iconWrapper.className = "pop-icon";
        
        const randomIcon = techIcons[Math.floor(Math.random() * techIcons.length)];
        iconWrapper.setAttribute("data-lucide", randomIcon);
        
        const posX = Math.random() * (window.innerWidth - 60) + 30;
        const posY = Math.random() * (window.innerHeight - 60) + 30;
        const randomSize = Math.random() * 25 + 25; 
        
        iconWrapper.style.left = `${posX}px`;
        iconWrapper.style.top = `${posY}px`;
        iconWrapper.style.width = `${randomSize}px`;
        iconWrapper.style.height = `${randomSize}px`;

        bgContainer.appendChild(iconWrapper);
        
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        setTimeout(() => {
            iconWrapper.remove();
        }, 3000);
    }

    if (bgContainer) {
        setInterval(createPopIcon, 650);
    }

    const dnaSection = document.getElementById("dna-interactive-zone");
    const mouseGlow = document.querySelector(".dna-mouse-glow");

    if (dnaSection && mouseGlow) {
        dnaSection.addEventListener("mousemove", function (e) {
            const rect = dnaSection.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            mouseGlow.style.left = `${x}px`;
            mouseGlow.style.top = `${y}px`;
        });
    }

    const navbar = document.querySelector(".navbar");
    if (navbar) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        });
    }

    const animatedElements = document.querySelectorAll('.dna-left-content, .dna-right-content');
    animatedElements.forEach(el => el.classList.add('reveal-hidden'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('reveal-visible');
                }, 150); 
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));

    const contactBtn = document.querySelector('.btn-contact');
    if (contactBtn) {
        contactBtn.addEventListener('mousemove', function(e) {
            const position = contactBtn.getBoundingClientRect();
            
            const centerX = position.left + position.width / 2;
            const centerY = position.top + position.height / 2;
            
            const moveX = e.clientX - centerX;
            const moveY = e.clientY - centerY;
            
            contactBtn.style.transform = `translate(${moveX * 0.35}px, ${moveY * 0.35}px)`;
            contactBtn.style.transition = 'transform 0.05s ease-out';
        });

        contactBtn.addEventListener('mouseleave', function() {
            contactBtn.style.transform = 'translate(0px, 0px)';
            contactBtn.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    }
});