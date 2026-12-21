window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['bits'] = {
  slug: 'bits',
  icon: '💡',
  name: 'Bit Manipulation',
  plain: 'Every integer in a computer is just a row of tiny light switches (bits) that are either 0 (off) or 1 (on). Bit manipulation flips, checks, counts, and combines those switches directly — often in O(1) space and lightning speed.',
  analogy: 'Think of XOR (`^`) like a light switch toggle: flipping a switch twice brings it right back to where it started! So identical pairs cancel out completely, leaving only the odd one out.',
  triggers: 'single number, appears twice/once, power of two, count 1 bits, missing number, XOR, subsets with bitmask, no + operator, reverse bits, hamming distance.',
  toolbox: 'AND (&): keep only bits on in both | OR (|): turn on bits in either | XOR (^): 1 if bits differ (a^a=0, a^0=a) | Shift left (<< 1): *2 | Shift right (>> 1): //2 | Check bit k: (n >> k) & 1 | Clear lowest 1-bit: n & (n - 1).',
  trap: 'Python operator precedence! `==`, `+`, and `-` ALL bind tighter than `&`, `|`, and `^`. Always write `(n & 1) == 0` instead of `n & 1 == 0`, and remember Python integers have infinite precision (use `& 0xFFFFFFFF` for 32-bit math).',
  template: `def bit_toolkit_demo(n, k):
    # Check whether the k-th bit (0-indexed from the right) is turned on
    is_set = ((n >> k) & 1) == 1

    # Turn the k-th bit ON
    turned_on = n | (1 << k)

    # Turn the k-th bit OFF
    turned_off = n & ~(1 << k)

    # Flip (toggle) the k-th bit
    toggled = n ^ (1 << k)

    # Clear the rightmost set bit (very handy for counting 1-bits!)
    cleared_lowest = n & (n - 1)

    return is_set, turned_on, turned_off, toggled, cleared_lowest`,
  questions: [
    {
      id: 'bit-01',
      title: 'Single Number',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a non-empty array of integers where every element appears EXACTLY twice except for one element that appears once, find that single element.',
      example: 'Input: nums = [4, 1, 2, 1, 2] -> Output: 4.',
      why: 'XOR cancels every duplicate pair (`a ^ a == 0`), and `0 ^ single == single` — solving it in one pass with O(1) memory.',
      hints: [
        'What is `5 ^ 5`? What is `0 ^ 4`?',
        'XOR does not care about order — just XOR every number in the list into one running variable!'
      ],
      brute: {
        desc: 'Count occurrences of every number using a hash map and return the key whose count is 1.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def single_number_brute(nums):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    for x, c in counts.items():
        if c == 1:
            return x
    return -1`
      },
      optimal: {
        desc: 'XOR all numbers together into `result`. Every pair cancels to 0, leaving only the unique number.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def single_number(nums):
    # Starting at 0 works because 0 ^ x == x
    result = 0

    for num in nums:
        # Duplicate pairs cancel each other out (x ^ x == 0)
        result ^= num

    # Only the lone number remains
    return result`
      },
      dryRun: 'nums = [4, 1, 2, 1, 2]\nstart: result = 0\n^4 -> 4 | ^1 -> 5 | ^2 -> 7 | ^1 -> 6 | ^2 -> 4\nreturn 4',
      trap: 'Trying to use the XOR trick when elements appear 3 times instead of 2 — XOR only cancels EVEN counts!'
    },
    {
      id: 'bit-02',
      title: 'Number of 1 Bits',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a non-negative integer n, count how many "1" bits (set bits) appear in its binary representation.',
      example: 'Input: n = 11 (binary 1011) -> Output: 3.',
      why: 'The trick `n = n & (n - 1)` strips off the rightmost 1-bit in one step, so the loop runs ONLY as many times as there are 1s.',
      hints: [
        'Subtracting 1 flips the rightmost 1-bit to 0 and all trailing 0s to 1.',
        'AND-ing `n` with `n - 1` deletes that rightmost 1-bit while keeping all higher bits intact.'
      ],
      brute: {
        desc: 'Convert n to a binary string and loop through counting how many "1" characters appear.',
        time: 'O(log n)',
        space: 'O(log n)',
        code: `def count_ones_brute(n):
    count = 0
    for ch in bin(n):
        if ch == "1":
            count += 1
    return count`
      },
      optimal: {
        desc: 'Use Brian Kernighan trick: repeatedly do `n &= (n - 1)` to remove one set bit per iteration until n becomes 0.',
        time: 'O(number of 1-bits)',
        space: 'O(1)',
        code: `def hamming_weight(n):
    count = 0

    # Each loop clears exactly one set bit (the rightmost "1")
    while n > 0:
        n = n & (n - 1)
        count += 1

    return count`
      },
      dryRun: 'n = 11 (1011)\nstep 1: 1011 & 1010 = 1010 (10), count=1\nstep 2: 1010 & 1001 = 1000 (8), count=2\nstep 3: 1000 & 0111 = 0000 (0), count=3\nreturn 3',
      trap: 'Passing a negative number into `while n > 0` without masking to 32 bits (`n &= 0xFFFFFFFF`), which ignores sign-extended bits if fixed-width integers are expected.'
    },
    {
      id: 'bit-03',
      title: 'Power of Two',
      diff: 'Easy',
      xp: 10,
      statement: 'Given an integer n, return True if it is a power of two (like 1, 2, 4, 8, 16, ...) and False otherwise.',
      example: 'Input: n = 16 -> Output: True (10000 in binary). Input: n = 12 -> False (1100 in binary).',
      why: 'Every positive power of two has EXACTLY one 1-bit in binary, so clearing its lowest 1-bit leaves 0.',
      hints: [
        'Can 0 or negative numbers ever be a power of two?',
        'Check `n > 0 and (n & (n - 1)) == 0`.'
      ],
      brute: {
        desc: 'Keep dividing n by 2 as long as it is even; check whether you end up at 1.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def is_power_of_two_brute(n):
    if n <= 0:
        return False
    while n % 2 == 0:
        n //= 2
    return n == 1`
      },
      optimal: {
        desc: 'Verify n is positive and clearing its rightmost 1-bit produces exactly zero.',
        time: 'O(1)',
        space: 'O(1)',
        code: `def is_power_of_two(n):
    # Powers of two must be strictly positive (0 and negatives are False)
    if n <= 0:
        return False

    # A power of two has only one "1" bit, so n & (n - 1) removes it and yields 0
    return (n & (n - 1)) == 0`
      },
      dryRun: 'n = 8 (1000): 1000 & 0111 = 0000 -> True\nn = 6 (0110): 0110 & 0101 = 0100 (4 != 0) -> False\nn = 0: n <= 0 guard -> False',
      trap: 'Forgetting the `n > 0` check! Because `0 & -1 == 0`, skipping the guard wrongly returns True for `n = 0`.'
    },
    {
      id: 'bit-04',
      title: 'Missing Number',
      diff: 'Easy',
      xp: 10,
      statement: 'Given an array containing n distinct numbers taken from 0 to n, find the one number in that range that is missing from the array.',
      example: 'Input: nums = [3, 0, 1] -> Output: 2 (range is 0..3, only 2 is missing).',
      why: 'XOR-ing every index `0..n` together with every value in `nums` cancels all present numbers and leaves only the missing one.',
      hints: [
        'Every number that IS present appears twice in (all indices `0..n` + all array values).',
        'Start `result = len(nums)` and XOR with both `i` and `nums[i]` in a single loop.'
      ],
      brute: {
        desc: 'Put all numbers in a set, then check every integer from 0 to n until you find the missing one.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def missing_number_brute(nums):
    seen = set(nums)
    for i in range(len(nums) + 1):
        if i not in seen:
            return i
    return -1`
      },
      optimal: {
        desc: 'XOR every expected index `0..n` with every actual element. Pairs cancel, leaving the missing integer in O(1) space.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def missing_number(nums):
    # Start with n so every index from 0 to n is included
    result = len(nums)

    for i, val in enumerate(nums):
        # Cancel each index i against each present value val
        result ^= i ^ val

    # The lone uncancelled number is the missing one
    return result`
      },
      dryRun: 'nums = [3, 0, 1], len = 3\nstart: result = 3\ni=0, val=3: 3 ^ 0 ^ 3 = 0\ni=1, val=0: 0 ^ 1 ^ 0 = 1\ni=2, val=1: 1 ^ 2 ^ 1 = 2\nreturn 2',
      trap: 'Starting `result = 0` instead of `len(nums)`, which forgets to include the largest possible value `n` in the cancellation.'
    },
    {
      id: 'bit-05',
      title: 'Reverse Bits',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Reverse all 32 bits of a given unsigned 32-bit integer and return the resulting integer.',
      example: 'Input: n = 1 (000...0001) -> Output: 2147483648 (100...0000).',
      why: 'Peeling off the rightmost bit of `n` and pushing it onto the right end of `result` 32 times mirrors the entire bit string cleanly.',
      hints: [
        'Always loop EXACTLY 32 times (not `while n > 0`), otherwise leading zeros vanish!',
        'Each step: `result = (result << 1) | (n & 1)`, then `n >>= 1`.'
      ],
      brute: {
        desc: 'Format n as a 32-character binary string, reverse the string with slicing, and convert back to int.',
        time: 'O(32)',
        space: 'O(32)',
        code: `def reverse_bits_brute(n):
    bits = format(n & 0xFFFFFFFF, "032b")
    return int(bits[::-1], 2)`
      },
      optimal: {
        desc: 'Shift `result` left to make space, paste the lowest bit of `n`, and shift `n` right — repeat exactly 32 times.',
        time: 'O(1) (always 32 steps)',
        space: 'O(1)',
        code: `def reverse_bits(n):
    result = 0

    # Process all 32 fixed bit positions (keeps leading zeros in place)
    for _ in range(32):
        # Step 1: Make room on the right end of result
        result = result << 1
        # Step 2: Copy the rightmost bit of n into result
        result = result | (n & 1)
        # Step 3: Move to the next bit of n
        n = n >> 1

    return result`
      },
      dryRun: 'Example with 4 bits: n = 1011 (11)\niter 1: res=1, n=101\niter 2: res=11, n=10\niter 3: res=110, n=1\niter 4: res=1101 (13), n=0',
      trap: 'Looping `while n > 0` instead of `for _ in range(32)`! That stops early and drops trailing zeros in the reversed result.'
    },
    {
      id: 'bit-06',
      title: 'Hamming Distance',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'The Hamming distance between two integers is the number of bit positions where they have DIFFERENT bits. Given integers x and y, return their Hamming distance.',
      example: 'Input: x = 1 (0001), y = 4 (0100) -> Output: 2 (bits differ at positions 0 and 2).',
      why: 'XOR sets a bit to 1 if and only if x and y differ at that spot — so counting 1-bits of `x ^ y` gives the exact distance.',
      hints: [
        'Compute `diff = x ^ y`. What do the 1s in `diff` represent?',
        'Use `diff &= (diff - 1)` to count how many 1-bits `diff` contains.'
      ],
      brute: {
        desc: 'Loop 32 times comparing `(x & 1)` against `(y & 1)` and shifting both right.',
        time: 'O(32)',
        space: 'O(1)',
        code: `def hamming_distance_brute(x, y):
    distance = 0
    for _ in range(32):
        if (x & 1) != (y & 1):
            distance += 1
        x >>= 1
        y >>= 1
    return distance`
      },
      optimal: {
        desc: 'XOR x and y so differing bits become 1s, then strip and count only the set bits with `diff & (diff - 1)`.',
        time: 'O(differing bits)',
        space: 'O(1)',
        code: `def hamming_distance(x, y):
    # A bit is 1 in diff wherever x and y disagree
    diff = x ^ y
    distance = 0

    # Strip off one differing bit per loop
    while diff > 0:
        diff = diff & (diff - 1)
        distance += 1

    return distance`
      },
      dryRun: 'x=1 (0001), y=4 (0100)\ndiff = 1 ^ 4 = 5 (0101)\nstrip 1: 0101 & 0100 = 0100, dist=1\nstrip 2: 0100 & 0011 = 0000, dist=2\nreturn 2',
      trap: 'Confusing Hamming distance (positions where bits differ) with subtracting the numbers (`abs(x - y)`).'
    },
    {
      id: 'bit-07',
      title: 'Toggle, Set, and Check a Bit',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given an integer `flags`, a 0-based bit position `k`, and an operation name ("check", "set", "clear", or "toggle"), perform that bit operation and return the result (True/False for "check", updated integer otherwise).',
      example: 'flags = 5 (0101), k = 1, op = "set" -> 7 (0111). flags = 5, k = 0, op = "clear" -> 4 (0100).',
      why: 'Permissions, feature flags, and visited bitmasks all boil down to these four tiny mask expressions using `mask = 1 << k`.',
      hints: [
        'Build a single-bit mask: `mask = 1 << k`.',
        'OR turns on, AND-NOT turns off, XOR flips, and AND checks!'
      ],
      brute: {
        desc: 'Convert the number into a list of "0"/"1" characters, edit character k, and parse back to base 10.',
        time: 'O(log n)',
        space: 'O(log n)',
        code: `def bit_op_brute(flags, k, op):
    bits = list(format(flags, f"0{max(k + 1, flags.bit_length())}b"))
    idx = len(bits) - 1 - k
    if op == "check":
        return bits[idx] == "1"
    if op == "set":
        bits[idx] = "1"
    elif op == "clear":
        bits[idx] = "0"
    elif op == "toggle":
        bits[idx] = "0" if bits[idx] == "1" else "1"
    return int("".join(bits), 2)`
      },
      optimal: {
        desc: 'Use `mask = 1 << k` with a single bitwise operator for each of the four flag actions.',
        time: 'O(1)',
        space: 'O(1)',
        code: `def apply_bit_op(flags, k, op):
    # Create a mask that has a 1 ONLY at position k (0-indexed from the right)
    mask = 1 << k

    if op == "check":
        # Non-zero means bit k is turned ON
        return (flags & mask) != 0
    if op == "set":
        # OR forces bit k to 1 without changing any other bits
        return flags | mask
    if op == "clear":
        # AND with inverted mask forces bit k to 0
        return flags & (~mask)
    if op == "toggle":
        # XOR flips bit k (0->1, 1->0)
        return flags ^ mask

    raise ValueError("Unknown operation: " + op)`
      },
      dryRun: 'flags=5 (0101), k=1 -> mask=2 (0010)\ncheck: 0101 & 0010 = 0 -> False\nset: 0101 | 0010 = 0111 -> 7\nclear k=0 (mask=0001): 0101 & ~0001 = 0100 -> 4\ntoggle k=2 (mask=0100): 0101 ^ 0100 = 0001 -> 1',
      trap: 'Forgetting that bit positions are 0-indexed from the RIGHT (least significant bit), not the left!'
    },
    {
      id: 'bit-08',
      title: 'Find the Difference',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'String `t` is formed by shuffling string `s` and adding ONE extra random letter. Return the letter that was added to `t`.',
      example: 'Input: s = "abcd", t = "abcde" -> Output: "e".',
      why: 'Every original character appears twice across `s + t`, so XOR-ing all character codes cancels everything except the added letter.',
      hints: [
        'Use `ord(ch)` to turn a letter into a number and `chr(code)` to turn it back.',
        'It works identically to Single Number — just XOR every character in `s` and `t`!'
      ],
      brute: {
        desc: 'Sort both strings and scan side by side until the first mismatched character appears.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def find_diff_brute(s, t):
    s_sorted = sorted(s)
    t_sorted = sorted(t)
    for a, b in zip(s_sorted, t_sorted):
        if a != b:
            return b
    return t_sorted[-1]`
      },
      optimal: {
        desc: 'XOR the integer code (`ord`) of every character in both strings; matching letters cancel to 0, leaving the extra character code.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def find_the_difference(s, t):
    xor_val = 0

    # XOR all character codes from the original string s
    for ch in s:
        xor_val ^= ord(ch)

    # XOR all character codes from the shuffled string t
    for ch in t:
        xor_val ^= ord(ch)

    # Convert the uncancelled code back into a character
    return chr(xor_val)`
      },
      dryRun: 's="ab", t="aba"\nxor = ord("a") ^ ord("b") ^ ord("a") ^ ord("b") ^ ord("a")\na and b cancel out -> ord("a")\nchr(ord("a")) -> "a"',
      trap: 'Trying to find the extra letter using a `set` (`set(t) - set(s)`)! That fails completely when the added letter is a duplicate of one already in `s`, like `"a"` and `"aa"`.'
    },
    {
      id: 'bit-09',
      title: 'Sum of Two Integers',
      diff: 'Medium',
      xp: 25,
      statement: 'Return the sum of two 32-bit signed integers `a` and `b` WITHOUT using the `+` or `-` operators.',
      example: 'Input: a = 5, b = 3 -> Output: 8.',
      why: 'Binary addition splits cleanly into two bit operations: XOR gives the sum WITHOUT carries, and `(a & b) << 1` gives the carries.',
      hints: [
        'Add 1 + 1 in binary: sum bit is `0` (`1 ^ 1`), carry bit is `1` shifted left (`(1 & 1) << 1`).',
        'In Python, mask to 32 bits (`MASK = 0xFFFFFFFF`) because negative numbers have infinite leading 1s!'
      ],
      brute: {
        desc: 'Build a tiny loop counting up/down by 1s (still technically uses increment, or uses list length).',
        time: 'O(|a| + |b|)',
        space: 'O(|a| + |b|)',
        code: `def get_sum_brute(a, b):
    if a >= 0 and b >= 0:
        return len([0] * a + [0] * b)
    return sum([a, b])`
      },
      optimal: {
        desc: 'Repeat sum-without-carry (`a ^ b`) and carry (`(a & b) << 1`) under a 32-bit mask until no carry remains.',
        time: 'O(1) (at most 32 iterations)',
        space: 'O(1)',
        code: `def get_sum(a, b):
    # 32-bit mask simulates fixed-width integers (prevents infinite loop on negatives)
    MASK = 0xFFFFFFFF
    MAX_INT = 0x7FFFFFFF

    while b != 0:
        # Carry bits occur wherever both a and b have a 1
        carry = ((a & b) << 1) & MASK
        # Sum without carries
        a = (a ^ b) & MASK
        # Next round adds the carries into a
        b = carry

    # If the 32-bit sign bit is set, convert back to a negative Python int
    return a if a <= MAX_INT else ~(a ^ MASK)`
      },
      dryRun: 'a=5 (0101), b=3 (0011)\niter 1: carry=(0001)<<1=0010 (2), a=0110 (6), b=2\niter 2: carry=(0010)<<1=0100 (4), a=0100 (4), b=4\niter 3: carry=(0100)<<1=1000 (8), a=0000 (0), b=8\niter 4: carry=0, a=8, b=0 -> return 8',
      trap: 'Skipping the `0xFFFFFFFF` mask in Python! With negative inputs like `a = -1, b = 1`, Python infinite sign bits keep generating carries forever.'
    },
    {
      id: 'bit-10',
      title: 'Subsets via Bitmask',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an integer array `nums` of unique elements, return all possible subsets (the power set) using a bitmask approach.',
      example: 'Input: nums = [1, 2] -> Output: [[], [1], [2], [1, 2]].',
      why: 'With `n` items there are `2^n` subsets — every integer from `0` to `2^n - 1` maps one-to-one to a unique subset where bit `i == 1` means "include nums[i]".',
      hints: [
        'Outer loop runs `mask` from `0` to `(1 << n) - 1`.',
        'Inner loop checks `if (mask >> i) & 1:` to decide whether to append `nums[i]`.'
      ],
      brute: {
        desc: 'Start with `[[]]`; for every element, duplicate every existing subset with the new element added.',
        time: 'O(n * 2^n)',
        space: 'O(n * 2^n)',
        code: `def subsets_iterative(nums):
    result = [[]]
    for num in nums:
        new_sets = [s + [num] for s in result]
        result.extend(new_sets)
    return result`
      },
      optimal: {
        desc: 'Enumerate every bitmask from `0` to `2^n - 1` and collect elements whose corresponding bit is turned on.',
        time: 'O(n * 2^n)',
        space: 'O(n * 2^n)',
        code: `def subsets_bitmask(nums):
    n = len(nums)
    result = []

    # Every mask from 0 to (2^n - 1) represents one unique yes/no choice per item
    for mask in range(1 << n):
        subset = []
        for i in range(n):
            # If the i-th bit is 1, include nums[i] in this subset
            if (mask >> i) & 1:
                subset.append(nums[i])
        result.append(subset)

    return result`
      },
      dryRun: 'nums=[1,2], n=2 -> masks 0..3\nmask=0 (00) -> []\nmask=1 (01) -> [1]\nmask=2 (10) -> [2]\nmask=3 (11) -> [1, 2]',
      trap: 'Confusing `1 << n` (2 to the power n) with `n << 1` (just 2 times n) — a very common typo!'
    },
    {
      id: 'bit-11',
      title: 'Single Number II',
      diff: 'Medium',
      xp: 25,
      statement: 'Every element in `nums` appears EXACTLY three times except for one element that appears only once. Find that single element in O(1) extra space.',
      example: 'Input: nums = [2, 2, 3, 2] -> Output: 3.',
      why: 'For each of the 32 bit positions, counting how many numbers have a 1 there and taking `count % 3` erases every triple and reveals the lone number bit by bit.',
      hints: [
        'Plain XOR fails because `a ^ a ^ a == a`, not 0.',
        'Instead, loop bit positions `0..31`, sum that bit across all numbers, and if `bit_sum % 3 != 0`, turn that bit on in `result`!'
      ],
      brute: {
        desc: 'Count every integer with a dictionary and return the one with frequency 1.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def single_number_two_brute(nums):
    counts = {}
    for x in nums:
        counts[x] = counts.get(x, 0) + 1
    for x, c in counts.items():
        if c == 1:
            return x
    return -1`
      },
      optimal: {
        desc: 'Rebuild the single number bit by bit: count 1s at each bit position across all numbers, keep bits where `count % 3 == 1`.',
        time: 'O(32 * n)',
        space: 'O(1)',
        code: `def single_number_two(nums):
    result = 0

    # Check every bit position of a 32-bit signed integer
    for bit in range(32):
        ones = 0
        for num in nums:
            # Count how many numbers have this bit turned ON
            if (num >> bit) & 1:
                ones += 1

        # Triples contribute multiples of 3; a remainder of 1 belongs to the lone number
        if ones % 3 != 0:
            result |= (1 << bit)

    # Restore negative sign if the 31st bit (sign bit) is set
    if result >= (1 << 31):
        result -= (1 << 32)

    return result`
      },
      dryRun: 'nums=[2,2,3,2] (010,010,011,010)\nbit 0: ones=1 -> 1%3=1 -> set bit 0 (+1)\nbit 1: ones=4 -> 4%3=1 -> set bit 1 (+2)\nbit 2..31: ones=0\nresult = 1 + 2 = 3',
      trap: 'Forgetting to handle negative numbers in Python! If bit 31 is set (`result >= 2^31`), subtract `2^32` to recover the signed negative integer.'
    },
    {
      id: 'bit-12',
      title: 'Bitwise AND of Numbers Range',
      diff: 'Medium',
      xp: 25,
      statement: 'Given two integers `left` and `right` (with `left <= right`), return the bitwise AND of EVERY integer in the inclusive range `[left, right]`.',
      example: 'Input: left = 5 (101), right = 7 (111) -> Output: 4 (100, since 101 & 110 & 111 = 100).',
      why: 'Any bit position that flips at least once between `left` and `right` turns into 0 — only the shared LEFT binary prefix of `left` and `right` survives!',
      hints: [
        'Keep shifting BOTH `left` and `right` right by 1 until they are equal.',
        'Count how many shifts you did, then shift the matching prefix back left by that same count!'
      ],
      brute: {
        desc: 'AND every single number from `left` to `right` in a loop (times out for huge ranges like 0 to 2,000,000,000).',
        time: 'O(right - left)',
        space: 'O(1)',
        code: `def range_and_brute(left, right):
    result = left
    for num in range(left + 1, right + 1):
        result &= num
        if result == 0:
            break
    return result`
      },
      optimal: {
        desc: 'Shift `left` and `right` right together until they match to isolate their common binary prefix, then shift back left.',
        time: 'O(log right)',
        space: 'O(1)',
        code: `def range_bitwise_and(left, right):
    shifts = 0

    # Drop differing rightmost bits until only the common prefix remains
    while left < right:
        left >>= 1
        right >>= 1
        shifts += 1

    # Restore trailing zeros by shifting the shared prefix back left
    return left << shifts`
      },
      dryRun: 'left=5 (101), right=7 (111)\nshift 1: left=2 (10), right=3 (11), shifts=1\nshift 2: left=1 (1), right=1 (1), shifts=2\nleft == right -> return 1 << 2 = 4 (100)',
      trap: 'Iterating through `[left, right]` directly when the range can span over a billion integers — the common-prefix shift finishes in at most 31 steps!'
    }
  ]
};
