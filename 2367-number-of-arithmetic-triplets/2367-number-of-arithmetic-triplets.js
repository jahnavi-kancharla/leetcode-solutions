/**
 * @param {number[]} nums
 * @param {number} diff
 * @return {number}
 */
var arithmeticTriplets = function (nums, diff) {
    const seen = new Set(nums);
    let ct = 0;

    for (const x of nums) {
        if (seen.has(x + diff) && seen.has(x + 2 * diff)) {
            ct++;
        }
    }

    return ct;
};