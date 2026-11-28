function SortedArraySquare(nums:number[]){
    const result:number[] = [];
    let left = 0;
    let right = nums.length - 1;

    for(let i=nums.length -1;i>=0;i--){
        if(nums[left]**2 > nums[right]**2){
            result[i] = nums[left]**2;
            left++
        }else{
            result[i] = nums[right]**2;
            right--
        }
    }

    return result
}

const nums = [-4,-1,0,3,10];

console.log(SortedArraySquare(nums))