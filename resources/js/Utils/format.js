/**
 * Format a number to Indonesian Rupiah (IDR) currency format.
 * 
 * @param {number|string} amount 
 * @param {boolean} withPrefix 
 * @returns {string}
 */
export const formatCurrency = (amount, withPrefix = true) => {
    const formatted = Math.round(Number(amount)).toLocaleString("id-ID");
    return withPrefix ? `Rp ${formatted}` : formatted;
};

/**
 * Format a date string to a more readable format.
 * 
 * @param {string|Date} date 
 * @returns {string}
 */
export const formatDate = (date) => {
    return new Date(date).toLocaleDateString("id-ID", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};
