/*
Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.

Example 1:
Input: nums = [1,2,3,4,5,6,7], k = 3
Output: [5,6,7,1,2,3,4]
Explanation:
rotate 1 steps to the right: [7,1,2,3,4,5,6]
rotate 2 steps to the right: [6,7,1,2,3,4,5]
rotate 3 steps to the right: [5,6,7,1,2,3,4]

Example 2:
Input: nums = [-1,-100,3,99], k = 2
Output: [3,99,-1,-100]
Explanation:
rotate 1 steps to the right: [99,-1,-100,3]
rotate 2 steps to the right: [3,99,-1,-100]

Constraints:
    1 <= nums.length <= 10^5
    -2^31 <= nums[i] <= 2^31 - 1
    0 <= k <= 10^5

Follow up:
    Try to come up with as many solutions as you can. There are at least three different ways to solve this problem.
    Could you do it in-place with O(1) extra space?

Pattern: Reversal trick (3 reverses)
*/

function rotate(nums: number[], k: number): void {
    const n = nums.length;
    k = k % n; // Handle k > n
    
    if (k === 0) return;
    
    // Helper function to reverse array in place
    const reverse = (start: number, end: number): void => {
        while (start < end) {
            [nums[start], nums[end]] = [nums[end], nums[start]];
            start++;
            end--;
        }
    };
    
    // Step 1: Reverse entire array
    reverse(0, n - 1);
    // Step 2: Reverse first k elements
    reverse(0, k - 1);
    // Step 3: Reverse remaining n-k elements
    reverse(k, n - 1);
}

// Alternative: Using extra space (O(n) space)
function rotateWithExtraSpace(nums: number[], k: number): void {
    const n = nums.length;
    k = k % n;
    
    if (k === 0) return;
    
    const rotated = new Array(n);
    
    for (let i = 0; i < n; i++) {
        rotated[(i + k) % n] = nums[i];
    }
    
    // Copy back to original array
    for (let i = 0; i < n; i++) {
        nums[i] = rotated[i];
    }
}

// Test cases
const test1 = [1, 2, 3, 4, 5, 6, 7];
rotate(test1, 3);
console.log("Test 1:", test1); // [5, 6, 7, 1, 2, 3, 4]

const test2 = [-1, -100, 3, 99];
rotate(test2, 2);
console.log("Test 2:", test2); // [3, 99, -1, -100]

const test3 = [1, 2];
rotate(test3, 3);
console.log("Test 3:", test3); // [2, 1]

const test4 = [1];
rotate(test4, 100);
console.log("Test 4:", test4); // [1]

const test5 = [1, 2, 3, 4, 5];
rotate(test5, 0);
console.log("Test 5:", test5); // [1, 2, 3, 4, 5]

const test6 = [1, 2, 3, 4, 5, 6];
rotate(test6, 6);
console.log("Test 6:", test6); // [1, 2, 3, 4, 5, 6]