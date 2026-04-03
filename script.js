// ==================== Helper Functions ====================

function randomDigit() {
    return Math.floor(Math.random() * 10);
}

function luhnCheckDigit(numberStr) {
    let sum = 0;
    let shouldDouble = true;   // শুরু করবো check digit এর আগের position থেকে

    for (let i = numberStr.length - 1; i >= 0; i--) {
        let digit = parseInt(numberStr[i]);

        if (shouldDouble) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }
        sum += digit;
        shouldDouble = !shouldDouble;
    }

    let remainder = sum % 10;
    return (remainder === 0) ? 0 : (10 - remainder);
}

function generateLuhnNumber(pattern) {
    let temp = "";
    
    for (let char of pattern) {
        if (!isNaN(char)) {
            temp += char;
        } else if (char === 'x' || char === 'X' || char === '-') {
            temp += randomDigit();
        } else {
            temp += randomDigit();
        }
    }

    // Ensure we have at least 15 digits
    while (temp.length < 15) {
        temp += randomDigit();
    }

    let first15 = temp.slice(0, 15);
    
    // Correct check digit calculate
    let checkDigit = luhnCheckDigit(first15);
    
    // String concatenation সঠিকভাবে করা
    return first15 + checkDigit.toString();
}

// ==================== Local Sound System ====================

const soundUrls = [
    "sounds/click1.mp3",
    "sounds/click2.mp3",
    "sounds/click3.mp3",
    "sounds/click4.mp3",
    "sounds/click5.mp3",
    "sounds/click6.mp3",
    "sounds/click7.mp3",
    "sounds/click8.mp3",
    "sounds/click9.mp3"
];

let currentAudio = null;

function playClickSound() {
    const select = document.getElementById("soundSelect");
    const value = select.value;

    if (value === "mute") return;

    const index = parseInt(value);
    const soundPath = soundUrls[index];

    if (currentAudio) currentAudio.pause();

    currentAudio = new Audio(soundPath);
    currentAudio.volume = 0.7;

    currentAudio.play().catch(err => {
        console.error("Sound play failed:", err);
        // alert("Sound file পাওয়া যায়নি। sounds ফোল্ডার এবং ফাইলের নাম চেক করো।");
    });
}

// ==================== Generate Function ====================

function generate() {
    const binPattern = document.getElementById("bin").value.trim();
    const quantity = parseInt(document.getElementById("quantity").value) || 10;

    if (!binPattern) {
        alert("Please enter a BIN Pattern!");
        return;
    }
    if (quantity < 1 || quantity > 1000) {
        alert("Amount must be between 1 and 1000");
        return;
    }

    let output = "";
    for (let i = 0; i < quantity; i++) {
        let number = generateLuhnNumber(binPattern);
        let month = document.getElementById("month").value === "random" ? randomMonth() : document.getElementById("month").value;
        let year   = document.getElementById("year").value === "random" ? randomYear()   : document.getElementById("year").value;
        let cvv    = document.getElementById("cvv").value.trim() === "" ? randomCVV() : document.getElementById("cvv").value.trim();

        output += `${number}|${month}|${year}|${cvv}\n`;
    }

    document.getElementById("output").textContent = output;

    playClickSound();        // Sound play
}

// ==================== Copy Function ====================

function copyOutput() {
    const text = document.getElementById("output").textContent.trim();
    if (!text) {
        alert("No cards generated yet!");
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById("copyBtn");
        const txt = document.getElementById("copyText");
        btn.classList.add('copy-success');
        txt.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
        setTimeout(() => {
            btn.classList.remove('copy-success');
            txt.innerHTML = `<i class="fa-regular fa-copy"></i> Copy Output`;
        }, 2000);
    });
}

// ==================== Date Options ====================

function randomMonth() {
    return String(Math.floor(Math.random() * 12) + 1).padStart(2, "0");
}

function randomYear() {
    return Math.floor(Math.random() * 11) + 2025;
}

function randomCVV() {
    return String(Math.floor(Math.random() * 1000)).padStart(3, "0");
}

function populateDateOptions() {
    const monthSelect = document.getElementById("month");
    const yearSelect = document.getElementById("year");

    ["random","01","02","03","04","05","06","07","08","09","10","11","12"].forEach(m => {
        let opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m === "random" ? "Random" : m;
        monthSelect.appendChild(opt);
    });

    let randomOpt = document.createElement("option");
    randomOpt.value = "random";
    randomOpt.textContent = "Random";
    yearSelect.appendChild(randomOpt);

    for (let y = 2025; y <= 2040; y++) {
        let opt = document.createElement("option");
        opt.value = y;
        opt.textContent = y;
        yearSelect.appendChild(opt);
    }
}

// Initialize
populateDateOptions();