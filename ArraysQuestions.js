/***********************
 * 1. TWO SUM PROBLEM
 * Given an array and a target,
 * return indices of two numbers whose sum = target
 ***********************/
function twoSum(nums, target) {
  const map = new Map(); // number -> index

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i]; // value we are looking for

    // if needed value already seen, we found the answer
    if (map.has(need)) {
      return [map.get(need), i];
    }

    // store current number with its index
    map.set(nums[i], i);
  }

  return []; // no pair found
}



/***************************
 * 2. CONTAINS DUPLICATES
 * Return true if any number appears more than once
 ***************************/
function containsDuplicate(nums) {
  const set = new Set(); // stores unique values that's why map did not use here

  for (let n of nums) {
    if (set.has(n)) return true; // duplicate found
    set.add(n);
  }

  return false; // no duplicates
}



/***************************
 * 3. VALID ANAGRAM (ARRAY / STRING VERSION)
 * Check if nums2 is an anagram (rearrangement) of nums
 ***************************/
function isAnagram(nums, nums2) {
  // lengths must be equal
  if (nums.length !== nums2.length) return false;

  const map = new Map(); // value -> frequency

  // count frequency from first array
  for (let i = 0; i < nums.length; i++) {
    if (map.has(nums[i])) map.set(nums[i], map.get(nums[i]) + 1);
    else map.set(nums[i], 1);
  }

  // reduce frequency using second array
  for (let n of nums2) {
    if (!map.has(n)) return false; // extra or missing value

    map.set(n, map.get(n) - 1);

    // remove when count becomes zero
    if (map.get(n) === 0) {
      map.delete(n);
    }
  }

  // if map empty, perfectly matched
  return map.size === 0;
}



/**************
 * TEST CASES
 **************/
console.log(twoSum([2, 7, 11, 15], 9));          // [0, 1]
console.log(containsDuplicate([1, 2, 3, 1]));   // true
console.log(isAnagram([1, 2, 3], [3, 2, 1]));    // true
console.log(isAnagram([1, 2, 3], [1, 2, 4]));    // false
