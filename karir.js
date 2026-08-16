document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    const title = document.querySelector(".career-header .career-title");
    
    if (title) {
        const words = title.innerText.split(" ");
        title.innerHTML = ""; 

        words.forEach((word) => {
            const wrapper = document.createElement("span");
            wrapper.classList.add("split-word-wrapper");

            const inner = document.createElement("span");
            inner.textContent = word;
            inner.classList.add("split-word-hidden");

            wrapper.appendChild(inner);
            title.appendChild(wrapper);

            title.appendChild(document.createTextNode(" "));
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const hiddenWords = entry.target.querySelectorAll(".split-word-hidden");
                    
                    hiddenWords.forEach((word, index) => {
                        setTimeout(() => {
                            word.classList.add("split-word-visible");
                        }, index * 70); 
                    });

                    const subtitle = document.querySelector(".career-subtitle");
                    if (subtitle) {
                        subtitle.classList.add("reveal-visible-sub");
                    }

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });

        observer.observe(title);
    }

    const contactBtn = document.querySelector('.btn-contact');
    if (contactBtn) {
        contactBtn.addEventListener('mousemove', function(e) {
            const position = contactBtn.getBoundingClientRect();
            const x = e.clientX - position.left - position.width / 2;
            const y = e.clientY - position.top - position.height / 2;
            
            contactBtn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
            contactBtn.style.transition = 'transform 0.1s ease-out';
        });

        contactBtn.addEventListener('mouseleave', function() {
            contactBtn.style.transform = 'translate(0px, 0px)';
            contactBtn.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    }
});