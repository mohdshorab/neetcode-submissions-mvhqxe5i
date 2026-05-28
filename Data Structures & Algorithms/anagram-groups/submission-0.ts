class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        if(strs.length === 1 || strs.length === 0) return [strs];
        const arr = [];
        for(let i =0; i< strs.length; i++){
            arr.push([strs[i]]);
            const baseStr = strs[i].split('').sort().join('');        
            for (let j = i + 1; j < strs.length; j++) {
                const newStr = strs[j].split('').sort().join('');
            
                if (baseStr === newStr) {
                    arr[arr.length - 1].push(strs[j]); 
                    strs.splice(j, 1);
                    j--; 
                }
            }
        }
        return arr;

    }
}
