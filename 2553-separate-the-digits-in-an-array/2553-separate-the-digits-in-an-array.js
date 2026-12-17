/**
 * @param {number[]} nums
 * @return {number[]}
 */
var separateDigits = function (nums) {
    let res = [];

    for (const num of nums) {
        const str = String(num);
        for (const char of str) {
            res.push(Number(char));
        }
    }

    return res;
};