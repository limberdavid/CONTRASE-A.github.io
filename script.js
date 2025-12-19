const form = document.getElementById('generatorForm');
const lengthInput = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');
const passwordOutput = document.getElementById('passwordOutput');
const copyBtn = document.getElementById('copyBtn');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const toast = document.getElementById('toast');

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUM = "0123456789";
const SYM = "!@#$%^&*()_+";

let history = JSON.parse(localStorage.getItem("limberHistory")) || [];

lengthInput.addEventListener('input', () => {
    lengthValue.textContent = lengthInput.value;
});

form.addEventListener('submit', e => {
    e.preventDefault();

    let chars = "";
    if (uppercase.checked) chars += UPPER;
    if (lowercase.checked) chars += LOWER;
    if (numbers.checked) chars += NUM;
    if (symbols.checked) chars += SYM;

    if (!chars) return alert("Selecciona al menos una opción");

    let password = "";
    for (let i = 0; i < lengthInput.value; i++) {
        password += chars[Math.floor(Math.random() * chars.length)];
    }

    passwordOutput.value = password;
    updateStrength(password);
    saveHistory(password);
});

function updateStrength(pwd) {
    let score = 0;
    if (pwd.length >= 8) score += 30;
    if (pwd.length >= 12) score += 20;
    if (/[A-Z]/.test(pwd)) score += 20;
    if (/[0-9]/.test(pwd)) score += 15;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 15;

    strengthBar.style.width = score + "%";

    if (score < 40) {
        strengthBar.style.background = "#ff5252";
        strengthText.textContent = "Fuerza: Débil";
    } else if (score < 70) {
        strengthBar.style.background = "#ffc107";
        strengthText.textContent = "Fuerza: Media";
    } else {
        strengthBar.style.background = "#00e676";
        strengthText.textContent = "Fuerza: Fuerte";
    }
}

copyBtn.addEventListener('click', () => {
    if (!passwordOutput.value) return;
    navigator.clipboard.writeText(passwordOutput.value);
    showToast("Contraseña copiada");
});

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
}

function saveHistory(pwd) {
    history.unshift(pwd);
    history = history.slice(0, 10);
    localStorage.setItem("limberHistory", JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = history.map(p => `
        <div class="history-item">
            <span>${p}</span>
            <button onclick="navigator.clipboard.writeText('${p}')">Copiar</button>
        </div>
    `).join("");
}

clearHistoryBtn.addEventListener('click', () => {
    history = [];
    localStorage.removeItem("limberHistory");
    renderHistory();
});

renderHistory();
form.dispatchEvent(new Event('submit'));
