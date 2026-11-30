class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        // compare the mid value of matrix with the target ? 
        // see which row the target is located ?
        // perform normal binary search then ?
        let result = false;
        let row = matrix.length; 
        let col = matrix[0].length;

        let midRow;
        let highRow = row -1; 
        let lowRow = 0;


        if(target < matrix[0][0])
        return false;
        if(target > matrix[row - 1][col -1])
        return false;
        // get the correct row
        let r;
        while(highRow >= lowRow){
            midRow = lowRow + Math.floor((highRow - lowRow)/2) ;
            console.log(`midRow: ${midRow}`)
            if(matrix[midRow][0] <= target && matrix[midRow][col -1] >= target)
                r = midRow;

            if(matrix[midRow][0] > target){
                highRow = midRow -1;
            }else{
                lowRow = midRow +1;
            }
        }
        if(r == undefined) return false;
        console.log(`r: ${r}`)

        let c;
        let lowCol =0;
        let midCol;
        let highCol = col -1; 
        while(highCol >= lowCol){
            midCol = lowCol + Math.floor((highCol - lowCol)/2) ;
            console.log(`midCol: ${midCol}`)
            if(matrix[r][midCol] == target)
                c = matrix[r][midCol];

            if(matrix[r][midCol] > target){
                highCol = midCol -1;
            }else{
                lowCol = midCol +1;
            }
        }
        return c === target;
    }
}
