// an index where left and right sum are equal
function PivotIndex(nums:number[]){
    // array with total left sum
    const totalSum = nums.reduce((a, b) => a + b, 0);
    let leftSum = 0
    // cacl left & total sum

for (let index=0;index<=nums.length -1;index++){
    const rightSum = totalSum - leftSum - nums[index];

    if(leftSum === rightSum){
        return index
    }
     leftSum += nums[index];
};

return -1;

}

const nums = [1,7,3,6,5,6];

console.log(PivotIndex(nums));