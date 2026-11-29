class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let n = nums.length;
        let low = 0;
        let high = n -1;
        let mid;

        while(high >= low){
            mid = low + Math.floor((high - low)/2);
            console.log(mid)

            if(nums[mid] === target)
            return mid;

            if(nums[mid] > target){
                high = mid - 1;
            }
            else
            low = mid +1;
        }
        return -1;
    }
}
