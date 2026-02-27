// ===== 1. WELCOME MESSAGE =====
window.onload = function() {
    setTimeout(() => {
        let name = prompt("Welcome to RoyalKey Realty! Please enter your name:", "Guest");
        if (name && name.trim() !== "") {
            document.getElementById("welcome-text").innerText = `Hi ${name}, Welcome To Website`;
        }
    }, 500);
};

// ===== 2. FORM VALIDATION & SHOW RESULT =====
const form = document.getElementById('messageForm');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Ambil nilai form
        const name = document.getElementById('input-name').value.trim();
        const email = document.getElementById('input-email').value.trim();
        const phone = document.getElementById('input-phone').value.trim();
        const message = document.getElementById('input-message').value.trim();
        
        // Validasi sederhana
        if (!name || !email || !phone || !message) {
            alert("Error: Semua field wajib diisi!");
            return;
        }
        if (name.length < 3) {
            alert("Nama minimal 3 karakter!");
            return;
        }
        if (!email.includes('@') || !email.includes('.')) {
            alert("Email tidak valid!");
            return;
        }
        if (!phone.startsWith('08') && !phone.startsWith('628')) {
            alert("Nomor HP harus format Indonesia (08xxx)!");
            return;
        }
        
        // Tampilkan waktu sekarang
        const now = new Date();
        const timeString = now.toLocaleDateString('id-ID', { 
            weekday: 'short', day: 'numeric', month: 'short', 
            hour: '2-digit', minute: '2-digit' 
        });
        
        // Update hasil di kanan
        document.getElementById('current-time').innerText = `Received: ${timeString}`;
        document.getElementById('res-name').innerText = name;
        document.getElementById('res-email').innerText = email;
        document.getElementById('res-phone').innerText = phone;
        document.getElementById('res-message').innerText = message;
        
        alert("Terima kasih! Tim kami akan segera menghubungi Anda.");
        form.reset();
    });
}

// ===== 3. NAVBAR SMOOTH SCROLL =====
// (CSS scroll-behavior sudah handle, ini tambahan untuk offset navbar)
document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('nav').offsetHeight;
            const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
    });
});