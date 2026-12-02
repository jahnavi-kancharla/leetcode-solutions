/**
 * @param {number[][]} g
 * @return {number}
 */
var maxAreaOfIsland = function (g) {
    let m = g.length
    let n = g[0].length

    let N = m * n
    console.log(N)
    let uf = new Uf_Dsu(N)
    let hasland = false;


    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            // i,j
            if (g[i][j] === 1) {
                hasland = true;
                let key = i * n + j
                console.log("key", key)

                if (j + 1 < n && g[i][j + 1] === 1) {
                    const rightKey = i * n + (j + 1);
                    uf.u(key, rightKey);
                }

                if (i + 1 < m && g[i + 1][j] === 1) {
                    const belowKey = (i + 1) * n + j;
                    uf.u(key, belowKey);
                }
            }
        }
    }

    return hasland ? uf.getMaxSize() : 0;
};

class Uf_Dsu {
    p;
    s;

    constructor(n) {
        this.p = Array.from({ length: n }, (_, i) => i)
        this.s = new Array(n).fill(1)
        this.mA = 1;
    }

    f(a) {
        let { p } = this
        if (p[a] === a) return a

        let r = this.f(p[a])
        return p[a] = this.f(p[a])
    }

    u(a, b) {
        let { p, s, mA } = this

        let r1 = this.f(a)
        let r2 = this.f(b)
        if (r1 === r2) return false

        if (s[r1] < s[r2]) {
            [b, a] = [a, b]
            [r2, r1] = [r1, r2]
            this.mA = Math.max(this.mA, this.s[r2])
        }

        // s[r1] is bigger
        p[r2] = r1
        s[r1] += s[r2]
        this.mA = Math.max(this.mA, this.s[r1])


        console.log("p", this.p, "  s", this.s, "  mA", this.mA)

        return true
    }

    getMaxSize() {
        return this.mA;
    }
}
