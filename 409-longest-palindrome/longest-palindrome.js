/**
 * @param {string} s
 * @return {number}
 */
var longestPalindrome = function(s) {
    let counts = {};
    let length = 0;
    for (let char of s) {
        counts[char] = (counts[char] || 0) + 1;
        if (counts[char] % 2 === 0) {
             length += 2;
        }
    }
 return length < s.length ? length + 1 : length;
};