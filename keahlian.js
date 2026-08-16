document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(".navbar");
    
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    const kataKunci = ["Bisnis Anda.", "Sistem Web.", "Aplikasi Mobile.", "Desain UI/UX."];
    let indeksKata = 0;
    let indeksKarakter = 0;
    let sedangMenghapus = false;
    const targetKetik = document.querySelector(".type-target");

    function efekKetik() {
        if (!targetKetik) return;
        
        const kataSekarang = kataKunci[indeksKata];
        
        if (sedangMenghapus) {
            targetKetik.textContent = kataSekarang.substring(0, indeksKarakter - 1);
            indeksKarakter--;
        } else {
            targetKetik.textContent = kataSekarang.substring(0, indeksKarakter + 1);
            indeksKarakter++;
        }
        
        let kecepatan = sedangMenghapus ? 40 : 80; 
        
        if (!sedangMenghapus && indeksKarakter === kataSekarang.length) {
            kecepatan = 2000; 
            sedangMenghapus = true;
        } else if (sedangMenghapus && indeksKarakter === 0) {
            sedangMenghapus = false;
            indeksKata = (indeksKata + 1) % kataKunci.length; 
            kecepatan = 400;
        }
        
        setTimeout(efekKetik, kecepatan);
    }
    
    setTimeout(efekKetik, 1000);

    const gridLayanan = document.querySelector('.services-grid');

    if (gridLayanan) {
        gridLayanan.addEventListener('mousemove', function (e) {
            const batasGrid = gridLayanan.getBoundingClientRect();
            const posX = e.clientX - batasGrid.left;
            const posY = e.clientY - batasGrid.top;
            
            gridLayanan.style.setProperty('--mouse-x', `${posX}px`);
            gridLayanan.style.setProperty('--mouse-y', `${posY}px`);
        });
    }

    const kumpulanKartu = document.querySelectorAll('.service-card');

    kumpulanKartu.forEach(kartu => {
        kartu.addEventListener('mousemove', function (e) {
            const dimensiKartu = kartu.getBoundingClientRect();
            const kursorX = e.clientX - dimensiKartu.left; 
            const kursorY = e.clientY - dimensiKartu.top;  
            
            const titikTengahX = dimensiKartu.width / 2;
            const titikTengahY = dimensiKartu.height / 2;
            
            const rotasiX = ((titikTengahY - kursorY) / titikTengahY) * 12;
            const rotasiY = ((kursorX - titikTengahX) / titikTengahX) * 12;
            
            kartu.style.transform = `rotateX(${rotasiX}deg) rotateY(${rotasiY}deg)`;
        });
        
        kartu.addEventListener('mouseleave', function () {
            kartu.style.transform = 'rotateX(0deg) rotateY(0deg)';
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