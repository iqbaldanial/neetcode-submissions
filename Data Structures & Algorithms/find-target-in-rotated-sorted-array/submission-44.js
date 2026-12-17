class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        // has two sides
        // left side always bigger than the right ones
        // do the binary seacrh
        //get the mid and compare

        // let n = nums.length
        // let left = 0;
        // let right = n -1;

        //conditions
        // [3,4,5,6,1,2] target 1 when target is on the right side

        // [6,1,2,3,4,5] target 1 when target is on the left side
        
        //iqbal

        let n = nums.length;
        let left =0;
        let right = n -1;

        while(left <= right){
            let mid = left + Math.floor((right - left)/ 2);

            if(nums[mid] === target) return mid;
            if(nums[left] <= nums[mid]){  // left side is sorted
                // loop thru all and check if has target
                // check if the target is within the range sorted // if not, maybe right side
                if(nums[mid] > target && nums[left] <= target){
                    right = mid -1;
                }else{
                    left = mid +1;
                }
            }else{
                // check if the target is within the range sorted
                if(nums[mid] < target && nums[right] >= target){
                    left = mid +1
                }else{
                    right = mid -1;
                }
            }
        }
        return -1;


        // let n = nums.length
        // let left = 0;
        // let right = n -1;

        // while(right >= left){
        //     let mid = left + Math.floor((right -left)/2);
            
        //     if(nums[mid] === target) return mid;
        //     // search which side has the sorted side
        //     // [1,2,3,4,5,6] || [3,4,5,6,1,2] || [5,6,1,2,3,4]
        //     if(nums[mid] >= nums[left]){   // [4,5,6,7,0,1,2] target = 0
        //         if(target >= nums[left] && target < nums[mid]){ // means the target is at the left side
        //             right = mid -1;
        //         }else{ // byright , the target must be in the right side
        //             left = mid + 1 ; // [1,2] target = 1
        //         }
        //     }
        //     else // sorted side is on the right
        //     {
        //         if(nums[right] >= target && target > nums[mid]) // means the target is at the right side
        //         {
        //             left = mid +1;
        //         }else{
        //             right = mid -1;
        //         }
        //     }
        // }
        // return -1;
    }
}
