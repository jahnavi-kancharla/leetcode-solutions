/**
 * @param {number[][]} grid1
 * @param {number[][]} grid2
 * @return {number}
 */
var countSubIslands = function (g1, g2) {
    let m = g1.length
    let n = g1[0].length
    let dsu = new UfDsu(m * n);

    // Step 1: Union adjacent land cells in g2 to find all g2 islands
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (g2[i][j] === 1) {
                let key = i * n + j;
                if (j + 1 < n && g2[i][j + 1] === 1) {
                    const rightKey = i * n + (j + 1);
                    dsu.u(key, rightKey);
                }
                if (i + 1 < m && g2[i + 1][j] === 1) {
                    const belowKey = (i + 1) * n + j;
                    dsu.u(key, belowKey);
                }
            }
        }
    }

    // Map to track if a g2 island (identified by its root) is a valid sub-island
    let islandValidity = new Map();

    // Step 2: Validate each land cell of g2 against g1
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (g2[i][j] === 1) {
                let key = i * n + j;
                let root = dsu.f(key);

                if (!islandValidity.has(root)) {
                    islandValidity.set(root, true);
                }

                // If g1 has water (0) here, this entire g2 island is disqualified
                if (g1[i][j] === 0) {
                    islandValidity.set(root, false);
                }
            }
        }
    }

    // Step 3: Count how many unique islands in g2 are completely valid
    let subIslandCount = 0;
    for (let isValid of islandValidity.values()) {
        if (isValid) {
            subIslandCount++;
        }
    }

    return subIslandCount;
};
class UfDsu {
    p;
    s;

    constructor(n) {
        this.p = Array.from({ length: n }, (_, i) => i)
        this.s = new Array(n).fill(1)
    }

    f(a) {
        if (this.p[a] === a) return a;
        return this.p[a] = this.f(this.p[a]);
    }

    u(a, b) {
        let { p, s } = this

        let r1 = this.f(a)
        let r2 = this.f(b)
        if (r1 === r2) return false

        if (s[r1] < s[r2]) {
            p[r1] = r2;
            s[r2] += s[r1];
        } else {
            p[r2] = r1;
            s[r1] += s[r2];
        }

        return true
    }
}