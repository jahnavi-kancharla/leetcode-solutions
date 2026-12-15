/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function (s) {
    let n = s.length;
    let res = -1
    for (let i = 0; i <= n / 2; i++) {
        if (s[i] == s[n - i - 1]) {
            res = i
            break
        }
    }
    return res;
};