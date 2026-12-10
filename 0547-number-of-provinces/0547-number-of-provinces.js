var findCircleNum = function (g) {
    let n = g.length;//n cities
    let dsu = new UfDsu(n);

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {//since I is connected to i
            if (g[i][j] === 1) {
                dsu.u(i, j);   // i and  j are connected
            }
        }
    }
    // console.log(dsu)
    // console.log(dsu.getGroupCount())
    return dsu.getGroupCount()

};

class UfDsu {
    p;
    s;
    ct;
    constructor(n) {
        this.p = Array.from({ length: n }, (_, i) => i)
        this.s = new Array(n).fill(1)
        this.ct = n
        // console.log(this.ct)
    }

    f(a) {
        if (this.p[a] === a) return a;
        return this.p[a] = this.f(this.p[a]);
    }

    u(a, b) {
        let { p, s, ct } = this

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
        // console.log(ct)
        this.ct = --ct

        return true
    }

    getGroupCount() {
        return this.ct;
    }
}

var findCircleNum2222 = function (g) {
    let n = g.length;
    let dsu = new UfDsu(n);

    for (let u = 0; u < n; u++) {
        for (let v = 0; v < n; v++) {
            if (g[u][v] === 1) {
                dsu.u(u, v);
            }
        }
    }


    return dsu.ct
    // return dsu.getGroupCount()
};

class UfDsu222222222 {
    p;
    s;
    ct;

    constructor(n) {
        this.p = Array.from({ length: n }, (_, i) => i)
        this.s = new Array(n).fill(1)
        this.ct = n
        // console.log(this.ct)
    }

    f(a) {
        if (this.p[a] === a) return a;
        return this.p[a] = this.f(this.p[a]);
    }

    u(a, b) {
        let { p, s, ct } = this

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

        // console.log(ct)
        this.ct--

        return true
    }

    refreshParents() {
        for (let u = 0; u < n; u++) {
            this.f(u)
        }
    }

    getGroupCount() {
        return ct
    }
}
