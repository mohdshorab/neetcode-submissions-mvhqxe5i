class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(t.length !== s.length) return false
        const map = new Map();
        for (let i = 0; i< s.length; i++){
            map.set(s[i], (map.get(s[i]) || 0) + 1)
        }
    
        for (let j = 0; j < t.length; j++){
            if(!map.get(t[j])){
                return false;
            }
            map.set( t[j], map.get(t[j]) - 1 );
        }
        console.log(map)
        return true;
    }
}
