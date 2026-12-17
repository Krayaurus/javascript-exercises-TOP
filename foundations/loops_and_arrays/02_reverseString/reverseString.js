const reverseString = function(inString) {
    outString = "";
    for (let i = (inString.length-1); i >= 0; i--) {
        outString += inString[i];
    }
    return outString;
};

// Do not edit below this line
module.exports = reverseString;
