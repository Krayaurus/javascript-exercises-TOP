const sumAll = function(LOWER_BOUND, UPPER_BOUND) {
    if (LOWER_BOUND < 0 || UPPER_BOUND < 0) {
        return "ERROR";
    }
    if (typeof LOWER_BOUND != "number"|| typeof UPPER_BOUND != "number") {
        return "ERROR";
    }

    if (!Number.isInteger(LOWER_BOUND) || !Number.isInteger(UPPER_BOUND)) {
        return "ERROR";
    }

    if (LOWER_BOUND > UPPER_BOUND) {
        let temp = LOWER_BOUND;
        LOWER_BOUND = UPPER_BOUND;
        UPPER_BOUND = temp;
    }
    let total = 0;
    for (let i = LOWER_BOUND; i <= UPPER_BOUND; i++) {
        total += i;
    }
    return total;
};

// Do not edit below this line
module.exports = sumAll;
