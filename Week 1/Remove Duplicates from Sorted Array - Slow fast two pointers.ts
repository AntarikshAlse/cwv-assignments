/*
Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Then return the number of unique elements in nums.

Consider the number of unique elements of nums to be k, to get accepted, you need to do the following things:
    Change the array nums such that the first k elements of nums contain the unique elements in the order they were present in nums initially. The remaining elements of nums are not important as well as the size of nums.
    Return k.

Example 1:
Input: nums = [1,1,2]
Output: 2, nums = [1,2,_]
Explanation: Your function should return k = 2, with the first two elements of nums being 1 and 2 respectively.
It does not matter what you leave beyond the returned k (hence they are underscores).

Example 2:
Input: nums = [0,0,1,1,1,2,2,3,3,4]
Output: 5, nums = [0,1,2,3,4,_,_,_,_,_]
Explanation: Your function should return k = 5, with the first five elements of nums being 0, 1, 2, 3, and 4 respectively.
It does not matter what you leave beyond the returned k (hence they are underscores).

Constraints:
    1 <= nums.length <= 3 * 10^4
    -100 <= nums[i] <= 100
    nums is sorted in non-decreasing order.

Pattern: Slow/fast two pointers
*/

function removeDuplicates(nums: number[]): number {
    if (nums.length === 0) return 0;
    
    // slow pointer: position to place next unique element
    // fast pointer: scans through the array
    let slow = 1;
    
    for (let fast = 1; fast < nums.length; fast++) {
        // If current element is different from previous, it's unique
        if (nums[fast] !== nums[fast - 1]) {
            nums[slow] = nums[fast];
            slow++;
        }
    }
    
    return slow;
}

// Alternative implementation with explicit variable names
function removeDuplicatesVerbose(nums: number[]): number {
    if (nums.length <= 1) return nums.length;
    
    let writeIndex = 1; // slow pointer - where to write next unique value
    
    for (let readIndex = 1; readIndex < nums.length; readIndex++) { // fast pointer
        if (nums[readIndex] !== nums[readIndex - 1]) {
            nums[writeIndex] = nums[readIndex];
            writeIndex++;
        }
    }
    
    return writeIndex;
}

// Test cases
const test1 = [1, 1, 2];
const k1 = removeDuplicates(test1);
console.log("Test 1:", k1, test1.slice(0, k1)); // 2, [1, 2]

const test2 = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
const k2 = removeDuplicates(test2);
console.log("Test 2:", k2, test2.slice(0, k2)); // 5, [0, 1, 2, 3, 4]

const test3 = [1, 1, 1, 1, 1];
const k3 = removeDuplicates(test3);
console.log("Test 3:", k3, test3.slice(0, k3)); // 1, [1]

const test4 = [1, 2, 3, 4, 5];
const k4 = removeDuplicates(test4);
console.log("Test 4:", k4, test4.slice(0, k4)); // 5, [1, 2, 3, 4, 5]

const test5 = [-1, 0, 0, 0, 3, 3];
const k5 = removeDuplicates(test5);
console.log("Test 5:", k5, test5.slice(0, k5)); // 3, [-1, 0, 3]