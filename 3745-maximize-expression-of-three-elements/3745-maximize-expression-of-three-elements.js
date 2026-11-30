var maximizeExpressionOfThree = function (nums) {
    nums.sort((a, b) => a - b)

    return nums.at(-1) + nums.at(-2) - nums[0]
};
