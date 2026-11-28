function plusOne(digits: number[]) {
  // Your code here
  for (let i = digits.length - 1; i >= 0; i--) {
        if (digits[i] + 1 !== 10) {
            digits[i] += 1;
            return digits;
        }
        digits[i] = 0;
        if (i === 0) {
            digits.unshift(1);
            return digits;
        }
  }    
}

/* Basic case

Input: plusOne([1, 2, 3])

Expected: [1,2,4]

No carry

Input: plusOne([4, 3, 2, 1])

Expected: [4,3,2,2]

Single nine

Input: plusOne([9])

Expected: [1,0]

All nines

Input: plusOne([9, 9, 9])

Expected: [1,0,0,0]

Zero

Input: plusOne([0])

Expected: [1]

Carry chain

Input: plusOne([1, 9, 9])

Expected: [2,0,0] */

// const digits  = [1, 2, 3]
const digits  = [9,9]
plusOne(digits)
console.log(digits)