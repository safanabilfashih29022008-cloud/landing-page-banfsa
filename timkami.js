
document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(".navbar");
    
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });


    const kartuTim = document.querySelectorAll('.team-card');

    kartuTim.forEach(kartu => {
        kartu.addEventListener('mousemove', function (e) {
            const dimensi = kartu.getBoundingClientRect();
            
            const tengahX = dimensi.left + (dimensi.width / 2);
            const tengahY = dimensi.top + (dimensi.height / 2);
            
            const jarakX = e.clientX - tengahX;
            const jarakY = e.clientY - tengahY;
            
            const gerakX = (jarakX / (dimensi.width / 2)) * 10;
            const gerakY = (jarakY / (dimensi.height / 2)) * 10;
            
            kartu.style.transform = `translate(${gerakX}px, ${gerakY}px)`;
        });

        kartu.addEventListener('mouseleave', function () {
            kartu.style.transform = 'translate(0px, 0px)';
        });
    });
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