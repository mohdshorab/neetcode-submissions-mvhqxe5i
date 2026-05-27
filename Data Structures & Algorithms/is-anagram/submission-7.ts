class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(s.length !== t.length) return false
        const newA = s.split('').sort().join('');
        const newB = t.split('').sort().join('');
        if(newA === newB){
            return true
        }
        return false
    }
}
