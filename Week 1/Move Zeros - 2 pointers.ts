function moveZeroes(nums: number[]) {
let n = nums.length;
let ptr1 = 0
// ----- or with 1 loop

for(let i=0;i<n;i++){
    if(nums[i]!=0){
        let temp = nums[ptr1];
        nums[ptr1] = nums[i];
        nums[i] = temp
        ptr1++
    }
}
}



// let nums = [0,1,0,3,12]
let nums = [4,0,-1,0,0,5];
//  let nums = [1,2,3]
//   let nums = [0];
// const nums = [-3,0,0,-3];
moveZeroes(nums)
console.log(nums);

/* 
Input: nums = [0,1,0,3,12]

Output: [1,3,12,0,0]

*/