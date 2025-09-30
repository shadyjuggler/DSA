/*
 * Binary to hexadecimal conversion function
 * 
 * author: Aleksandrs Jurjevs
 */

function binaryToHexadecimal(binary) {
    const hexMap = {
        '0000': '0', '0001': '1', '0010': '2', '0011': '3', 
        '0100': '4', '0101': '5', '0110': '6', '0111': '7', 
        '1000': '8', '1001': '9', '1010': 'A', '1011': 'B', 
        '1100': 'C', '1101': 'D', '1110': 'E', '1111': 'F'
    };

    let hexadecimal = '';
    let fourBitChunk = [];

    if (!binary.length) {
        hexadecimal = '0';
    }

    for (let i = 0; i < binary.length; i++) {
        fourBitChunk.unshift(binary[binary.length - 1 - i]);

        if (i === binary.length - 1) {
            if (fourBitChunk.every(bit => bit === '0')) {
                // Prevent leading zero
                break;
            }

            const extraZero = binary.length >= 4 ? binary.length % 4 : 4 - binary.length;
            fourBitChunk = [...'0'.repeat(extraZero).split(''), ...fourBitChunk];
        }

        if (fourBitChunk.length === 4) {
            hexadecimal = hexMap[fourBitChunk.join('')] + hexadecimal;
            fourBitChunk = [];
        }
    }

    return '0x' + hexadecimal;
}

// 111101(2) 61(10) 0x3D(16) 
console.log(binaryToHexadecimal('111101'));