function thirdMax(nums: number[]): number {

    let s = new Set(nums);
    let arr = [...s]
    arr.sort((a, b) => b - a);
    // console.log(arr[2])
    
    if (arr[2] !== undefined) {
        return arr[2]
    } else {
        return arr[0]
    }
    return arr[0]

};
