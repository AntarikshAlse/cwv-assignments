const maxConsecutiveOnes = (nums:number[]):number =>{
    let count = 0; 
    let maxSoFar = 0; 
    nums.forEach((num)=>{
        if(num ===1){
            count++;
            maxSoFar = Math.max(count, maxSoFar);
        }else{
            count = 0
        }
    })
    return maxSoFar
};

const nums = [1,1,1,1];
const nums2 = [1,0,1,1];
const nums3 = [1,1,1,0];
const nums4 = [0,0,0,0];

console.log(maxConsecutiveOnes(nums));
console.log(maxConsecutiveOnes(nums2));
console.log(maxConsecutiveOnes(nums3));
console.log(maxConsecutiveOnes(nums4));