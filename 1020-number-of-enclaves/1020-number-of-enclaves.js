var numEnclaves = function (g) {
    let m = g.length;
    let n = g[0].length;
    
    let bparent = m * n; 
    let dsu = new UF(m * n + 1); 

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (g[i][j] === 1) {
                let key = i * n + j;
                
                if (i === 0 || j === 0 || i === m - 1 || j === n - 1) {
                    dsu.u(key, bparent);
                }
                
                if (j + 1 < n && g[i][j + 1] === 1) {
                    const rightKey = i * n + (j + 1);
                    dsu.u(key, rightKey);
                }
                
                if (i + 1 < m && g[i + 1][j] === 1) {
                    const belowKey = (i + 1) * n + j;
                    dsu.u(key, belowKey);
                }
            }
        }
    }

    let enclavesCount = 0;
    let boundaryRoot = dsu.f(bparent);

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (g[i][j] === 1) {
                let key = i * n + j;
                if (dsu.f(key) !== boundaryRoot) {
                    enclavesCount++;
                }
            }
        }
    }

    return enclavesCount;
};

class UF {
    constructor(n) {
        this.p = Array.from({ length: n }, (_, i) => i);
        this.s = new Array(n).fill(1);
    }

    f(a) {
        if (this.p[a] === a) return a;
        return this.p[a] = this.f(this.p[a]); 
    }

    u(a, b) {
        let r1 = this.f(a);
        let r2 = this.f(b);
        
        if (r1 === r2) return false;

        // Union by size
        if (this.s[r1] < this.s[r2]) {
            this.p[r1] = r2;
            this.s[r2] += this.s[r1];
        } else {
            this.p[r2] = r1;
            this.s[r1] += this.s[r2];
        }
        return true;
    }
}
