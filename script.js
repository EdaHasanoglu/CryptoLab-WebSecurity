// Kriptografi Lab - JavaScript Functions
// Cyber Security Theme

// Sezar Şifreleme Fonksiyonları
function caesarEncrypt() {
    const text = document.getElementById('caesar-text').value;
    const shift = parseInt(document.getElementById('caesar-shift').value);
    const result = caesarCipher(text, shift);
    document.getElementById('caesar-result').value = result;
}

function caesarDecrypt() {
    const text = document.getElementById('caesar-text').value;
    const shift = parseInt(document.getElementById('caesar-shift').value);
    const result = caesarCipher(text, -shift); // Ters yönde kaydırma
    document.getElementById('caesar-result').value = result;
}

function caesarCipher(text, shift) {
    if (!text) {
        return 'Lütfen metin girin...';
    }

    // Türkçe alfabeyi destekle
    const turkishAlphabet = 'abcçdefgğhıijklmnoöprsştuüvyz';
    const upperTurkishAlphabet = turkishAlphabet.toUpperCase();

    let result = '';

    for (let i = 0; i < text.length; i++) {
        const char = text[i];

        // Küçük harf kontrolü
        const lowerIndex = turkishAlphabet.indexOf(char);
        if (lowerIndex !== -1) {
            const newIndex = (lowerIndex + shift) % turkishAlphabet.length;
            result += turkishAlphabet[newIndex < 0 ? newIndex + turkishAlphabet.length : newIndex];
            continue;
        }

        // Büyük harf kontrolü
        const upperIndex = upperTurkishAlphabet.indexOf(char);
        if (upperIndex !== -1) {
            const newIndex = (upperIndex + shift) % upperTurkishAlphabet.length;
            result += upperTurkishAlphabet[newIndex < 0 ? newIndex + upperTurkishAlphabet.length : newIndex];
            continue;
        }

        // Alfabede olmayan karakterleri olduğu gibi bırak
        result += char;
    }

    return result;
}

// SHA-256 Hash Fonksiyonu
async function calculateHash() {
    const text = document.getElementById('hash-text').value;

    if (!text) {
        document.getElementById('hash-result').value = 'Lütfen metin girin...';
        return;
    }

    try {
        // Web Crypto API kullanarak SHA-256 hash hesapla
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);

        // Hash'i hexadecimal string'e çevir
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

        document.getElementById('hash-result').value = hashHex.toUpperCase();
    } catch (error) {
        console.error('Hash hesaplama hatası:', error);
        document.getElementById('hash-result').value = 'Hata: Hash hesaplanamadı';
    }
}

function clearHash() {
    document.getElementById('hash-text').value = '';
    document.getElementById('hash-result').value = '';
}

// Sayfa yüklendiğinde input alanlarına odaklanma efekti
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="text"], input[type="number"]');

    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.boxShadow = '0 0 15px var(--glow-color), inset 0 0 15px rgba(0, 255, 65, 0.1)';
        });

        input.addEventListener('blur', function() {
            this.style.boxShadow = '';
        });
    });

    // Enter tuşu ile fonksiyonları tetikleme
    document.getElementById('caesar-text').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            caesarEncrypt();
        }
    });

    document.getElementById('hash-text').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateHash();
        }
    });

    // Sayfa başlığı animasyonu
    const title = document.querySelector('.title');
    title.style.animation = 'typing 2s steps(12, end), blink 1s infinite step-end 2s';

    // Terminal efekti için cursor animasyonu
    const style = document.createElement('style');
    style.textContent = `
        .title::after {
            content: '|';
            animation: blink 1s infinite;
        }
    `;
    document.head.appendChild(style);
});

// Güvenlik mesajı
console.log('%cKriptografi Lab Aktif', 'color: #00ff41; font-size: 20px; font-weight: bold;');
console.log('%cBu terminal güvenli bir ortamda çalışıyor...', 'color: #00cc33;');