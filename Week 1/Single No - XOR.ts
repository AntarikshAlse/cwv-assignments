/*
Given a non-empty array of integers `nums`, every element appears twice except for one. Find that single one. You must implement a solution with linear runtime complexity and use only constant extra space.

Example 1:

Input: nums = [2,2,1]

Output: 1

Example 2:

Input: nums = [4,1,2,1,2]

Output: 4

Example 3:

Input: nums = [1]

Output: 1

Constraints:

    •1 <= nums.length <= 3 * 10^4
    •-3 * 10^4 <= nums[i] <= 3 * 10^4
    •Each element appears twice except for one element which appears only once.

*/

function singleNumber(nums:number[]) {
    let result = 0;
    for (const num of nums) {
        result ^= num;
    }
  return result;
}

// let nums = [2,2,1]
 let  nums = [4,1,2,1,2]
// let nums = [1]

// Approach : hashmap -> n space , n memory , loop and store

/* XOR approach:
    Duplicates must cancel.
    Look for an operation where a value combined with itself becomes zero.
    Ensure zero does not affect the remaining value.
    Ensure order/grouping does not matter.
    XOR satisfies all of those requirements.
*/
console.log(singleNumber(nums))





