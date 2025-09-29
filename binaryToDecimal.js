/**
 * Decimal to Binary algorithm
 * 
 * author: Aleksandrs Jurjevs
 */

const binary = '101100';

function binaryToDecimal(binary) {
    let decimal = 0;   

    for (let i = 0; i < binary.length; i++) {
        decimal += Number(binary[binary.length - 1 - i]) * Math.pow(2, i); 
    }

    return decimal;
}

console.log(binaryToDecimal(binary));

// 1 * 2^0 = 1
// 1 * 2^1 = 2
// 1 * 2^2 = 4
// 1 * 2^3 = 8
// 1 * 2^4 = 16
// 1 * 2^5 = 32
// 1 * 2^6 = 64
// 0 * 2^7 = 0 * 128 = 0

// 64 + 32 + 16 + 8 + 4 + 2 + 1 = 127