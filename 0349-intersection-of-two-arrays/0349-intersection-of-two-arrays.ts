function intersection(nums1: number[], nums2: number[]): number[] {
    let a = new Set(nums1);
    let b = new Set(nums2);
    let res = [];

    for (let e of a) {
        if (b.has(e)) {
            res.push(e)
        }
    }
    return res
};
