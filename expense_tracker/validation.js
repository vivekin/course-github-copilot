const USERNAME_MIN_LENGTH = 5;

function validateUsername(value) {
    const username = typeof value === 'string' ? value : '';
    const errors = [];

    if (username.length === 0) {
        errors.push('required');
    } else if (username.length < USERNAME_MIN_LENGTH) {
        errors.push('minLength');
    }
    if (!/[A-Z]/.test(username)) errors.push('uppercase');
    if (!/[0-9]/.test(username)) errors.push('number');
    if (!/[^A-Za-z0-9]/.test(username)) errors.push('special');

    return { valid: errors.length === 0, errors };
}

// Exposed as a global in the browser, and via require() under Node (tests)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateUsername, USERNAME_MIN_LENGTH };
}
