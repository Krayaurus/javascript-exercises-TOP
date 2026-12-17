const repeatString = function(inString, numberOfRepeats) {
    if (inString === undefined || numberOfRepeats === undefined || numberOfRepeats < 0) {
        return "ERROR";
    }
    let outString = "";
    for (let i = 0; i < numberOfRepeats; i++) {
        outString += inString;
    }
    return outString;
};

// Do not edit below this line
module.exports = repeatString;
