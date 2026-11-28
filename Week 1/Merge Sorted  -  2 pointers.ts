
function merge(nums1, m, nums2, n) {
  let totallen = m + n - 1;
  let i = m - 1; // num1 ptr
  let j = n - 1; // num2 ptr
  while (j >= 0) {
    // check ends for greater value and place at end of nums1
    if (nums1[i] > nums2[j]) {
      // place nums1[i] @ end
      nums1[totallen] = nums1[i]
      i--
    } else {
      nums1[totallen] = nums2[j]
      j--
    }
    totallen--

  }
}
const nums1 = [1, 2, 3, 0, 0, 0];
const nums2 = [2,5,6]

merge(nums1, 3, nums2, 3)
console.log(nums1)