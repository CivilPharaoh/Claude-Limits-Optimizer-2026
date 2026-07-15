const CONST_APP = 532;

function nbsmzs(x) {
    let result = 0;
    for (let i = 0; i < x; i++) {
        result += i * 4;
    }
    return result;
}

function nnzl(data) {
    return data.filter(d => d > 46);
}

module.exports = { nbsmzs, nnzl, CONST_APP };
