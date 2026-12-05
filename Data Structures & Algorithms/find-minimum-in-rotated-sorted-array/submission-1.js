class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        //hints:
        // there are two sides, right and left
        // left side always > right side
        // [3,4,5,6,1,2]
        // [1,2]

        // binary search
        // take mid 
        // compare left and right
        // check the right one first bcs by right if the right is < mid , the smallest is on the right side

        let n = nums.length;
        let high = n -1;
        let low = 0;

        while(high > low){
            let mid = low + Math.floor((high - low)/2);
            console.log(`mid : ${mid}`)

            if(nums[mid] > nums[high]){
                low = mid + 1;
            }
            else if(nums[mid] <= nums[high]){
                high = mid;
            }
            // else if (nums[high] === nums[low])
            // return nums[low]
        }
        return nums[low]
    }
}
