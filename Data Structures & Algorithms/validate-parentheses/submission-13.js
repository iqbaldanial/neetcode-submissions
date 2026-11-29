class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        // use stack
        // if meet the opening parentheses, push the closing ones
        // if meet closing ones, try pop from the stack and check if this is the same
        // if not return false;


        const arr = s.split('');
        const n = arr.length;
        let stack = [];

        if(n <2) return false;
        for(let i=0;i <n;i++){
            switch(arr[i]){
                case "(":
                    stack.push(")");
                    break;
                case "{":
                    stack.push("}");
                    break;
                case "[":
                    stack.push("]");
                    break;
                case ")":
                    if(stack.pop() != ")"){
                        return false;
                    }
                    break;
                case "}":
                    if(stack.pop() != "}"){
                        return false;
                    }
                    break;
                case "]":
                    if(stack.pop() != "]"){
                        return false;
                    }
                    break;
            }
        }
        if(stack.length != 0) return false;
        return true;
    }
}
