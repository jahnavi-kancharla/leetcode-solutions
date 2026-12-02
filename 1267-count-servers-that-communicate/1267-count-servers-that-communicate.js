var countServers = function (g) {
    let m = g.length
    let n = g[0].length

    let N = m * n
    let uf = new Uf_Dsu(N)

    for (let i = 0; i < m; i++) {
        let done = 0
        for (let j = 0; j < n; j++) {
            // i,j
            if (g[i][j] === 1) {
                let key1 = i * n + j

                // right
                for (let jj = j + 1; jj < n; jj++) {
                    if (g[i][jj] === 1) {
                        let key2 = i * n + jj
                        uf.u(key1, key2)
                    }
                }

                // below
                for (let ii = i + 1; ii < m; ii++) {
                    if (g[ii][j] === 1) {
                        let key2 = ii * n + j
                        uf.u(key1, key2)
                    }
                }
            }
        }
    }

    return uf.inAGroup.filter(e => e === 1).length
};

class Uf_Dsu {
    p;
    s;

    constructor(n) {
        this.p = Array.from({ length: n }, (_, i) => i)
        this.s = new Array(n).fill(1)
        this.inAGroup = new Array(n).fill(0)
    }

    f(a) {
        let { p } = this
        if (p[a] === a) return a

        let r = this.f(p[a])
        return p[a] = this.f(p[a])
    }

    u(a, b) {
        let { p, s, inAGroup } = this

        let r1 = this.f(a)
        let r2 = this.f(b)
        if (r1 === r2) return false

        inAGroup[a] = inAGroup[b] = 1

        if (s[r1] < s[r2]) {
            [b, a] = [a, b]
            [r2, r1] = [r1, r2]
        }
        else {
            // s[r1] is bigger
            p[r2] = r1
            s[r1] += s[r2]
            s[r2] = 1
        }
        return true
    }
}
