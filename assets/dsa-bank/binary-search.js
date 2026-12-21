window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['binary-search'] = {
  slug: 'binary-search',
  icon: '🔍',
  name: 'Binary Search & Bounds',
  plain: 'Instead of checking items one by one, binary search jumps to the middle of a sorted range and throws away half the remaining options every single step.',
  analogy: 'Opening a thick paper dictionary to look up "mango": you open right near the middle, see "k", know "mango" must be in the second half, and ignore the entire first half forever.',
  triggers: 'sorted array, find target in O(log n), first/last occurrence, insert position, rotated sorted array, mountain peak, minimum feasible speed/capacity (search on answer)',
  toolbox: 'Two pointers: lo, hi = 0, len(nums) - 1\nSafe midpoint: mid = lo + (hi - lo) // 2\nExact match loop: while lo <= hi\nBoundary / first-True loop: while lo < hi (set hi = mid or lo = mid + 1)',
  trap: 'Off-by-one infinite loops! With "while lo < hi", if you set "lo = mid" when mid rounds down, lo and hi can freeze forever when hi == lo + 1. Use "lo = mid + 1" and "hi = mid" for first-True searches.',
  template: `# Template 1: Find exact match in sorted array
def binary_search_exact(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

# Template 2: Find smallest index/value where condition(x) is True
def binary_search_first_true(lo, hi, is_good):
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if is_good(mid):
            hi = mid        # mid works, keep it as a candidate
        else:
            lo = mid + 1    # mid fails, search strictly right
    return lo`,
  questions: [
    {
      id: 'bs-01',
      title: 'Classic Binary Search',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a sorted list of distinct integers and a target value, return the index of target if it exists, or -1 if it is not in the list.',
      example: 'Input: nums = [-1, 0, 3, 5, 9, 12], target = 9 -> Output: 4.',
      why: 'Because the list is sorted, comparing the middle number to target immediately tells you which half can be thrown away.',
      hints: [
        'Track the active search range with lo = 0 and hi = len(nums) - 1.',
        'Check mid each round: move lo to mid + 1 if too small, or hi to mid - 1 if too big.'
      ],
      brute: {
        desc: 'Scan from left to right until you see target or reach the end.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def search_brute(nums, target):
    for i, val in enumerate(nums):
        if val == target:
            return i
    return -1`
      },
      optimal: {
        desc: 'Repeatedly inspect the middle element and shrink the window [lo, hi] by half each time until target is found or the window becomes empty.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def search(nums, target):
    # Active search range includes both lo and hi
    lo = 0
    hi = len(nums) - 1

    while lo <= hi:
        # Pick the middle index safely
        mid = lo + (hi - lo) // 2

        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            # Target must be strictly to the right of mid
            lo = mid + 1
        else:
            # Target must be strictly to the left of mid
            hi = mid - 1

    # Window collapsed without finding target
    return -1`
      },
      dryRun: `nums = [-1, 0, 3, 5, 9, 12], target = 9
lo=0, hi=5 -> mid=2 (3 < 9) -> lo=3
lo=3, hi=5 -> mid=4 (9 == 9) -> return 4`,
      trap: 'Using "while lo < hi" instead of "while lo <= hi" skips checking the final single element when lo == hi, wrongly returning -1 for targets at the edge.'
    },
    {
      id: 'bs-02',
      title: 'Search Insert Position',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a sorted list of distinct integers and a target, return the index where target is found. If it is missing, return the index where it should be inserted to keep the list sorted.',
      example: 'Input: nums = [1, 3, 5, 6], target = 2 -> Output: 1 (2 belongs between 1 and 3).',
      why: 'This is simply asking for the first index whose value is >= target, which binary search finds in O(log n).',
      hints: [
        'Run standard binary search with while lo <= hi.',
        'When the loop finishes without finding target, think about where lo landed!'
      ],
      brute: {
        desc: 'Scan left to right and return the first index where nums[i] >= target.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def search_insert_brute(nums, target):
    for i, val in enumerate(nums):
        if val >= target:
            return i
    return len(nums)`
      },
      optimal: {
        desc: 'Run classic binary search. If target is absent, lo crosses right past hi and lands on the exact first position greater than target.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def search_insert(nums, target):
    lo = 0
    hi = len(nums) - 1

    while lo <= hi:
        mid = lo + (hi - lo) // 2

        if nums[mid] == target:
            # Exact match found
            return mid
        elif nums[mid] < target:
            # Everything at or left of mid is too small
            lo = mid + 1
        else:
            # Everything at or right of mid is too large
            hi = mid - 1

    # When lo > hi, lo points to the exact insertion spot
    return lo`
      },
      dryRun: `nums = [1, 3, 5, 6], target = 2
lo=0, hi=3 -> mid=1 (3 > 2) -> hi=0
lo=0, hi=0 -> mid=0 (1 < 2) -> lo=1
Loop ends (lo=1 > hi=0) -> return lo = 1`,
      trap: 'Returning hi instead of lo gives one slot too far left (0 instead of 1 in the example above). Double-check with target smaller than nums[0] and larger than nums[-1].'
    },
    {
      id: 'bs-03',
      title: 'First Bad Version',
      diff: 'Easy',
      xp: 10,
      statement: 'Software versions 1 through n are built in order. Once one version goes bad, every version after it is also bad. Using a helper function is_bad(v), find the very first bad version in as few calls as possible.',
      example: 'Input: n = 5, bad versions = [4, 5] -> Output: 4.',
      why: 'The status sequence looks like [False, False, False, True, True] — sorted booleans where we want the first True.',
      hints: [
        'Use the "first True" template with while lo < hi.',
        'If is_bad(mid) is True, mid might be the answer itself, so set hi = mid (not mid - 1).'
      ],
      brute: {
        desc: 'Check version 1, 2, 3, ... one by one until is_bad(v) returns True.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def first_bad_version_brute(n, is_bad):
    for v in range(1, n + 1):
        if is_bad(v):
            return v
    return -1`
      },
      optimal: {
        desc: 'Binary search between 1 and n. Whenever mid is bad, discard everything after mid while keeping mid as a candidate; when mid is good, search strictly right.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def first_bad_version(n, is_bad):
    # Versions are numbered from 1 to n inclusive
    lo = 1
    hi = n

    while lo < hi:
        mid = lo + (hi - lo) // 2

        if is_bad(mid):
            # mid could be the very first bad version, so keep it
            hi = mid
        else:
            # mid is good, so the first bad version must be later
            lo = mid + 1

    # lo and hi meet exactly at the first bad version
    return lo`
      },
      dryRun: `n = 5, is_bad = (v >= 4)
lo=1, hi=5 -> mid=3 (False) -> lo=4
lo=4, hi=5 -> mid=4 (True)  -> hi=4
lo == hi == 4 -> return 4`,
      trap: 'Setting hi = mid - 1 when is_bad(mid) is True can accidentally jump right past the first bad version and give the wrong answer.'
    },
    {
      id: 'bs-04',
      title: 'Integer Square Root',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a non-negative integer x, compute and return the whole-number part of its square root (rounded down), without using sqrt() or ** 0.5.',
      example: 'Input: x = 8 -> Output: 2 (since 2*2=4 <= 8 and 3*3=9 > 8).',
      why: 'Squares grow monotonically (0, 1, 4, 9, 16, ...), so we can binary search the answer space [0, x] for the largest integer whose square is <= x.',
      hints: [
        'Handle x < 2 right away, or search the range [0, x].',
        'Whenever mid * mid <= x, save mid as your best answer so far and try bigger values (lo = mid + 1).'
      ],
      brute: {
        desc: 'Count upward from 0 until (k + 1) * (k + 1) exceeds x.',
        time: 'O(sqrt(n))',
        space: 'O(1)',
        code: `def my_sqrt_brute(x):
    k = 0
    while (k + 1) * (k + 1) <= x:
        k += 1
    return k`
      },
      optimal: {
        desc: 'Binary search between 0 and x. Track the largest mid whose square does not exceed x.',
        time: 'O(log x)',
        space: 'O(1)',
        code: `def my_sqrt(x):
    # Base case covers 0 and 1 cleanly
    if x < 2:
        return x

    lo = 1
    hi = x // 2
    ans = 1

    while lo <= hi:
        mid = lo + (hi - lo) // 2
        sq = mid * mid

        if sq == x:
            # Exact square root found
            return mid
        elif sq < x:
            # mid works; remember it and look for a larger root
            ans = mid
            lo = mid + 1
        else:
            # mid is too large; search smaller numbers
            hi = mid - 1

    # ans holds the largest integer with ans * ans <= x
    return ans`
      },
      dryRun: `x = 8
lo=1, hi=4 -> mid=2 (4 < 8) -> ans=2, lo=3
lo=3, hi=4 -> mid=3 (9 > 8) -> hi=2
Loop ends (lo=3 > hi=2) -> return ans = 2`,
      trap: 'Starting hi = x // 2 works for x >= 2 because for x=4, 4//2=2. Watch out for x=1 where x//2=0 — that is why the "if x < 2: return x" guard matters!'
    },
    {
      id: 'bs-05',
      title: 'Valid Perfect Square',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a positive integer num, return True if it is a perfect square (like 1, 4, 9, 16, 25) and False otherwise, without calling sqrt().',
      example: 'Input: num = 16 -> Output: True. Input: num = 14 -> Output: False.',
      why: 'We are searching a sorted sequence of integers [1..num] to see if any integer squares to exactly num.',
      hints: [
        'Use standard exact-match binary search from lo = 1 to hi = num.',
        'Compare mid * mid against num and discard the wrong half.'
      ],
      brute: {
        desc: 'Multiply every integer k starting from 1 until k * k reaches or passes num.',
        time: 'O(sqrt(n))',
        space: 'O(1)',
        code: `def is_perfect_square_brute(num):
    k = 1
    while k * k < num:
        k += 1
    return k * k == num`
      },
      optimal: {
        desc: 'Binary search for an integer whose square equals num exactly.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def is_perfect_square(num):
    lo = 1
    hi = num

    while lo <= hi:
        mid = lo + (hi - lo) // 2
        sq = mid * mid

        if sq == num:
            # Found an integer root
            return True
        elif sq < num:
            # Too small, try bigger candidates
            lo = mid + 1
        else:
            # Too large, try smaller candidates
            hi = mid - 1

    # No whole number squared to num
    return False`
      },
      dryRun: `num = 14
lo=1, hi=14 -> mid=7 (49 > 14) -> hi=6
lo=1, hi=6  -> mid=3 (9 < 14)  -> lo=4
lo=4, hi=6  -> mid=5 (25 > 14) -> hi=4
lo=4, hi=4  -> mid=4 (16 > 14) -> hi=3 -> False`,
      trap: 'Starting lo at 0 or forgetting to return False after the loop causes subtle bugs. Also remember num = 1 IS a perfect square (1 * 1 == 1).'
    },
    {
      id: 'bs-06',
      title: 'Smallest Letter Greater Than Target',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a sorted list of lowercase letters (which may contain duplicates) and a target letter, find the smallest letter strictly greater than target. If none exists, wrap around and return the very first letter.',
      example: 'Input: letters = ["c","f","j"], target = "c" -> Output: "f". Input: target = "j" -> Output: "c".',
      why: 'The condition "letters[i] > target" changes from False to True at a single boundary — binary search finds that boundary fast.',
      hints: [
        'Handle the wrap-around upfront: if target >= letters[-1], return letters[0].',
        'Otherwise search for the first index where letters[mid] > target.'
      ],
      brute: {
        desc: 'Scan through the sorted letters and return the first one strictly larger than target, or letters[0].',
        time: 'O(n)',
        space: 'O(1)',
        code: `def next_greatest_letter_brute(letters, target):
    for ch in letters:
        if ch > target:
            return ch
    return letters[0]`
      },
      optimal: {
        desc: 'Return letters[0] if target is at or beyond the last letter. Otherwise use the first-True binary search template for letters[mid] > target.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def next_greatest_letter(letters, target):
    # Wrap around immediately if no letter is strictly greater
    if target >= letters[-1]:
        return letters[0]

    lo = 0
    hi = len(letters) - 1

    while lo < hi:
        mid = lo + (hi - lo) // 2

        if letters[mid] > target:
            # mid is strictly greater, keep it as a candidate
            hi = mid
        else:
            # Equal or smaller letters do not qualify
            lo = mid + 1

    return letters[lo]`
      },
      dryRun: `letters = ["c","f","j"], target = "c"
"c" < "j" so no wrap-around
lo=0, hi=2 -> mid=1 ("f" > "c") -> hi=1
lo=0, hi=1 -> mid=0 ("c" <= "c") -> lo=1
lo == hi == 1 -> return "f"`,
      trap: 'Using ">=" instead of ">" wrongly returns target itself when target appears in the list! The problem asks for STRICTLY greater.'
    },
    {
      id: 'bs-07',
      title: 'Find First and Last Position of Target',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a sorted list that may contain duplicate values and a target, return [first_index, last_index] where target appears. Return [-1, -1] if target is missing.',
      example: 'Input: nums = [5,7,7,8,8,10], target = 8 -> Output: [3, 4].',
      why: 'When you hit target, do not stop! Keep nudging hi left to find the first copy, and run a second search nudging lo right to find the last copy.',
      hints: [
        'Write one helper function find_bound(find_first=True/False) so you avoid duplicating tricky code.',
        'When nums[mid] == target, save ans = mid, then keep searching left (for first) or right (for last).'
      ],
      brute: {
        desc: 'Scan the entire array and track the first and last indices where target appears.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def search_range_brute(nums, target):
    first = -1
    last = -1
    for i, val in enumerate(nums):
        if val == target:
            if first == -1:
                first = i
            last = i
    return [first, last]`
      },
      optimal: {
        desc: 'Run two binary searches: one pushes left after every match to pinpoint the starting index, and the other pushes right to pinpoint the ending index.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def search_range(nums, target):
    # Helper finds either the leftmost or rightmost copy of target
    def find_bound(find_first):
        lo = 0
        hi = len(nums) - 1
        found = -1

        while lo <= hi:
            mid = lo + (hi - lo) // 2

            if nums[mid] == target:
                found = mid
                if find_first:
                    # Keep checking left for an earlier copy
                    hi = mid - 1
                else:
                    # Keep checking right for a later copy
                    lo = mid + 1
            elif nums[mid] < target:
                lo = mid + 1
            else:
                hi = mid - 1

        return found

    first = find_bound(True)
    if first == -1:
        # Target does not exist at all
        return [-1, -1]
    last = find_bound(False)
    return [first, last]`
      },
      dryRun: `nums = [5,7,7,8,8,10], target = 8
First: mid=2(7)->lo=3; mid=4(8)->found=4,hi=3; mid=3(8)->found=3,hi=2 -> 3
Last:  mid=2(7)->lo=3; mid=4(8)->found=4,lo=5; mid=5(10)->hi=4 -> 4
Return [3, 4]`,
      trap: 'Finding one match and expanding outward with while loops looks tempting, but degenerates to O(n) when the whole array is filled with the target value.'
    },
    {
      id: 'bs-08',
      title: 'Peak Index in a Mountain Array',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'A mountain array strictly climbs up to one peak element and then strictly goes down. Find and return the index of that peak.',
      example: 'Input: arr = [0, 2, 5, 3, 1] -> Output: 2 (value 5 is the peak).',
      why: 'Looking at the slope between arr[mid] and arr[mid + 1] tells you whether you are climbing up (peak is right) or going down (peak is at or left of mid).',
      hints: [
        'Compare arr[mid] with arr[mid + 1] (safe while lo < hi because mid is always strictly less than hi).',
        'If arr[mid] < arr[mid + 1], you are still climbing uphill so lo = mid + 1; otherwise hi = mid.'
      ],
      brute: {
        desc: 'Scan from index 0 and return the first index whose value is larger than the next element.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def peak_index_brute(arr):
    for i in range(len(arr) - 1):
        if arr[i] > arr[i + 1]:
            return i
    return len(arr) - 1`
      },
      optimal: {
        desc: 'Binary search on the slope: if still climbing uphill move lo right past mid, otherwise shrink hi to mid.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def peak_index_in_mountain_array(arr):
    lo = 0
    hi = len(arr) - 1

    while lo < hi:
        mid = lo + (hi - lo) // 2

        if arr[mid] < arr[mid + 1]:
            # Going uphill: peak must be strictly to the right
            lo = mid + 1
        else:
            # Going downhill: peak is at mid or to the left
            hi = mid

    # lo and hi converge right on the peak
    return lo`
      },
      dryRun: `arr = [0, 2, 5, 3, 1]
lo=0, hi=4 -> mid=2 (5 > 3, downhill) -> hi=2
lo=0, hi=2 -> mid=1 (2 < 5, uphill)   -> lo=2
lo == hi == 2 -> return 2`,
      trap: 'Comparing arr[mid] with arr[mid - 1] risks checking index -1 in Python (which silently wraps to the last element!). Comparing mid with mid + 1 under "while lo < hi" is always in bounds.'
    },
    {
      id: 'bs-09',
      title: 'Find Minimum in Rotated Sorted Array',
      diff: 'Medium',
      xp: 25,
      statement: 'A sorted array of unique numbers was rotated some number of times (for example [0,1,2,4,5,6,7] became [4,5,6,7,0,1,2]). Find the minimum value in O(log n) time.',
      example: 'Input: nums = [4, 5, 6, 7, 0, 1, 2] -> Output: 0.',
      why: 'Comparing nums[mid] with the right boundary nums[hi] tells you which side holds the "drop-off cliff" where the smallest number sits.',
      hints: [
        'Use while lo < hi and compare nums[mid] against nums[hi].',
        'If nums[mid] > nums[hi], the drop-off cliff must be strictly to the right (lo = mid + 1); otherwise the min is at mid or left (hi = mid).'
      ],
      brute: {
        desc: 'Scan through every element to find the smallest value.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def find_min_brute(nums):
    best = nums[0]
    for val in nums:
        if val < best:
            best = val
    return best`
      },
      optimal: {
        desc: 'Compare mid against hi: if mid is strictly larger than hi, the rotated cliff lies right of mid. Otherwise the right side is sorted, so the min cannot be right of mid.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def find_min(nums):
    lo = 0
    hi = len(nums) - 1

    while lo < hi:
        mid = lo + (hi - lo) // 2

        if nums[mid] > nums[hi]:
            # Cliff (minimum) is definitely to the right of mid
            lo = mid + 1
        else:
            # Right half is sorted; minimum is at mid or to the left
            hi = mid

    # lo meets hi right at the minimum element
    return nums[lo]`
      },
      dryRun: `nums = [4,5,6,7,0,1,2]
lo=0, hi=6 -> mid=3 (7 > 2) -> lo=4
lo=4, hi=6 -> mid=5 (1 <= 2) -> hi=5
lo=4, hi=5 -> mid=4 (0 <= 1) -> hi=4
lo == hi == 4 -> return nums[4] = 0`,
      trap: 'Comparing nums[mid] with nums[lo] fails on an unrotated array like [1, 2, 3, 4, 5]! Comparing with nums[hi] handles both rotated and unrotated arrays cleanly.'
    },
    {
      id: 'bs-10',
      title: 'Search in Rotated Sorted Array',
      diff: 'Medium',
      xp: 25,
      statement: 'A sorted array of unique numbers was rotated at some pivot. Given a target integer, return its index or -1 if missing, in O(log n) time.',
      example: 'Input: nums = [4,5,6,7,0,1,2], target = 0 -> Output: 4.',
      why: 'Whenever you split a rotated sorted array in half, at least ONE of the two halves is still completely sorted — so you can check cleanly if target falls inside it.',
      hints: [
        'Check if the left half is sorted (nums[lo] <= nums[mid]).',
        'If target lies inside the sorted half, keep that half; otherwise discard the sorted half and search the other side.'
      ],
      brute: {
        desc: 'Scan linearly from index 0 to the end looking for target.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def search_rotated_brute(nums, target):
    for i, val in enumerate(nums):
        if val == target:
            return i
    return -1`
      },
      optimal: {
        desc: 'Each step identifies which half (left or right) is cleanly sorted, checks if target lies in that sorted range, and discards the half that cannot contain target.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def search_rotated(nums, target):
    lo = 0
    hi = len(nums) - 1

    while lo <= hi:
        mid = lo + (hi - lo) // 2

        if nums[mid] == target:
            return mid

        # Check whether the left half [lo..mid] is normally sorted
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                # Target belongs inside the sorted left half
                hi = mid - 1
            else:
                # Target must be in the right half
                lo = mid + 1
        else:
            # Otherwise the right half [mid..hi] is normally sorted
            if nums[mid] < target <= nums[hi]:
                # Target belongs inside the sorted right half
                lo = mid + 1
            else:
                # Target must be in the left half
                hi = mid - 1

    return -1`
      },
      dryRun: `nums = [4,5,6,7,0,1,2], target = 0
lo=0, hi=6 -> mid=3 (7): left [4..7] sorted, 0 not in [4,7) -> lo=4
lo=4, hi=6 -> mid=5 (1): left [0..1] sorted, 0 in [0,1) -> hi=4
lo=4, hi=4 -> mid=4 (0 == target) -> return 4`,
      trap: 'Use "<=" in "nums[lo] <= nums[mid]"! When lo == mid (a 2-element window), the left half of length 1 IS sorted; using strict "<" sends you to the wrong branch.'
    },
    {
      id: 'bs-11',
      title: 'Koko Eating Bananas',
      diff: 'Medium',
      xp: 25,
      statement: 'There are several piles of bananas and you have h hours to finish them all. Each hour you pick one pile and eat up to k bananas from it. Find the smallest integer eating speed k that finishes every pile in at most h hours.',
      example: 'Input: piles = [3, 6, 7, 11], h = 8 -> Output: 4 (hours needed at speed 4: 1+2+2+3 = 8).',
      why: 'Higher speed always means fewer or equal hours needed — a classic "binary search on the answer" where we find the first speed that finishes in time.',
      hints: [
        'The answer k must lie somewhere between 1 and max(piles).',
        'Write a helper hours_needed(k) summing ceiling(pile / k) — in integer math that is (pile + k - 1) // k.'
      ],
      brute: {
        desc: 'Test speed k = 1, 2, 3, ... one by one until all piles finish within h hours.',
        time: 'O(n * max(piles))',
        space: 'O(1)',
        code: `def min_eating_speed_brute(piles, h):
    k = 1
    while True:
        hours = 0
        for p in piles:
            hours += (p + k - 1) // k
        if hours <= h:
            return k
        k += 1`
      },
      optimal: {
        desc: 'Binary search the eating speed between 1 and max(piles). If speed mid finishes within h hours, try slower speeds (hi = mid); otherwise speed up (lo = mid + 1).',
        time: 'O(n log M)',
        space: 'O(1)',
        code: `def min_eating_speed(piles, h):
    # Helper checks if speed k finishes all piles within h hours
    def can_finish(k):
        hours = 0
        for p in piles:
            # Ceiling division p / k using exact integer math
            hours += (p + k - 1) // k
        return hours <= h

    # Smallest possible speed is 1; fastest useful speed is max pile
    lo = 1
    hi = max(piles)

    while lo < hi:
        mid = lo + (hi - lo) // 2

        if can_finish(mid):
            # Speed mid works; keep it and look for a slower speed
            hi = mid
        else:
            # Too slow; must eat strictly faster
            lo = mid + 1

    return lo`
      },
      dryRun: `piles = [3, 6, 7, 11], h = 8
lo=1, hi=11 -> mid=6: hrs=1+1+2+2=6 <= 8 -> hi=6
lo=1, hi=6  -> mid=3: hrs=1+2+3+4=10 > 8 -> lo=4
lo=4, hi=6  -> mid=5: hrs=1+2+2+3=8 <= 8 -> hi=5
lo=4, hi=5  -> mid=4: hrs=1+2+2+3=8 <= 8 -> hi=4 -> return 4`,
      trap: 'Starting lo at 0 causes ZeroDivisionError! Always start lo = 1. Also avoid floating-point math.ceil(p / k) for huge numbers; (p + k - 1) // k is exact.'
    },
    {
      id: 'bs-12',
      title: 'Capacity to Ship Packages Within D Days',
      diff: 'Medium',
      xp: 25,
      statement: 'Conveyor-belt packages have weights in a fixed order and must be shipped in that exact order within days days. Return the smallest ship weight capacity that lets you ship all packages on time.',
      example: 'Input: weights = [1,2,3,4,5,6,7,8,9,10], days = 5 -> Output: 15.',
      why: 'Bigger ship capacity never requires more days — so binary search over the capacity range [max(weights), sum(weights)] finds the minimum working capacity.',
      hints: [
        'A ship must at least carry the heaviest single package: lo = max(weights). It never needs more than all packages combined: hi = sum(weights).',
        'Write a greedy helper that counts how many days a given capacity needs by packing as many consecutive packages as fit.'
      ],
      brute: {
        desc: 'Try every capacity starting from max(weights) upward until one ships everything in <= days.',
        time: 'O(n * sum(weights))',
        space: 'O(1)',
        code: `def ship_within_days_brute(weights, days):
    cap = max(weights)
    while True:
        needed = 1
        load = 0
        for w in weights:
            if load + w > cap:
                needed += 1
                load = 0
            load += w
        if needed <= days:
            return cap
        cap += 1`
      },
      optimal: {
        desc: 'Binary search between max(weights) and sum(weights). Check each candidate capacity greedily in O(n) and narrow to the smallest capacity that finishes in <= days.',
        time: 'O(n log S)',
        space: 'O(1)',
        code: `def ship_within_days(weights, days):
    # Greedy check: count days needed with a ship of size cap
    def can_ship(cap):
        used_days = 1
        curr_load = 0
        for w in weights:
            if curr_load + w > cap:
                # Start a fresh day for this package
                used_days += 1
                curr_load = 0
            curr_load += w
        return used_days <= days

    # Must fit the heaviest item; never needs more than the total sum
    lo = max(weights)
    hi = sum(weights)

    while lo < hi:
        mid = lo + (hi - lo) // 2

        if can_ship(mid):
            # Capacity works; test if a smaller ship also works
            hi = mid
        else:
            # Too small; need a bigger ship
            lo = mid + 1

    return lo`
      },
      dryRun: `weights = [3,2,2,4,1,4], days = 3
lo = max = 4, hi = sum = 16
mid=10: [3,2,2],[4,1,4] -> 2 days <= 3 -> hi=10
mid=7:  [3,2,2],[4,1],[4] -> 3 days <= 3 -> hi=7
mid=5:  [3,2],[2],[4,1],[4] -> 4 days > 3 -> lo=6
mid=6:  [3,2],[2,4],[1,4] -> 3 days <= 3 -> hi=6 -> return 6`,
      trap: 'Starting lo at 1 (instead of max(weights)) allows a package heavier than cap to break the greedy simulation! Always set lo = max(weights).'
    }
  ]
};
