const generateBtn = document.getElementById('generateBtn');
const password1Box = document.getElementById('password1');
const password2Box = document.getElementById('password2');

// Character sets for password generation
const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercase = 'abcdefghijklmnopqrstuvwxyz';
const numbers = '0123456789';
const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Combine all characters
const allCharacters = uppercase + lowercase + numbers + symbols;

// Function to generate a random password
function generatePassword(length = 15) {
    let password = '';
    
    // Ensure at least one character from each set
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];
    
    // Fill the rest randomly
    for (let i = password.length; i < length; i++) {
        password += allCharacters[Math.floor(Math.random() * allCharacters.length)];
    }
    
    // Shuffle the password
    password = password.split('').sort(() => Math.random() - 0.5).join('');
    
    return password;
}

// Function to handle password generation
function handleGeneratePasswords() {
    const newPassword1 = generatePassword(15);
    const newPassword2 = generatePassword(15);
    
    password1Box.textContent = newPassword1;
    password2Box.textContent = newPassword2;
}

// Add event listener to button
generateBtn.addEventListener('click', handleGeneratePasswords);

// Add click to copy functionality
password1Box.addEventListener('click', () => {
    copyToClipboard(password1Box.textContent);
});

password2Box.addEventListener('click', () => {
    copyToClipboard(password2Box.textContent);
});

// Function to copy text to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Optional: Show a visual feedback
        const originalText = event.target.textContent;
        event.target.textContent = 'Copied!';
        setTimeout(() => {
            event.target.textContent = originalText;
        }, 1500);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Generate initial passwords on page load
window.addEventListener('DOMContentLoaded', () => {
    handleGeneratePasswords();
});
