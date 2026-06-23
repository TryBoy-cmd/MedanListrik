// Konstanta Fisika
const KONSTANTA_COULOMB = 9e9; // N·m²/C²

// ===== KALKULATOR MEDAN LISTRIK =====
function hitungMedanListrik() {
    const muatan = parseFloat(document.getElementById('muatan').value);
    const jarak = parseFloat(document.getElementById('jarak').value);
    
    // Konversi satuan
    const Q = muatan * 1e-6; // μC ke C
    const r = jarak * 0.01; // cm ke m
    
    // Rumus: E = k·Q/r²
    const E = KONSTANTA_COULOMB * Q / (r * r);
    
    // Tampilkan hasil
    const hasil = document.getElementById('hasil');
    hasil.innerHTML = `
        <strong>Medan Listrik:</strong><br>
        <span style="font-size: 1.3em; color: #2563eb;">E = ${E.toExponential(2)} N/C</span><br>
        <small>atau ${(E / 1000).toFixed(2)} × 10³ N/C</small>
    `;
}

// ===== KALKULATOR GAYA LISTRIK =====
function hitungGayaListrik() {
    const muatan = parseFloat(document.getElementById('muatanuji').value);
    const medan = parseFloat(document.getElementById('medanlistrik').value);
    
    // Konversi satuan
    const q = muatan * 1e-6; // μC ke C
    
    // Rumus: F = q·E
    const F = q * medan;
    
    // Tampilkan hasil
    const hasil = document.getElementById('hasilgaya');
    hasil.innerHTML = `
        <strong>Gaya Listrik:</strong><br>
        <span style="font-size: 1.3em; color: #2563eb;">F = ${F.toExponential(2)} N</span><br>
        <small>atau ${(F * 1e6).toFixed(2)} × 10⁻⁶ N</small>
    `;
}

// ===== VISUALISASI MEDAN LISTRIK =====
const canvas = document.getElementById('medanCanvas');
const ctx = canvas.getContext('2d');

// Variabel untuk menyimpan muatan yang ditampilkan
let charges = [];

function drawFieldLines(charges) {
    // Hapus canvas
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Grid untuk menggambar garis medan
    const step = 20;
    const arrowLength = 15;
    
    for (let x = step; x < canvas.width; x += step) {
        for (let y = step; y < canvas.height; y += step) {
            let Ex = 0, Ey = 0;
            
            // Hitung medan listrik di titik (x, y)
            for (let charge of charges) {
                const dx = x - charge.x;
                const dy = y - charge.y;
                const r = Math.sqrt(dx * dx + dy * dy);
                
                if (r > 5) { // Hindari singularitas
                    const E = charge.q / (r * r);
                    const angle = Math.atan2(dy, dx);
                    Ex += E * Math.cos(angle);
                    Ey += E * Math.sin(angle);
                }
            }
            
            // Normalisasi dan gambar arrow
            const magnitude = Math.sqrt(Ex * Ex + Ey * Ey);
            if (magnitude > 0) {
                const normalizedEx = Ex / magnitude;
                const normalizedEy = Ey / magnitude;
                
                // Warna berdasarkan magnitude
                const intensity = Math.min(magnitude * 0.5, 1);
                if (magnitude > 0.01) {
                    ctx.strokeStyle = `rgba(37, 99, 235, ${intensity})`;
                    ctx.lineWidth = 2 * intensity;
                    
                    // Gambar garis kecil
                    const endX = x + normalizedEx * arrowLength;
                    const endY = y + normalizedEy * arrowLength;
                    
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(endX, endY);
                    ctx.stroke();
                    
                    // Gambar kepala panah
                    const headlen = 5;
                    const angle = Math.atan2(normalizedEy, normalizedEx);
                    ctx.beginPath();
                    ctx.moveTo(endX, endY);
                    ctx.lineTo(endX - headlen * Math.cos(angle - Math.PI / 6), endY - headlen * Math.sin(angle - Math.PI / 6));
                    ctx.moveTo(endX, endY);
                    ctx.lineTo(endX - headlen * Math.cos(angle + Math.PI / 6), endY - headlen * Math.sin(angle + Math.PI / 6));
                    ctx.stroke();
                }
            }
        }
    }
    
    // Gambar muatan
    for (let charge of charges) {
        if (charge.q > 0) {
            // Muatan positif: merah, lingkaran
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(charge.x, charge.y, 8, 0, Math.PI * 2);
            ctx.fill();
            
            // Plus sign
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(charge.x - 4, charge.y);
            ctx.lineTo(charge.x + 4, charge.y);
            ctx.moveTo(charge.x, charge.y - 4);
            ctx.lineTo(charge.x, charge.y + 4);
            ctx.stroke();
        } else {
            // Muatan negatif: biru, lingkaran
            ctx.fillStyle = '#3b82f6';
            ctx.beginPath();
            ctx.arc(charge.x, charge.y, 8, 0, Math.PI * 2);
            ctx.fill();
            
            // Minus sign
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(charge.x - 4, charge.y);
            ctx.lineTo(charge.x + 4, charge.y);
            ctx.stroke();
        }
        
        // Label
        ctx.fillStyle = '#1f2937';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(charge.label, charge.x, charge.y + 25);
    }
}

