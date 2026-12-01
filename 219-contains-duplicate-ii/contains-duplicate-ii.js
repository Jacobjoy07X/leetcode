/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function(nums, k) {
    const a = new Set();
    for (let i = 0; i < nums.length; i++) {
        if (a.has(nums[i])) return true;
        a.add(nums[i]);

        if (a.size > k) {
            a.delete(nums[i - k]);
        }
    }

    return false;
};