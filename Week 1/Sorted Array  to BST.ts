/**
 * Tree node shape: { val: number, left: TreeNode | null, right: TreeNode | null }
 */
class TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function sortedArrayToBST(nums: number[]) {

    function buildTree(left: number, right: number) {

        // Step 4: Stop when no elements remain
        if (left > right) {
            return null;
        }

        // Step 1: Find the middle element
        let mid = Math.floor((left + right) / 2);

        // Step 2: Create the current root
        let root = new TreeNode(nums[mid]);

        // Step 3: Build left and right subtrees
        root.left = buildTree(left, mid - 1);
        root.right = buildTree(mid + 1, right);

        return root;
    }

    return buildTree(0, nums.length - 1);

}


/* 
Input: nums = [-10,-3,0,5,9]

Output: [0,-3,9,-10,null,5]
*/


const nums = [-10,-3,0,5,9]

const result = sortedArrayToBST(nums);

// Use null, 2 for pretty-printing the JSON structure
console.log(JSON.stringify(result, null, 2));