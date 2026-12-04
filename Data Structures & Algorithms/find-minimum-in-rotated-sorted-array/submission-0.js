class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        // binary needs to be in a sorted array
        // since it is in rotating in n times
        // how do we track ??

        nums.sort((a,b) => a - b);

        return nums[0];
    }
}
