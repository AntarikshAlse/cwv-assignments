/*
Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that is missing from the array.

Example 1:
Input: nums = [3,0,1]
Output: 2
Explanation: n = 3 since there are 3 numbers, so all numbers are in the range [0,3]. 2 is the missing number from the range since it does not appear in nums.

Example 2:
Input: nums = [0,1]
Output: 2
Explanation: n = 2 since there are 2 numbers, so all numbers are in the range [0,2]. 2 is the missing number from the range since it does not appear in nums.

Example 3:
Input: nums = [9,6,4,2,3,5,7,0,1]
Output: 8
Explanation: n = 9 since there are 9 numbers, so all numbers are in the range [0,9]. 8 is the missing number from the range since it does not appear in nums.

Constraints:
    n == nums.length
    1 <= n <= 10^4
    0 <= nums[i] <= n
    All the numbers of nums are unique.

Follow up: Could you implement a solution using only O(1) extra space complexity and O(n) runtime complexity?

Pattern: Math sum or XOR
*/

// Approach 1: Mathematical sum formula
// Sum of 0 to n = n * (n + 1) / 2
// Missing number = expectedSum - actualSum
function missingNumberSum(nums: number[]): number {
    const n = nums.length;
    const expectedSum = n * (n + 1) / 2;
    const actualSum = nums.reduce((sum, num) => sum + num, 0);
    return expectedSum - actualSum;
}

// Approach 2: XOR approach
// XOR all indices and all numbers - missing number remains
// Because: a ^ a = 0, a ^ 0 = a, XOR is commutative and associative
function missingNumberXOR(nums: number[]): number {
    let result = nums.length; // Start with n (the missing index)
    
    for (let i = 0; i < nums.length; i++) {
        result ^= i ^ nums[i];
    }
    
    return result;
}

// Approach 3: XOR all range numbers and array numbers
function missingNumberXOR2(nums: number[]): number {
    let xorAll = 0;
    let xorArray = 0;
    
    // XOR all numbers from 0 to n
    for (let i = 0; i <= nums.length; i++) {
        xorAll ^= i;
    }
    
    // XOR all numbers in array
    for (const num of nums) {
        xorArray ^= num;
    }
    
    return xorAll ^ xorArray;
}

// Test cases
console.log("=== Sum Approach ===");
console.log("Test 1:", missingNumberSum([3, 0, 1])); // 2
console.log("Test 2:", missingNumberSum([0, 1])); // 2
console.log("Test 3:", missingNumberSum([9, 6, 4, 2, 3, 5, 7, 0, 1])); // 8
console.log("Test 4:", missingNumberSum([0])); // 1
console.log("Test 5:", missingNumberSum([1])); // 0

console.log("\n=== XOR Approach ===");
console.log("Test 1:", missingNumberXOR([3, 0, 1])); // 2
console.log("Test 2:", missingNumberXOR([0, 1])); // 2
console.log("Test 3:", missingNumberXOR([9, 6, 4, 2, 3, 5, 7, 0, 1])); // 8
console.log("Test 4:", missingNumberXOR([0])); // 1
console.log("Test 5:", missingNumberXOR([1])); // 0