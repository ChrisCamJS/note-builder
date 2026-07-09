// ==========================================
// Action Functions: Copy & Clear
// ==========================================

function copyText(id) {
    const textarea = document.getElementById(id);
    const message = document.getElementById('messageDiv');

    // Prevent copying if the box is empty
    if (textarea.value === '') {
        alert('There is Nothing to Copy');
        console.log('There is Nothing to Copy');
        return;
    }
    
    // Select and copy to clipboard
    textarea.select();
    document.execCommand('copy'); // Legacy, but perfectly fine for quick internal tools
    console.log('Copied!');
    message.textContent = 'Text Copied!';
}

function clearText(id) {
    const message = document.getElementById('messageDiv');
    const textarea = document.getElementById(id);

    // Prevent clearing an already empty box
    if (textarea.value === '') {
        alert('There is Nothing to Clear');
        console.log('There is Nothing to Clear');
        return;
    }
    
    // Clear the textarea value
    document.getElementById(id).value = '';
    
    // Clear the corresponding localStorage item so it doesn't resurrect on refresh
    if (id === "notepad1") {
        localStorage.removeItem("blinkboard_primary_note");
    } else {
        localStorage.removeItem("blinkboard_secondary_note");
    }
    
    console.log('Clear!');
    message.textContent = 'Text Cleared!';
}

// ==========================================
// Quick Note Injectors
// ==========================================

function patient(id) {
    const message = document.getElementById('messageDiv');
    const textarea = document.getElementById(id);
    const starterNote = "IBC from PT, PCI ";
    textarea.value = starterNote;
    message.textContent = "Patient Selected";
}

function authRep(id) {
    const message = document.getElementById('messageDiv');
    const textarea = document.getElementById(id);
    const starterNote = "IBC from Auth Rep, ";
    textarea.value = starterNote;
    message.textContent = "Authorized Rep Selected";
}

function prescriber(id) {
    const message = document.getElementById('messageDiv');
    const textarea = document.getElementById(id);
    const starterNote = "IBC from Prescriber, ";
    textarea.value = starterNote;
    message.textContent = "Prescriber Selected";
}

// ==========================================
// Action Functions: Visibility Toggle
// ==========================================

function toggleNote(boxId, btnId) {
    const box = document.getElementById(boxId);
    const btn = document.getElementById(btnId);
    
    // Toggle our CSS class to trigger the smooth flex shrink/grow
    box.classList.toggle('collapsed');
    
    // Swap the button icon between minus (hide) and plus (show)
    if (box.classList.contains('collapsed')) {
        btn.innerHTML = '&#43;'; // Plus symbol
    } else {
        btn.innerHTML = '&minus;'; // Minus symbol
    }
}

// ==========================================
// Local Storage Management
// ==========================================

const primaryNoteArea = document.getElementById("notepad1");
const secondaryNoteArea = document.getElementById("notepad2");

// Helper function to save current note state
function saveToLocalStorage(storageKey, element) {
    localStorage.setItem(storageKey, element.value);
}

// Check local storage on page load and populate if data exists
function loadFromLocalStorage() {
    const savedPrimary = localStorage.getItem("blinkboard_primary_note");
    if (savedPrimary !== null) {
        primaryNoteArea.value = savedPrimary;
    }

    const savedSecondary = localStorage.getItem("blinkboard_secondary_note");
    if (savedSecondary !== null) {
        secondaryNoteArea.value = savedSecondary;
    }
}

// Event Listeners: Auto-save on every keystroke ('input' event)
if (primaryNoteArea) {
    primaryNoteArea.addEventListener("input", function () {
        saveToLocalStorage("blinkboard_primary_note", primaryNoteArea);
    });
}

if (secondaryNoteArea) {
    secondaryNoteArea.addEventListener("input", function () {
        saveToLocalStorage("blinkboard_secondary_note", secondaryNoteArea);
    });
}

// Initialize the data check when the script runs
loadFromLocalStorage();