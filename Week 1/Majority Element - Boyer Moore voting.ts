function majorityElement(nums: number[]) {
    let candidate = null;
    let count = 0;
    for (const num of nums) {
        if (count === 0) candidate = num;
        count += num === candidate ? 1 : -1;
    }

    // Pass 2: Verify candidate  -  for cases like [1,2,3] , [2,2,1,1,3,3]
    let freq = 0;
    for (const item of nums) {
        if (item === candidate) freq++;
    }
    // Appearing more than half of the times then its majority
  return freq > Math.floor(nums.length / 2) ? candidate : null;
}

let nums = [2,2,1,1,1,2,2];

console.log(majorityElement(nums))



/* Example 1:

Input: nums = [3,2,3]

Output: 3

Example 2:

Input: nums = [2,2,1,1,1,2,2]

Output: 2 */