function drawPositiveCharge() {
    charges = [{x: 400, y: 200, q: 1, label: '+Q'}];
    drawFieldLines(charges);
}

function drawNegativeCharge() {
    charges = [{x: 400, y: 200, q: -1, label: '-Q'}];
    drawFieldLines(charges);
}

function drawDipole() {
    charges = [
        {x: 250, y: 200, q: 1, label: '+Q'},
        {x: 550, y: 200, q: -1, label: '-Q'}
    ];
    drawFieldLines(charges);
}

function drawTwoBothPositive() {
    charges = [
        {x: 250, y: 200, q: 1, label: '+Q'},
        {x: 550, y: 200, q: 1, label: '+Q'}
    ];
    drawFieldLines(charges);
}

// Gambar default saat halaman dimuat
window.addEventListener('DOMContentLoaded', function() {
    drawPositiveCharge();
});

// ===== INTERAKTIVITAS TAMBAHAN =====

// Auto-hitung saat input berubah
document.addEventListener('DOMContentLoaded', function() {
    const muatanInput = document.getElementById('muatan');
    const jarakInput = document.getElementById('jarak');
    const muatuanUjiInput = document.getElementById('muatanuji');
    const medanListrikInput = document.getElementById('medanlistrik');
    
    if (muatanInput && jarakInput) {
        muatanInput.addEventListener('input', hitungMedanListrik);
        jarakInput.addEventListener('input', hitungMedanListrik);
    }
    
    if (muatuanUjiInput && medanListrikInput) {
        muatuanUjiInput.addEventListener('input', hitungGayaListrik);
        medanListrikInput.addEventListener('input', hitungGayaListrik);
    }
});

// ===== SMOOTH SCROLL UNTUK NAVIGASI =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== HIGHLIGHT SECTION SAAT SCROLL =====
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== FUNGSI UTILITAS =====

function scientificNotation(num, digits = 2) {
    return num.toExponential(digits);
}

function roundToFixed(num, decimals = 2) {
    return Number(Math.round(num + 'e' + decimals) + 'e-' + decimals);
}

// ===== GRADIENT BACKGROUND UNTUK HERO =====
window.addEventListener('load', function() {
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.animation = 'fadeIn 1s ease-in';
    }
});

// ===== STATISTIK PEMBELAJARAN =====
function initLearnStats() {
    // Simpan waktu kunjungan
    const visitTime = new Date().toLocaleString();
    console.log('📚 Pembelajaran dimulai pada:', visitTime);
    
    // Hitung waktu membaca
    const startTime = Date.now();
    window.addEventListener('beforeunload', function() {
        const endTime = Date.now();
        const readingTime = Math.round((endTime - startTime) / 1000 / 60); // dalam menit
        console.log(`⏱️ Waktu pembelajaran: ${readingTime} menit`);
    });
}

// ===== TEMA GELAP (OPTIONAL) =====
function toggleDarkMode() {
    const root = document.documentElement;
    const isDark = root.style.filter === 'invert(1)';
    
    if (isDark) {
        root.style.filter = 'none';
        localStorage.setItem('darkMode', 'false');
    } else {
        root.style.filter = 'invert(1)';
        localStorage.setItem('darkMode', 'true');
    }
}

// Cek dark mode dari localStorage saat load
window.addEventListener('load', function() {
    if (localStorage.getItem('darkMode') === 'true') {
        toggleDarkMode();
    }
    initLearnStats();
});
