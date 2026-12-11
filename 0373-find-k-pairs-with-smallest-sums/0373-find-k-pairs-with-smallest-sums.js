var kSmallestPairs = function (list1, list2, k) {
    let MAX_LEN = 10 ** 5
    let m = list1.length;
    let n = list2.length;
    // total possible combinations m rows x n cols

    let pq = new PriorityQueue((a, b) => a[0] - b[0]);
    let set = new Set();

    // start with 0,0
    let i = 0;
    let j = 0;
    pq.enqueue([list1[i] + list2[j], i, j]);
    let key = MAX_LEN * i + j;
    set.add(key);

    let res = [];
    while (k-- && pq.size) {
        let [sum, i, j] = pq.dequeue();
        res.push([list1[i], list2[j]]);

        // below of i,j
        key = MAX_LEN * (i + 1) + j;
        if (i + 1 < m && !set.has(key)) {
            pq.enqueue([list1[i + 1] + list2[j], i + 1, j]);
            set.add(key);
        }

        // right of i,j
        key = MAX_LEN * i + (j + 1);
        if (j + 1 < n && !set.has(key)) {
            pq.enqueue([list1[i] + list2[j + 1], i, j + 1]);
            set.add(key);
        }
    }

    return res;
};
