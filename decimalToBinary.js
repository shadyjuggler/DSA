/**
 * Decimal to Binary algorithm
 * 
 * author: Aleksandrs Jurjevs
 */

const number = 1;

function decimalToBinary(decimal) {
  let binary = '';

  while (decimal > 0) {
    if (decimal % 2 === 0) {
      binary = 0 + binary;
    } else {
      binary = 1 + binary;
    }

    decimal = Math.floor(decimal / 2);
  }

  return binary;
}

console.log(decimalToBinary(number));


// 127 / 2 = 63.5 1
// 63 / 2 = 31.5  1
// 31 / 2 = 15.5  1
// 15 / 2 = 7.5   1
// 7 / 2 = 3.5    1
// 3 / 2 = 1.5    1
// 1 / 2 = 0.5    1
// 0 / 2 = 0      0

// 128 / 2 = 64   0
// 64 / 2  = 32   0
// 32 / 2 = 16    0
// 16 / 2  = 8    0
// 8 / 2 = 4      0
// 4 / 2 = 2      0
// 2 / 2 = 1      0
// 1 / 2 = 0.5    1