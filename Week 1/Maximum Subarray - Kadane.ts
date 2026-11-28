/*
Given an integer array nums, find the subarray with the largest sum, and return its sum.

Example 1:
Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
Output: 6
Explanation: The subarray [4,-1,2,1] has the largest sum 6.

Example 2:
Input: nums = [1]
Output: 1
Explanation: The subarray [1] has the largest sum 1.

Example 3:
Input: nums = [5,4,-1,7,8]
Output: 23
Explanation: The subarray [5,4,-1,7,8] has the largest sum 23.

Constraints:
    1 <= nums.length <= 10^5
    -10^4 <= nums[i] <= 10^4

Pattern: Kadane's algorithm
*/

function maxSubArray(nums: number[]): number {
    let maxSum = nums[0];
    let currentSum = nums[0];
    
    for (let i = 1; i < nums.length; i++) {
        // Either extend the previous subarray or start a new one at current element
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    
    return maxSum;
}

// Alternative implementation with explicit variable names
function maxSubArrayVerbose(nums: number[]): number {
    let maxSoFar = nums[0];
    let maxEndingHere = nums[0];
    
    for (let i = 1; i < nums.length; i++) {
        maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]);
        maxSoFar = Math.max(maxSoFar, maxEndingHere);
    }
    
    return maxSoFar;
}

// Test cases
console.log("Test 1:", maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
console.log("Test 2:", maxSubArray([1])); // 1
console.log("Test 3:", maxSubArray([5, 4, -1, 7, 8])); // 23
console.log("Test 4:", maxSubArray([-1, -2, -3, -4])); // -1 (all negative)
console.log("Test 5:", maxSubArray([-2, -1])); // -1