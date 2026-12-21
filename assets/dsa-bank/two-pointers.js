window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['two-pointers'] = {
  slug: 'two-pointers',
  icon: '🪟',
  name: 'Two Pointers & Sliding Window',
  plain: 'Instead of restarting a brand-new loop from scratch, two pointers track a pair of positions that walk together smoothly. A sliding window is two pointers bounding a contiguous slice that expands on the right and shrinks from the left.',
  analogy: 'Picture sliding a picture frame across a row of photos. When you nudge the frame one photo to the right, you do not recount every photo inside—you just drop the one leaving the left edge and add the one entering the right edge.',
  triggers: 'sorted array, pair sums to, reverse in-place, contiguous subarray of size k, longest substring without repeating, shortest subarray with sum >= target, triplets',
  toolbox: 'left, right = 0, len(nums) - 1 (opposite ends) | left = 0; for right in range(len(nums)): (window) | window_sum += nums[right] | while bad: window_sum -= nums[left]; left += 1',
  trap: 'Forgetting to move a pointer inside a `while left < right:` loop causes an infinite loop! Always verify that every branch moves `left` forward, `right` backward, or returns.',
  template: `def sliding_window_template(nums):
    left = 0
    window_sum = 0
    best = 0

    for right in range(len(nums)):
        # 1. Expand window by adding the new right element
        window_sum += nums[right]

        # 2. Shrink from the left while the window breaks a rule
        while window_sum > 100:
            window_sum -= nums[left]
            left += 1

        # 3. Record the best valid window so far
        best = max(best, right - left + 1)

    return best`,
  questions: [
    {
      id: 'tp-01',
      title: 'Reverse a List In-Place',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of items, reverse the order of the items directly inside the same list without creating a second list.',
      example: 'Input: [1, 2, 3, 4, 5] -> Output: [5, 4, 3, 2, 1]',
      why: 'Two pointers starting at opposite ends naturally swap mirror-image pairs and walk toward the center.',
      hints: [
        'Which item should swap with index 0? Which item should swap with index 1?',
        'Start left = 0 and right = len(items) - 1; swap them and move both inward while left < right.'
      ],
      brute: {
        desc: 'Build a brand-new list by looping backwards, then copy it back into the original list.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def reverse_list_brute(items):
    copied = []
    for i in range(len(items) - 1, -1, -1):
        copied.append(items[i])
    for i in range(len(items)):
        items[i] = copied[i]
    return items`
      },
      optimal: {
        desc: 'Swap elements from the outside in using left and right pointers.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def reverse_list(items):
    # Start one pointer at the front and one at the back
    left = 0
    right = len(items) - 1

    # Keep swapping until the pointers meet in the middle
    while left < right:
        items[left], items[right] = items[right], items[left]
        left += 1
        right -= 1

    return items`
      },
      dryRun: `items = [1, 2, 3, 4, 5]
left=0, right=4: swap 1 and 5 -> [5, 2, 3, 4, 1]
left=1, right=3: swap 2 and 4 -> [5, 4, 3, 2, 1]
left=2, right=2: left < right is False, stop!`,
      trap: 'Continuing the loop past the middle swaps every pair a SECOND time and turns the list back to its original order! Stop when left >= right.'
    },
    {
      id: 'tp-02',
      title: 'Remove Duplicates from Sorted Array',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a sorted list of numbers, move all unique numbers to the front in-place (preserving order) and return how many unique numbers there are.',
      example: 'Input: [1, 1, 2, 2, 2, 3] -> Output: 3 (first 3 slots become [1, 2, 3])',
      why: 'A slow pointer marks where the next unique item goes while a fast pointer scouts ahead for new values.',
      hints: [
        'Because the list is sorted, all duplicates sit right next to each other.',
        'Whenever nums[fast] is different from nums[slow], advance slow by 1 and copy nums[fast] into nums[slow].'
      ],
      brute: {
        desc: 'Use a set to find unique values, sort them, and copy them back to the front of nums.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def remove_duplicates_brute(nums):
    if not nums:
        return 0
    unique = sorted(set(nums))
    for i in range(len(unique)):
        nums[i] = unique[i]
    return len(unique)`
      },
      optimal: {
        desc: 'Use a slow write pointer and a fast read pointer to keep one copy of each value at the front.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def remove_duplicates(nums):
    if not nums:
        return 0

    # Index of the last confirmed unique value
    slow = 0

    for fast in range(1, len(nums)):
        # A different value means we found a brand-new unique number
        if nums[fast] != nums[slow]:
            slow += 1
            nums[slow] = nums[fast]

    # Count is index + 1 because lists are 0-indexed
    return slow + 1`
      },
      dryRun: `nums = [1, 1, 2, 2, 2, 3], slow = 0
fast=1 (1 == 1): skip
fast=2 (2 != 1): slow=1, nums[1]=2 -> [1, 2, 2, 2, 2, 3]
fast=3 (2 == 2): skip
fast=4 (2 == 2): skip
fast=5 (3 != 2): slow=2, nums[2]=3 -> [1, 2, 3, 2, 2, 3]
return slow + 1 = 3`,
      trap: 'Returning `slow` instead of `slow + 1` is off by 1 because `slow` is a 0-based index, not a count.'
    },
    {
      id: 'tp-03',
      title: 'Check If Array Is Sorted',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of numbers, return True if every number is less than or equal to the number right after it (non-decreasing order), and False otherwise.',
      example: 'Input: [1, 2, 2, 5, 9] -> Output: True | Input: [1, 4, 2, 5] -> Output: False',
      why: 'Comparing two adjacent pointers (i - 1 and i) checks order in a single pass.',
      hints: [
        'You do not need to compare every pair—just check each neighbor pair.',
        'If nums[i] < nums[i - 1] anywhere, return False right away.'
      ],
      brute: {
        desc: 'Sort a copy of the list and compare it to the original.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def is_sorted_brute(nums):
    return nums == sorted(nums)`
      },
      optimal: {
        desc: 'Walk a pair of adjacent pointers through the list and return False at the first drop.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def is_sorted(nums):
    # Compare each item with the item immediately before it
    for i in range(1, len(nums)):
        if nums[i] < nums[i - 1]:
            return False

    # No drops found anywhere, so the list is sorted
    return True`
      },
      dryRun: `nums = [1, 4, 2, 5]
i=1: compare 4 < 1 (False, ok)
i=2: compare 2 < 4 (True -> out of order!) -> return False`,
      trap: 'Starting the loop at index 0 causes `nums[i - 1]` to wrap around to `nums[-1]` (the last element in Python!), which wrongly flags sorted lists as unsorted.'
    },
    {
      id: 'tp-04',
      title: 'Maximum Sum Subarray of Size K',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of numbers and a window size k, find the largest sum of any k consecutive numbers.',
      example: 'Input: nums = [2, 1, 5, 1, 3, 2], k = 3 -> Output: 9 (the slice [5, 1, 3])',
      why: 'This is the classic fixed-size sliding window: add the new right number and subtract the old left number.',
      hints: [
        'When the window moves right by 1, how many numbers actually change?',
        'Compute the sum of the first k numbers once, then slide: window_sum += nums[i] - nums[i - k].'
      ],
      brute: {
        desc: 'Stand at every possible starting index and add the next k numbers from scratch.',
        time: 'O(n * k)',
        space: 'O(1)',
        code: `def max_sum_k_brute(nums, k):
    best = float('-inf')
    for start in range(len(nums) - k + 1):
        total = sum(nums[start:start + k])
        if total > best:
            best = total
    return best`
      },
      optimal: {
        desc: 'Compute the first window once, then slide it one step at a time in O(1) work per step.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def max_sum_k(nums, k):
    # Sum the very first window of size k
    window_sum = sum(nums[:k])
    best_sum = window_sum

    # Slide the window one spot to the right at each step
    for right in range(k, len(nums)):
        # Add the entering number on the right, drop the leaving one on the left
        window_sum += nums[right] - nums[right - k]
        if window_sum > best_sum:
            best_sum = window_sum

    return best_sum`
      },
      dryRun: `nums = [2, 1, 5, 1, 3, 2], k = 3
first window [2, 1, 5]: sum = 8, best = 8
right=3: +1 -2 -> sum = 7, best = 8
right=4: +3 -1 -> sum = 9, best = 9
right=5: +2 -5 -> sum = 6, best = 9`,
      trap: 'Starting `best_sum = 0` fails when all numbers are negative! Always start `best_sum = window_sum` (the sum of the first real window).'
    },
    {
      id: 'tp-05',
      title: 'Two Sum II (Sorted Array)',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a SORTED list of numbers and a target sum, find two numbers that add up to target and return their 0-based indices [left, right].',
      example: 'Input: nums = [2, 7, 11, 15], target = 9 -> Output: [0, 1] (2 + 7 = 9)',
      why: 'Because the list is sorted, opposite-end pointers know with certainty whether to move left up (need bigger sum) or right down (need smaller sum).',
      hints: [
        'Start with the smallest and largest numbers combined: nums[0] + nums[-1].',
        'If the sum is too small, only moving left rightwards can increase it; if too big, only moving right leftwards can decrease it.'
      ],
      brute: {
        desc: 'Check every pair with two nested loops.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def two_sum_sorted_brute(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`
      },
      optimal: {
        desc: 'Shrink from the two ends based on whether the current sum is smaller or larger than target.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def two_sum_sorted(nums, target):
    # Start at the smallest (left) and largest (right) numbers
    left = 0
    right = len(nums) - 1

    while left < right:
        current_sum = nums[left] + nums[right]

        if current_sum == target:
            return [left, right]
        elif current_sum < target:
            # Sum is too small, so move left to a bigger number
            left += 1
        else:
            # Sum is too big, so move right to a smaller number
            right -= 1

    return []`
      },
      dryRun: `nums = [2, 7, 11, 15], target = 9
left=0 (2), right=3 (15): sum=17 > 9 -> right=2
left=0 (2), right=2 (11): sum=13 > 9 -> right=1
left=0 (2), right=1 (7):  sum=9 == 9 -> return [0, 1]`,
      trap: 'This two-pointer trick ONLY works when the input is sorted! For unsorted arrays, use a hash map instead (see hash-05).'
    },
    {
      id: 'tp-06',
      title: 'Squares of a Sorted Array',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a sorted list of integers (which may include negatives), return a new list containing the square of each number, also sorted in non-decreasing order.',
      example: 'Input: [-4, -1, 0, 3, 10] -> Output: [0, 1, 9, 16, 100]',
      why: 'The largest square MUST come from either the far-left negative end or the far-right positive end, so two pointers fill the answer from back to front.',
      hints: [
        'Where can the biggest squared value hide in [-4, -1, 0, 3, 10]?',
        'Compare abs(nums[left]) and abs(nums[right]); place the bigger square at result[pos] and count pos down from n - 1 to 0.'
      ],
      brute: {
        desc: 'Square every number and then sort the new list.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def sorted_squares_brute(nums):
    squares = [x * x for x in nums]
    return sorted(squares)`
      },
      optimal: {
        desc: 'Use opposite-end pointers to pick the largest square at each step and fill the result array from right to left.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def sorted_squares(nums):
    n = len(nums)
    result = [0] * n
    left = 0
    right = n - 1
    # Fill result starting from the back (biggest square first)
    write_pos = n - 1

    while left <= right:
        left_sq = nums[left] * nums[left]
        right_sq = nums[right] * nums[right]

        if left_sq > right_sq:
            result[write_pos] = left_sq
            left += 1
        else:
            result[write_pos] = right_sq
            right -= 1

        write_pos -= 1

    return result`
      },
      dryRun: `nums = [-4, -1, 0, 3, 10], result = [0, 0, 0, 0, 0]
pos=4: 16 vs 100 -> result[4]=100, right=3
pos=3: 16 vs 9   -> result[3]=16,  left=1
pos=2: 1 vs 9    -> result[2]=9,   right=2
pos=1: 1 vs 0    -> result[1]=1,   left=2
pos=0: 0 vs 0    -> result[0]=0,   right=1`,
      trap: 'Using `while left < right:` instead of `while left <= right:` skips the very last middle number and leaves a 0 at result[0].'
    },
    {
      id: 'tp-07',
      title: 'Maximum Average Subarray I',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of numbers and a window size k, find the contiguous subarray of length k with the highest average and return that average.',
      example: 'Input: nums = [1, 12, -5, -6, 50, 3], k = 4 -> Output: 12.75 ([12, -5, -6, 50] has sum 51, 51/4 = 12.75)',
      why: 'Since k is fixed, maximizing the average is the exact same as maximizing the fixed-size window sum—divide by k once at the very end.',
      hints: [
        'If window A has a bigger sum than window B (both length k), which one has the bigger average?',
        'Use the fixed sliding window sum first, then return best_sum / k.'
      ],
      brute: {
        desc: 'Compute sum / k for every possible subarray of length k.',
        time: 'O(n * k)',
        space: 'O(1)',
        code: `def find_max_average_brute(nums, k):
    best = float('-inf')
    for start in range(len(nums) - k + 1):
        avg = sum(nums[start:start + k]) / k
        if avg > best:
            best = avg
    return best`
      },
      optimal: {
        desc: 'Maintain the maximum sum of any k-sized sliding window, and divide by k only once when returning.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def find_max_average(nums, k):
    # Start with the sum of the first k numbers
    window_sum = sum(nums[:k])
    best_sum = window_sum

    # Slide the window across the rest of the array
    for right in range(k, len(nums)):
        window_sum += nums[right] - nums[right - k]
        if window_sum > best_sum:
            best_sum = window_sum

    # Divide by k once at the end to get the maximum average
    return best_sum / k`
      },
      dryRun: `nums = [1, 12, -5, -6, 50, 3], k = 4
first window [1,12,-5,-6]: sum = 2, best = 2
right=4: +50 -1 -> sum = 51, best = 51
right=5: +3 -12 -> sum = 42, best = 51
return 51 / 4 = 12.75`,
      trap: 'Recomputing floating-point averages inside the loop adds unnecessary division and rounding noise. Keep integer sums and divide once at the end.'
    },
    {
      id: 'tp-08',
      title: 'Is Subsequence',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given two strings s and t, return True if all characters of s appear inside t in the same relative order (they do not have to be next to each other).',
      example: 'Input: s = "ace", t = "abcde" -> Output: True | Input: s = "aec", t = "abcde" -> Output: False',
      why: 'Two forward pointers (one in s, one in t) match characters greedily in a single pass.',
      hints: [
        'As you scan through t, whenever the current letter matches the next letter you need in s, check it off.',
        'Move i forward only on a match, and always move j forward; return i == len(s).'
      ],
      brute: {
        desc: 'Use a search index and repeatedly slice/search t for each character of s.',
        time: 'O(n * m)',
        space: 'O(1)',
        code: `def is_subsequence_brute(s, t):
    pos = 0
    for ch in s:
        found = t.find(ch, pos)
        if found == -1:
            return False
        pos = found + 1
    return True`
      },
      optimal: {
        desc: 'Walk one pointer through s and one through t; advance the s pointer whenever the characters match.',
        time: 'O(len(t))',
        space: 'O(1)',
        code: `def is_subsequence(s, t):
    # i tracks our progress in s; j scans through t
    i = 0
    j = 0

    while i < len(s) and j < len(t):
        # If we found the next needed letter, advance in s
        if s[i] == t[j]:
            i += 1
        # Always advance in t
        j += 1

    # True only if we matched every single character of s
    return i == len(s)`
      },
      dryRun: `s = "ace", t = "abcde"
j=0 'a' == s[0] 'a' -> i=1
j=1 'b' != s[1] 'c' -> i=1
j=2 'c' == s[1] 'c' -> i=2
j=3 'd' != s[2] 'e' -> i=2
j=4 'e' == s[2] 'e' -> i=3
i == len(s) (3 == 3) -> return True`,
      trap: 'Checking only whether every letter of s exists in t ignores order ("aec" would wrongly pass for "abcde").'
    },
    {
      id: 'tp-09',
      title: 'Container With Most Water',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of vertical wall heights, pick any two walls to hold the most water between them. Area equals min(height[left], height[right]) * (right - left). Return the maximum area.',
      example: 'Input: [1, 8, 6, 2, 5, 4, 8, 3, 7] -> Output: 49 (walls at index 1 (h=8) and index 8 (h=7): 7 * 7 = 49)',
      why: 'Moving the taller wall inward can never beat the current height limit, so you safely move the shorter wall inward.',
      hints: [
        'Start as wide as possible (left = 0, right = len(heights) - 1).',
        'At each step, compute area, then move whichever wall is SHORTER inward to search for a taller bottleneck.'
      ],
      brute: {
        desc: 'Calculate the water area for every pair of walls using nested loops.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def max_area_brute(heights):
    best = 0
    for left in range(len(heights)):
        for right in range(left + 1, len(heights)):
            water = min(heights[left], heights[right]) * (right - left)
            best = max(best, water)
    return best`
      },
      optimal: {
        desc: 'Start at the widest container and always move the shorter wall inward looking for a taller height.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def max_area(heights):
    left = 0
    right = len(heights) - 1
    best_area = 0

    while left < right:
        # Water level is capped by the shorter of the two walls
        width = right - left
        water_height = min(heights[left], heights[right])
        best_area = max(best_area, width * water_height)

        # Move the shorter wall inward to try finding a taller wall
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1

    return best_area`
      },
      dryRun: `heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]
l=0(1), r=8(7): area = 8*1 = 8 -> move l
l=1(8), r=8(7): area = 7*7 = 49 (best!) -> move r
l=1(8), r=7(3): area = 6*3 = 18 -> move r
... no pair beats 49 -> return 49`,
      trap: 'Moving the TALLER wall inward guarantees a smaller width while still being trapped by the shorter wall, so you could miss the best answer.'
    },
    {
      id: 'tp-10',
      title: 'Longest Substring Without Repeating Characters',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a string s, find the length of the longest contiguous substring that contains no repeated characters.',
      example: 'Input: "abcabcbb" -> Output: 3 (substring "abc")',
      why: 'A flexible sliding window expands on the right and shrinks from the left whenever a duplicate slips inside.',
      hints: [
        'Keep a set of characters currently inside your window [left..right].',
        'Before adding s[right], while s[right] is already in the set, remove s[left] and move left forward by 1.'
      ],
      brute: {
        desc: 'Try every starting index and grow forward until a duplicate character appears.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def longest_unique_brute(s):
    best = 0
    for start in range(len(s)):
        seen = set()
        for end in range(start, len(s)):
            if s[end] in seen:
                break
            seen.add(s[end])
            best = max(best, end - start + 1)
    return best`
      },
      optimal: {
        desc: 'Slide a window across s, removing characters from the left until the duplicate is gone.',
        time: 'O(n)',
        space: 'O(k)',
        code: `def longest_unique(s):
    window_chars = set()
    left = 0
    best = 0

    for right in range(len(s)):
        # Shrink from the left until s[right] is no longer a duplicate
        while s[right] in window_chars:
            window_chars.remove(s[left])
            left += 1

        # Add the new unique character to the window
        window_chars.add(s[right])
        # Update best length (window size is right - left + 1)
        best = max(best, right - left + 1)

    return best`
      },
      dryRun: `s = "abcabcbb", left = 0, set = {}
r=0 'a': {'a'}, best=1
r=1 'b': {'a','b'}, best=2
r=2 'c': {'a','b','c'}, best=3
r=3 'a': dup! drop 'a' (left=1), add 'a' -> {'b','c','a'}, best=3
r=4 'b': dup! drop 'b' (left=2), add 'b' -> {'c','a','b'}, best=3`,
      trap: 'Clearing the entire set when you hit a duplicate throws away valid characters after the first repeat (e.g., on "dvdf", clearing loses "v" and gives 2 instead of 3 for "vdf").'
    },
    {
      id: 'tp-11',
      title: 'Minimum Size Subarray Sum',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of POSITIVE integers and a target value, return the length of the shortest contiguous subarray whose sum is greater than or equal to target. Return 0 if none exists.',
      example: 'Input: target = 7, nums = [2, 3, 1, 2, 4, 3] -> Output: 2 (subarray [4, 3])',
      why: 'Because every number is positive, expanding right always grows the sum and shrinking left always reduces it—perfect for a sliding window.',
      hints: [
        'Keep expanding the right side until window_sum >= target.',
        'Once window_sum >= target, record the window length and keep shrinking left inside a while loop to make it as short as possible.'
      ],
      brute: {
        desc: 'Check every subarray starting at every index, stopping early once the sum reaches target.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def min_subarray_len_brute(target, nums):
    best = float('inf')
    for start in range(len(nums)):
        total = 0
        for end in range(start, len(nums)):
            total += nums[end]
            if total >= target:
                best = min(best, end - start + 1)
                break
    return 0 if best == float('inf') else best`
      },
      optimal: {
        desc: 'Expand right to reach target, then greedily shrink left while the sum still stays >= target.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def min_subarray_len(target, nums):
    left = 0
    window_sum = 0
    best_length = float('inf')

    for right in range(len(nums)):
        # Expand window by including nums[right]
        window_sum += nums[right]

        # Shrink as much as possible while the sum still meets target
        while window_sum >= target:
            current_length = right - left + 1
            best_length = min(best_length, current_length)
            window_sum -= nums[left]
            left += 1

    # Return 0 if no subarray ever reached target
    return 0 if best_length == float('inf') else best_length`
      },
      dryRun: `target = 7, nums = [2, 3, 1, 2, 4, 3]
r=0..3: [2,3,1,2] sum=8 >= 7 -> len=4, drop 2 -> [3,1,2] sum=6
r=4: [3,1,2,4] sum=10 >= 7 -> len=4, drop 3 -> [1,2,4] sum=7 >= 7 -> len=3, drop 1 -> [2,4] sum=6
r=5: [2,4,3] sum=9 >= 7 -> len=3, drop 2 -> [4,3] sum=7 >= 7 -> len=2 (best!), drop 4 -> [3] sum=3`,
      trap: 'Using an `if` instead of a `while` when shrinking misses shorter valid windows after a big right element arrives (like adding 100 at the end).'
    },
    {
      id: 'tp-12',
      title: '3Sum (Triplets Summing to Zero)',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of integers, return all UNIQUE triplets [a, b, c] (using three different positions) such that a + b + c == 0.',
      example: 'Input: [-1, 0, 1, 2, -1, -4] -> Output: [[-1, -1, 2], [-1, 0, 1]]',
      why: 'After sorting, fixing one number turns the remaining task into Two Sum II (opposite-end pointers) while cleanly skipping duplicates.',
      hints: [
        'Sort the array first so duplicates sit right next to each other and pointers can steer the sum.',
        'For each index i (skipping duplicate nums[i]), run left = i + 1 and right = n - 1 looking for nums[i] + nums[left] + nums[right] == 0.'
      ],
      brute: {
        desc: 'Check every possible triplet (i, j, k) and store sorted tuples in a set to remove duplicates.',
        time: 'O(n^3)',
        space: 'O(n)',
        code: `def three_sum_brute(nums):
    found = set()
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if nums[i] + nums[j] + nums[k] == 0:
                    triplet = tuple(sorted([nums[i], nums[j], nums[k]]))
                    found.add(triplet)
    return [list(t) for t in found]`
      },
      optimal: {
        desc: 'Sort once, fix the first number, and sweep left/right pointers on the rest while skipping duplicate values.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def three_sum(nums):
    nums = sorted(nums)
    result = []
    n = len(nums)

    for i in range(n - 2):
        # Skip duplicate starting values so we never repeat a triplet
        if i > 0 and nums[i] == nums[i - 1]:
            continue

        # Classic Two Sum II on the slice after index i
        left = i + 1
        right = n - 1

        while left < right:
            total = nums[i] + nums[left] + nums[right]

            if total == 0:
                result.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                # Skip duplicate left values so each triplet is unique
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
            elif total < 0:
                left += 1
            else:
                right -= 1

    return result`
      },
      dryRun: `sorted nums = [-4, -1, -1, 0, 1, 2]
i=0 (-4): no pair sums to +4
i=1 (-1): l=2(-1), r=5(2) -> sum=0 -> add [-1, -1, 2]
          l=3(0),  r=4(1) -> sum=0 -> add [-1, 0, 1]
i=2 (-1): same as i=1 -> skip!
return [[-1, -1, 2], [-1, 0, 1]]`,
      trap: 'Forgetting to skip duplicates at BOTH `i` and `left` creates repeat triplets like `[-1, 0, 1]` appearing multiple times.'
    }
  ]
};
