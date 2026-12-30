/**
 * @param {number} n
 * @return {boolean}
 */
var isUgly = function(n) {
    if (n <= 0) return false;
    
    for (const a of [2, 3, 5]) {
        while (n % a === 0) {
            n /= a;
        }
    }
    return n === 1;
};
