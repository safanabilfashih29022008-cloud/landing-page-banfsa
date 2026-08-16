document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Pesan terkirim! Tim BAFNSA TECH akan segera menghubungi Anda.");
    this.reset();
});