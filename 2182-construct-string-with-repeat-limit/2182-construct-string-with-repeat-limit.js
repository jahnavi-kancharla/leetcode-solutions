/**
 * @param {string} s
 * @param {number} repeatLimit
 * @return {string}
 */
/**
 * @param {string} s
 * @param {number} repeatLimit
 * @return {string}
 */
var repeatLimitedString = function(s, repeatLimit) {

    let freq = new Array(26).fill(0);
    for (let char of s) {
        freq[char.charCodeAt(0) - 97]++;
    }
    
    let result = [];
    let cur = 25; 
    
    while (cur >= 0) {
        if (freq[cur] === 0) {
            cur--;
            continue;
        }
        
        let use = Math.min(freq[cur], repeatLimit);
        for (let i = 0; i < use; i++) {
            result.push(String.fromCharCode(97 + cur));
        }
        freq[cur] -= use;

        if (freq[cur] > 0) {
            let next = cur - 1;

            while (next >= 0 && freq[next] === 0) {
                next--;
            }
            
            if (next < 0) {
                break;
            }
            
            result.push(String.fromCharCode(97 + next));
            freq[next]--;
        }
    }
    
    return result.join('');
};

