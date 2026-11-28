function productExceptSelf(nums:number[]) {
  let n = nums.length;
  let leftProduct = 1;
  let arr:number[] = [];
    nums.forEach((num,i)=>{
      arr[i] = leftProduct;
      leftProduct = nums[i]* leftProduct
     });
     let rightProduct = 1;
     for(let i=n-1;i>=0;i--){
      arr[i] *= rightProduct; 
      rightProduct = nums[i]* rightProduct
     }

     return arr;
};

let nums = [1,2,3,4]
console.log(productExceptSelf(nums))