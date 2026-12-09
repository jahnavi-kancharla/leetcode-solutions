/**freq$0
 * @param {string} s
 * @return {string}
 */
var frequencySort = function (s) {
    let freq = new Map();
    for (let char of s) {
        freq.set(char, (freq.get(char) || 0) + 1);
    }

    // console.log(freq)
    let pq = new Heap_((a, b) => b[1] - a[1], [...freq.entries()]);
    // console.log([...freq.entries()])

    let res = "";
    while (!pq.isEmpty()) {
        const [char, count] = pq.dequeue();
        for (let i = 0; i < count; i++) {
            res += char;
        }
    }

    return res;
};


class Heap_ {
    a = [];
    len = 0
    compare;

    // Usage
    // let pq = new Heap_((a, b) => a - b, amounts)
    // let pq = new Heap_((a, b) => b - a, amounts)
    // while (!pq.isEmpty()) {
    // 		pq.enqueue(y)
    // 		let x = pq.dequeue()

    size() {
        return this.len
    }

    isEmpty() {
        return this.size() === 0
    }

    top() {
        return this.a[0]
    }

    constructor(_compare = (a, b) => a - b, a) {
        this.compare = _compare

        for (let e of a) {

            this.enqueue(e)

        }
    }


    l(i) {
        return 2 * i + 1
    }

    r(i) {
        return 2 * i + 2
    }

    p(i) {
        return Math.trunc((i - 1) / 2)
    }

    heapifyUp(i = this.len - 1) {
        if (i === 0) return

        let { a } = this
        let pi = this.p(i)

        if (this.compare(a[i], a[pi]) < 0) {
            [a[i], a[pi]] = [a[pi], a[i]]
            i = pi
            this.heapifyUp(i)
        }
    }

    enqueue(e) {
        let { a } = this

        a[this.len] = e
        this.len++

        this.heapifyUp()

        return this
    }

    heapifyDown(i = 0) {
        if (i === (this.len - 1)) return

        let { a } = this
        let li = this.l(i)
        let ri = this.r(i)

        let iSmallest = i
        if (li < this.len &&
            this.compare(a[li], a[iSmallest]) < 0) {
            iSmallest = li
        }
        if (ri < this.len &&
            this.compare(a[ri], a[iSmallest]) < 0) {
            iSmallest = ri
        }

        if (iSmallest !== i) {
            [a[iSmallest], a[i]] = [a[i], a[iSmallest]]
            i = iSmallest
            this.heapifyDown(i)
        }
    }

    dequeue() {
        if (this.len === 0) return

        let { a } = this

        let r = a[0]
        a[0] = a[this.len - 1]
        a[this.len - 1] = null
        this.len--

        this.heapifyDown()

        return r
    }



}
