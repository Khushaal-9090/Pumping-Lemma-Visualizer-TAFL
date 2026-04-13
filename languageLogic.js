const LANGUAGES = {
    anbn: {
        id: 'anbn',
        name: 'L = { aⁿbⁿ | n ≥ 0 }',
        isRegular: false,
        checkMembership: (w) => {
            if (w === "") return true;
            if (!w.match(/^a+b+$/)) return false;

            let countA = 0;
            let countB = 0;
            for (let char of w) {
                if (char === 'a') countA++;
                else if (char === 'b') countB++;
            }
            return countA === countB;
        },
        defaultString: 'aabb',
        defaultP: 2
    },
    palindrome: {
        id: 'palindrome',
        name: 'L = { w | w is a palindrome }',
        isRegular: false,
        checkMembership: (w) => {
            if (w === "") return true;
            return w === w.split('').reverse().join('');
        },
        defaultString: 'ababa',
        defaultP: 3
    },
    abstar: {
        id: 'abstar',
        name: 'L = { (ab)ⁿ | n ≥ 0 }',
        isRegular: true,
        checkMembership: (w) => {
            return w.match(/^(ab)*$/) !== null;
        },
        defaultString: 'ababab',
        defaultP: 2
    }
};

/**
 * Validates a given split against the pumping lemma conditions.
 * Cond 1: |y| > 0
 * Cond 2: |xy| <= p
 * @param {number} xLen - length of x
 * @param {number} yLen - length of y
 * @param {number} p - pumping length
 * @returns {object} { isValid, rules: { r1: boolean, r2: boolean } }
 */
function validateDecomposition(xLen, yLen, p) {
    const rule1 = yLen >= 1;
    const rule2 = (xLen + yLen) <= p;
    return {
        isValid: rule1 && rule2,
        rules: {
            r1: rule1,
            r2: rule2
        }
    };
}

function getDefaultSplit(w, p) {
    if (w.length === 0) return { x: 0, y: 0 };

    let xLen = p >= 2 && w.length >= 2 ? 1 : 0;
    let yLen = 1;

    if (xLen + yLen > p) {
        xLen = 0;
        yLen = Math.min(w.length, p);
    }

    return { xLen, yLen };
}

/**
 * Pumps the string with the given parts and repetition count i.
 * @param {string} x 
 * @param {string} y 
 * @param {string} z 
 * @param {number} i 
 */
function generatePumpedString(x, y, z, i) {
    return x + y.repeat(i) + z;
}

window.languageLogic = {
    LANGUAGES,
    validateDecomposition,
    getDefaultSplit,
    generatePumpedString
};
