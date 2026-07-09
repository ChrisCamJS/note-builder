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

// ==========================================
// NOTATION BUILDER - MODAL LOGIC
// Grabbing all the DOM elements we need for the two modals.
// ==========================================

// The Buttons that open the modals
const btnLinks = document.getElementById("btn-links-modal");
const btnScratchpad = document.getElementById("btn-scratchpad-modal");

// The Modals themselves
const modalLinks = document.getElementById("modal-links");
const modalScratchpad = document.getElementById("modal-scratchpad");

// The Close Buttons (the little 'X's)
const closeLinks = document.getElementById("close-links");
const closeScratchpad = document.getElementById("close-scratchpad");

// ==========================================
// EVENT LISTENERS FOR OPENING MODALS
// ==========================================

// When the Useful Links button is clicked, show the links modal
btnLinks.addEventListener("click", () => {
    modalLinks.style.display = "block";
});

// When the Scratchpad button is clicked, show the scratchpad modal
btnScratchpad.addEventListener("click", () => {
    modalScratchpad.style.display = "block";
});

// ==========================================
// EVENT LISTENERS FOR CLOSING MODALS
// ==========================================

// Close Links modal when 'X' is clicked
closeLinks.addEventListener("click", () => {
    modalLinks.style.display = "none";
});

// Close Scratchpad modal when 'X' is clicked
closeScratchpad.addEventListener("click", () => {
    modalScratchpad.style.display = "none";
});

// ==========================================
// GLOBAL CLOSE EVENT (Clicking outside the modal)
// It is standard practice to let users click the dark background to close modals!
// ==========================================
window.addEventListener("click", (event) => {
    if (event.target === modalLinks) {
        modalLinks.style.display = "none";
    }
    if (event.target === modalScratchpad) {
        modalScratchpad.style.display = "none";
    }
});

// ==========================================
// SCRATCHPAD LOCAL STORAGE & CONTROLS
// Because losing your notes is simply unacceptable.
// ==========================================

const scratchpadArea = document.getElementById("scratchpad-text");

// 1. Auto-save on every single keystroke
if (scratchpadArea) {
    scratchpadArea.addEventListener("input", function () {
        localStorage.setItem("blinkboard_scratchpad_note", scratchpadArea.value);
    });
}

// 2. Load the data when the page wakes up
const savedScratchpad = localStorage.getItem("blinkboard_scratchpad_note");
if (savedScratchpad !== null) {
    scratchpadArea.value = savedScratchpad;
}

// 3. Custom Clear Function for the Scratchpad
function clearScratchpad() {
    const message = document.getElementById('messageDiv');
    
    // Don't let them clear an empty box, it's bad manners.
    if (scratchpadArea.value === '') {
        alert('The scratchpad is already empty, darling!');
        console.log('Nothing to clear in the scratchpad.');
        return;
    }
    
    // Annihilate the text
    scratchpadArea.value = '';
    
    // Purge it from the browser's memory
    localStorage.removeItem("blinkboard_scratchpad_note");
    
    console.log('Scratchpad Cleared!');
    message.textContent = 'Scratchpad Cleared!';
}

// Initialize the data check when the script runs
loadFromLocalStorage();