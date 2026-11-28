/**
 * @param {number[]} nums
 * @return {number}
 */


let thirdMax = (nums: number[]) => {
    let first = -Infinity;
    let second = -Infinity;
    let third = -Infinity;

    for (const num of nums) {
        // Skip duplicates so identical numbers don't take multiple slots
        if (num === first || num === second || num === third) {
            continue;
        }

        if (num > first) {
            third = second;
            second = first;
            first = num;
        } else if (num > second) {
            third = second;
            second = num;
        } else if (num > third) {
            third = num;
        }
    }

    // If third was never updated, fewer than 3 distinct numbers exist
    return third === -Infinity ? first : third;
};


const nums = [1,1,2,3];
const nums2 = [1,2,2,2];
const nums3 = [2,2,2,3];

console.log(thirdMax(nums))
console.log(thirdMax(nums2))
console.log(thirdMax(nums3))