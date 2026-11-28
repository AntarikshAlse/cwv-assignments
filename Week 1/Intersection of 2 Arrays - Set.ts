/* 
Given two integer arrays `nums1` and `nums2`, return an array of their intersection. Each element in the result must be unique, and you may return the result in any order (any order is accepted — the tests sort your output before comparing).

Example 1:
Input: nums1 = [1,2,2,1], nums2 = [2,2]
Output: [2]

Example 2:
Input: nums1 = [4,9,5], nums2 = [9,4,9,8,4]
Output: [9,4] / [4,9]

*/


function intersection(nums1: number[], nums2: number[]) {
  // Your code here
//make set of 1 array
  let numsTwoSet = new Set(nums2);
  let resultSet: Set<number> = new Set([]);
  // check 1 with 2
  for(const num of nums1){
    if(numsTwoSet.has(num)){
      resultSet.add(num);
    }
  }
  // convert back to array
  return [...resultSet]
}

// element result must be unique - set 
// set over hashmap - unique & o1 lookup, no extra storage required

console.log(intersection([1,2,2,1],[1,2]))


