window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['arrays'] = {
  slug: 'arrays',
  icon: '📊',
  name: 'Arrays & Prefix Sum',
  plain: 'An array stores items side by side in numbered slots. A prefix sum keeps a running total from the start so you can answer "what is the sum of this slice?" in one quick subtraction instead of re-adding everything.',
  analogy: 'Imagine writing down your total bank balance at the end of every day. To find how much you spent between Tuesday and Friday, you just subtract Tuesday\'s total from Friday\'s total instead of re-adding every single receipt.',
  triggers: 'running total, sum of subarray, range sum, left sum equals right sum, profit from buy and sell, product except self, cumulative, altitude',
  toolbox: 'len(nums) = count items | nums[i] = item at index i | total += x = keep running sum | prefix[r+1] - prefix[l] = slice sum from l to r | max(best, cur) = track biggest | min(low, cur) = track smallest',
  trap: 'Off-by-one errors! Remember Python lists start at index 0. When building a prefix array of running sums, adding one extra 0 at the front (length n + 1) prevents messy "if index == 0" checks.',
  template: `def build_prefix_sums(nums):
    # Start with a 0 so slice sums from index 0 need no special case
    prefix = [0]
    running_total = 0

    for value in nums:
        running_total += value
        prefix.append(running_total)

    return prefix


def range_sum(prefix, left, right):
    # Sum of original nums[left : right + 1]
    return prefix[right + 1] - prefix[left]`,
  questions: [
    {
      id: 'arr-01',
      title: 'Running Sum of 1D Array',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of numbers, return a new list where each spot holds the total of all numbers from the beginning up to (and including) that spot.',
      example: 'Input: [1, 2, 3, 4] -> Output: [1, 3, 6, 10] (1, 1+2, 1+2+3, 1+2+3+4)',
      why: 'This is the purest form of a prefix sum: carrying one running total forward step by step.',
      hints: [
        'If you already know the sum of the first 3 items, how do you get the sum of the first 4?',
        'Keep a single variable running_total starting at 0, add each number to it, and append it to your answer list.'
      ],
      brute: {
        desc: 'For every position, loop all the way back from index 0 to add every number up to that position.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def running_sum_brute(nums):
    result = []
    for i in range(len(nums)):
        total = 0
        for j in range(i + 1):
            total += nums[j]
        result.append(total)
    return result`
      },
      optimal: {
        desc: 'Reuse the previous total by adding only the new number at each step.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def running_sum(nums):
    # Store each running total as we go
    result = []
    # Keep track of the sum so far
    running_total = 0

    for value in nums:
        # Add the current number to our running total
        running_total += value
        # Save this checkpoint in the answer list
        result.append(running_total)

    return result`
      },
      dryRun: `nums = [1, 2, 3, 4], running_total = 0, result = []
value = 1 -> running_total = 1, result = [1]
value = 2 -> running_total = 3, result = [1, 3]
value = 3 -> running_total = 6, result = [1, 3, 6]
value = 4 -> running_total = 10, result = [1, 3, 6, 10]`,
      trap: 'Modifying the input list directly can surprise callers if they still need the original numbers; building a new result list is safer and clearer.'
    },
    {
      id: 'arr-02',
      title: 'Find the Largest Number',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a non-empty list of numbers (which can include negative numbers), return the biggest number in the list without calling Python\'s built-in max().',
      example: 'Input: [-5, -2, -9, -1] -> Output: -1 (-1 is greater than -2, -5, and -9)',
      why: 'Scanning an array once while maintaining a "best so far" variable is the core array traversal habit.',
      hints: [
        'What should your starting best value be if all numbers in the list are negative?',
        'Initialize best to nums[0], then compare every remaining number against best.'
      ],
      brute: {
        desc: 'Sort the entire list and pick the last item.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def find_largest_brute(nums):
    sorted_nums = sorted(nums)
    return sorted_nums[-1]`
      },
      optimal: {
        desc: 'Walk through the list once and update best whenever you see a bigger value.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def find_largest(nums):
    # Start with the very first number (works even if all numbers are negative)
    best = nums[0]

    # Check every remaining number in the list
    for value in nums[1:]:
        # If this number beats our record, update the record
        if value > best:
            best = value

    return best`
      },
      dryRun: `nums = [-5, -2, -9, -1], best = -5
value = -2 -> -2 > -5, best = -2
value = -9 -> -9 > -2 is False, best = -2
value = -1 -> -1 > -2, best = -1
return -1`,
      trap: 'Starting best = 0 breaks on all-negative lists like [-5, -2, -9] because 0 would wrongly win even though it is not in the list.'
    },
    {
      id: 'arr-03',
      title: 'Count Even Numbers in a List',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of whole numbers, count how many of them are even (divisible by 2 with no remainder). Remember that 0 and negative even numbers like -4 count as even too.',
      example: 'Input: [3, 4, 0, -2, 7] -> Output: 3 (4, 0, and -2 are even)',
      why: 'Single-pass counting over an array builds the loop-and-accumulator habit used in nearly every array problem.',
      hints: [
        'In Python, the remainder operator % tells you what is left over after dividing.',
        'Check if value % 2 == 0 and increase your counter by 1.'
      ],
      brute: {
        desc: 'Build a separate list of all even numbers and then return its length.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def count_evens_brute(nums):
    evens = []
    for value in nums:
        if value % 2 == 0:
            evens.append(value)
    return len(evens)`
      },
      optimal: {
        desc: 'Count even numbers on the fly with one integer variable instead of storing a whole extra list.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def count_evens(nums):
    # Track how many even numbers we have found
    count = 0

    for value in nums:
        # Remainder 0 after dividing by 2 means the number is even
        if value % 2 == 0:
            count += 1

    return count`
      },
      dryRun: `nums = [3, 4, 0, -2, 7], count = 0
value = 3 -> 3 % 2 = 1 (odd), count = 0
value = 4 -> 4 % 2 = 0 (even), count = 1
value = 0 -> 0 % 2 = 0 (even), count = 2
value = -2 -> -2 % 2 = 0 (even), count = 3
value = 7 -> 7 % 2 = 1 (odd), count = 3`,
      trap: 'Confusing "value is even" (value % 2 == 0) with "index is even" (i % 2 == 0). Loop directly over the values when you do not need the index.'
    },
    {
      id: 'arr-04',
      title: 'Find the Highest Altitude',
      diff: 'Easy',
      xp: 10,
      statement: 'A biker starts a trip at altitude 0. You are given a list called gain where gain[i] is the change in altitude on step i (positive means uphill, negative means downhill). Return the highest altitude reached during the whole trip.',
      example: 'Input: [-5, 1, 5, 0, -7] -> Output: 1 (altitudes are 0, -5, -4, 1, 1, -6)',
      why: 'Every altitude is just a prefix sum of the gains, and we track the maximum running sum along the way.',
      hints: [
        'Remember the biker starts at altitude 0 before taking any step.',
        'Keep two variables: current_altitude and highest_altitude, both starting at 0.'
      ],
      brute: {
        desc: 'Build a full list of every altitude visited, then return the maximum value in that list.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def highest_altitude_brute(gain):
    altitudes = [0]
    for change in gain:
        altitudes.append(altitudes[-1] + change)
    return max(altitudes)`
      },
      optimal: {
        desc: 'Track only the current altitude and the highest altitude seen so far as you walk through gain.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def highest_altitude(gain):
    # The biker always starts at sea level (altitude 0)
    current = 0
    highest = 0

    for change in gain:
        # Update altitude after this leg of the trip
        current += change
        # Record a new peak if we climbed higher than ever before
        if current > highest:
            highest = current

    return highest`
      },
      dryRun: `gain = [-5, 1, 5, 0, -7], current = 0, highest = 0
change = -5 -> current = -5, highest = 0
change = 1  -> current = -4, highest = 0
change = 5  -> current = 1,  highest = 1
change = 0  -> current = 1,  highest = 1
change = -7 -> current = -6, highest = 1`,
      trap: 'Forgetting that the starting altitude 0 counts! If all gains are negative (like [-4, -3]), the highest altitude is 0, not -4.'
    },
    {
      id: 'arr-05',
      title: 'Range Sum Query (Immutable)',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a fixed list of numbers and a list of queries (left, right), return the sum of the numbers from index left through index right (inclusive) for every query.',
      example: 'Input: nums = [2, 4, 1, 3, 5], queries = [(1, 3), (0, 2)] -> Output: [8, 7] (4+1+3=8 and 2+4+1=7)',
      why: 'Precomputing a prefix sum array turns every single range-sum query from a slow loop into one instant subtraction.',
      hints: [
        'If you build prefix = [0, 2, 6, 7, 10, 15], how can you get 4 + 1 + 3 from two entries in prefix?',
        'The sum of nums[left..right] equals prefix[right + 1] - prefix[left].'
      ],
      brute: {
        desc: 'For each query, loop from left to right and add the numbers all over again.',
        time: 'O(n * q)',
        space: 'O(q)',
        code: `def range_sums_brute(nums, queries):
    answers = []
    for left, right in queries:
        total = 0
        for i in range(left, right + 1):
            total += nums[i]
        answers.append(total)
    return answers`
      },
      optimal: {
        desc: 'Build a prefix sum list once with a leading 0, then answer every query with one subtraction.',
        time: 'O(n + q)',
        space: 'O(n + q)',
        code: `def range_sums(nums, queries):
    # Leading 0 means prefix[k] is the sum of the first k numbers
    prefix = [0]
    for value in nums:
        prefix.append(prefix[-1] + value)

    # Answer each query in O(1) time using one subtraction
    answers = []
    for left, right in queries:
        slice_sum = prefix[right + 1] - prefix[left]
        answers.append(slice_sum)

    return answers`
      },
      dryRun: `nums = [2, 4, 1, 3, 5]
prefix = [0, 2, 6, 7, 10, 15]
query (1, 3): prefix[4] - prefix[1] = 10 - 2 = 8
query (0, 2): prefix[3] - prefix[0] = 7 - 0 = 7
return [8, 7]`,
      trap: 'Writing prefix[right] - prefix[left] instead of prefix[right + 1] - prefix[left] accidentally leaves out nums[right] (and fails when left is 0).'
    },
    {
      id: 'arr-06',
      title: 'Find Pivot Index',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Find the leftmost index where the sum of all numbers strictly to its left equals the sum of all numbers strictly to its right. Return -1 if no such index exists.',
      example: 'Input: [1, 7, 3, 6, 5, 6] -> Output: 3 (left: 1+7+3 = 11, right: 5+6 = 11)',
      why: 'Knowing the total sum ahead of time lets you compute the right sum instantly from the left prefix sum.',
      hints: [
        'At any index i, left_sum + nums[i] + right_sum always equals total_sum.',
        'Rearrange that to right_sum = total_sum - left_sum - nums[i], and check if it equals left_sum.'
      ],
      brute: {
        desc: 'For every index, sum everything to its left and everything to its right separately.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def pivot_index_brute(nums):
    for i in range(len(nums)):
        left_sum = sum(nums[:i])
        right_sum = sum(nums[i + 1:])
        if left_sum == right_sum:
            return i
    return -1`
      },
      optimal: {
        desc: 'Compute total_sum once, then walk left to right maintaining left_sum and checking the balance equation.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def pivot_index(nums):
    # Compute the total sum once up front
    total_sum = sum(nums)
    # Sum of elements strictly to the left of index i
    left_sum = 0

    for i, value in enumerate(nums):
        # Everything not on the left and not at i must be on the right
        right_sum = total_sum - left_sum - value

        # Return the very first balanced index we find
        if left_sum == right_sum:
            return i

        # Now move value into left_sum before advancing to the next index
        left_sum += value

    return -1`
      },
      dryRun: `nums = [1, 7, 3, 6, 5, 6], total_sum = 28
i = 0, val = 1: left = 0, right = 27 (no) -> left = 1
i = 1, val = 7: left = 1, right = 20 (no) -> left = 8
i = 2, val = 3: left = 8, right = 17 (no) -> left = 11
i = 3, val = 6: left = 11, right = 11 (YES!) -> return 3`,
      trap: 'Adding value to left_sum BEFORE checking if left_sum == right_sum accidentally includes the pivot number itself on the left side.'
    },
    {
      id: 'arr-07',
      title: 'Best Time to Buy and Sell Stock',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of daily stock prices, pick one day to buy and a later day to sell to make the largest possible profit. Return 0 if no profit can be made.',
      example: 'Input: [7, 1, 5, 3, 6, 4] -> Output: 5 (buy at 1 on day 1, sell at 6 on day 4)',
      why: 'Just like a running sum tracks past totals, tracking a running minimum remembers the cheapest past price to buy at.',
      hints: [
        'If you sell today, which past day would you wish you had bought on?',
        'Keep min_price so far, compute today\'s profit (price - min_price), and update max_profit.'
      ],
      brute: {
        desc: 'Try every possible pair of buy day and later sell day to find the biggest difference.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def max_profit_brute(prices):
    best = 0
    for buy in range(len(prices)):
        for sell in range(buy + 1, len(prices)):
            profit = prices[sell] - prices[buy]
            if profit > best:
                best = profit
    return best`
      },
      optimal: {
        desc: 'Walk through the prices once, tracking the lowest price seen so far and the best profit possible if you sell today.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def max_profit(prices):
    # Track the cheapest buying price we have seen so far
    min_price = float('inf')
    # Start best profit at 0 (meaning "don't buy at all")
    best_profit = 0

    for price in prices:
        # Update our cheapest day to buy if today is lower
        if price < min_price:
            min_price = price
        else:
            # Check how much profit we would make by selling today
            profit = price - min_price
            if profit > best_profit:
                best_profit = profit

    return best_profit`
      },
      dryRun: `prices = [7, 1, 5, 3, 6, 4], min_price = inf, best_profit = 0
price = 7 -> min_price = 7
price = 1 -> min_price = 1
price = 5 -> profit = 4, best_profit = 4
price = 3 -> profit = 2, best_profit = 4
price = 6 -> profit = 5, best_profit = 5
price = 4 -> profit = 3, best_profit = 5`,
      trap: 'Buying on the global minimum and selling on the global maximum fails when the maximum comes BEFORE the minimum (e.g., [9, 2, 5]). You must track min_price left to right.'
    },
    {
      id: 'arr-08',
      title: 'Move Zeroes to the End',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of numbers, move all the 0s to the end of the list in-place while keeping the non-zero numbers in their original relative order.',
      example: 'Input: [0, 1, 0, 3, 12] -> Output: [1, 3, 12, 0, 0]',
      why: 'Using a write index lets you compact the array cleanly in a single pass without creating a copy.',
      hints: [
        'Think of a pointer write_pos showing where the next non-zero number belongs.',
        'Whenever you find a non-zero number at index i, swap it with nums[write_pos] and advance write_pos.'
      ],
      brute: {
        desc: 'Collect all non-zero numbers in one list, count the zeroes, and combine them.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def move_zeroes_brute(nums):
    non_zeros = [x for x in nums if x != 0]
    zero_count = len(nums) - len(non_zeros)
    result = non_zeros + [0] * zero_count
    for i in range(len(nums)):
        nums[i] = result[i]
    return nums`
      },
      optimal: {
        desc: 'Swap every non-zero value forward to the next open slot tracked by write_pos.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def move_zeroes(nums):
    # Index where the next non-zero number should be placed
    write_pos = 0

    for read_pos in range(len(nums)):
        # When we spot a non-zero number, move it to write_pos
        if nums[read_pos] != 0:
            nums[write_pos], nums[read_pos] = nums[read_pos], nums[write_pos]
            write_pos += 1

    return nums`
      },
      dryRun: `nums = [0, 1, 0, 3, 12], write_pos = 0
read = 0 (0): skip
read = 1 (1): swap idx 0 and 1 -> [1, 0, 0, 3, 12], write_pos = 1
read = 2 (0): skip
read = 3 (3): swap idx 1 and 3 -> [1, 3, 0, 0, 12], write_pos = 2
read = 4 (12): swap idx 2 and 4 -> [1, 3, 12, 0, 0], write_pos = 3`,
      trap: 'Removing items with nums.remove(0) inside a loop skips neighbors and turns an O(n) task into O(n^2). Use a write index instead.'
    },
    {
      id: 'arr-09',
      title: 'Product of Array Except Self',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of numbers, return a new list where result[i] is the product of all numbers EXCEPT nums[i]. Solve it without using division (because zeroes can appear in the list!).',
      example: 'Input: [1, 2, 3, 4] -> Output: [24, 12, 8, 6]',
      why: 'It is the multiplication twin of prefix sum: every answer is just (product of everything left) times (product of everything right).',
      hints: [
        'For any index i, you only need two things: the product before i and the product after i.',
        'Do one left-to-right pass storing prefix products in result, then one right-to-left pass multiplying by a running suffix product.'
      ],
      brute: {
        desc: 'For each index i, multiply every other index j != i in an inner loop.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def product_except_self_brute(nums):
    result = []
    for i in range(len(nums)):
        prod = 1
        for j in range(len(nums)):
            if i != j:
                prod *= nums[j]
        result.append(prod)
    return result`
      },
      optimal: {
        desc: 'First pass writes the product of all items to the left; second pass multiplies by the product of all items to the right.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def product_except_self(nums):
    n = len(nums)
    # This will hold our final answers (starting with 1s)
    result = [1] * n

    # Pass 1 (left -> right): store product of all items strictly to the left
    left_product = 1
    for i in range(n):
        result[i] = left_product
        left_product *= nums[i]

    # Pass 2 (right -> left): multiply by product of all items strictly to the right
    right_product = 1
    for i in range(n - 1, -1, -1):
        result[i] *= right_product
        right_product *= nums[i]

    return result`
      },
      dryRun: `nums = [1, 2, 3, 4]
After left pass:  result = [1, 1, 2, 6]
Right pass:
i=3: result[3] = 6*1 = 6,   right = 4
i=2: result[2] = 2*4 = 8,   right = 12
i=1: result[1] = 1*12 = 12, right = 24
i=0: result[0] = 1*24 = 24, right = 24`,
      trap: 'Trying total_product // nums[i] crashes with ZeroDivisionError if the list contains a 0. The two-pass prefix/suffix method handles zero, one, or many zeroes automatically.'
    },
    {
      id: 'arr-10',
      title: 'Maximum Subarray (Kadane\'s Algorithm)',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of integers (positive, negative, or zero), find the contiguous slice (at least 1 number) that has the largest possible sum, and return that sum.',
      example: 'Input: [-2, 1, -3, 4, -1, 2, 1, -5, 4] -> Output: 6 (subarray [4, -1, 2, 1])',
      why: 'At each step you ask one simple running-sum question: is it better to extend the previous slice or start fresh right here?',
      hints: [
        'If your running sum ever drops below 0, would adding it to the next number help or hurt?',
        'At each value, set current_sum = max(value, current_sum + value), then update best_sum.'
      ],
      brute: {
        desc: 'Check every possible starting and ending index and sum each slice.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def max_subarray_brute(nums):
    best = nums[0]
    for start in range(len(nums)):
        total = 0
        for end in range(start, len(nums)):
            total += nums[end]
            if total > best:
                best = total
    return best`
      },
      optimal: {
        desc: 'Use Kadane\'s idea: extend the current slice if it helps, or restart at the current number if the past sum drags you down.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def max_subarray(nums):
    # Both start at the first number (handles all-negative arrays cleanly)
    current_sum = nums[0]
    best_sum = nums[0]

    for value in nums[1:]:
        # Choice: start fresh at value, OR extend the previous subarray
        current_sum = max(value, current_sum + value)
        # Keep the biggest subarray sum seen anywhere
        best_sum = max(best_sum, current_sum)

    return best_sum`
      },
      dryRun: `nums = [-2, 1, -3, 4, -1, 2, 1]
start: cur = -2, best = -2
val = 1:  cur = max(1, -1) = 1,  best = 1
val = -3: cur = max(-3, -2) = -2, best = 1
val = 4:  cur = max(4, 2) = 4,   best = 4
val = -1: cur = max(-1, 3) = 3,  best = 4
val = 2:  cur = max(2, 5) = 5,   best = 5
val = 1:  cur = max(1, 6) = 6,   best = 6`,
      trap: 'Initializing best_sum = 0 breaks when all numbers are negative (like [-3, -1, -2]), where the true answer is -1.'
    },
    {
      id: 'arr-11',
      title: 'Subarray Sum Equals K',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of integers (may include negatives and zeroes) and a target integer k, count how many contiguous subarrays add up to exactly k.',
      example: 'Input: nums = [1, 2, 3, -1, 1], k = 3 -> Output: 3 ([1, 2], [3], and [3, -1, 1])',
      why: 'A subarray sums to k whenever (current prefix sum - k) has appeared as an earlier prefix sum.',
      hints: [
        'Sliding window fails here because negative numbers can make the sum go down as well as up.',
        'Store a dictionary seen_sums mapping each prefix sum to how many times it appeared, starting with {0: 1}.'
      ],
      brute: {
        desc: 'Try every starting index and keep adding elements forward, counting every time the sum hits k.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def subarray_sum_brute(nums, k):
    count = 0
    for start in range(len(nums)):
        total = 0
        for end in range(start, len(nums)):
            total += nums[end]
            if total == k:
                count += 1
    return count`
      },
      optimal: {
        desc: 'Track how many times each prefix sum has appeared so far; every prior occurrence of (running_sum - k) marks a valid subarray ending right here.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def subarray_sum(nums, k):
    # Empty prefix has sum 0 once (handles subarrays starting at index 0)
    seen_sums = {0: 1}
    running_sum = 0
    count = 0

    for value in nums:
        running_sum += value
        # If running_sum - k happened before, the slice in between sums to k
        needed = running_sum - k
        if needed in seen_sums:
            count += seen_sums[needed]

        # Record the current running sum for future indices
        seen_sums[running_sum] = seen_sums.get(running_sum, 0) + 1

    return count`
      },
      dryRun: `nums = [1, 2, 3, -1, 1], k = 3, seen = {0: 1}, count = 0
val = 1: sum=1, need=-2 (0) -> seen={0:1, 1:1}
val = 2: sum=3, need=0 (1) -> count=1, seen={0:1, 1:1, 3:1}
val = 3: sum=6, need=3 (1) -> count=2, seen={0:1, 1:1, 3:1, 6:1}
val = -1: sum=5, need=2 (0) -> seen[5]=1
val = 1: sum=6, need=3 (1) -> count=3, seen[6]=2`,
      trap: 'Forgetting to seed seen_sums = {0: 1} misses every subarray that begins at index 0! Also always check `needed` BEFORE recording the current `running_sum` (crucial when k = 0).'
    },
    {
      id: 'arr-12',
      title: 'Contiguous Array (Equal 0s and 1s)',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list containing only 0s and 1s, find the length of the longest contiguous subarray that has the exact same number of 0s and 1s.',
      example: 'Input: [0, 1, 0, 0, 1, 1, 0] -> Output: 6 (index 1 to 6: [1, 0, 0, 1, 1, 0])',
      why: 'If you treat every 0 as -1 and every 1 as +1, "equal 0s and 1s" magically becomes "prefix sum returned to a value we saw before".',
      hints: [
        'If you add +1 for each 1 and -1 for each 0, what is the sum of a balanced slice?',
        'Remember the FIRST index where each balance value appears so that (current_index - first_index) is as large as possible.'
      ],
      brute: {
        desc: 'Check every subarray, count its 0s and 1s, and keep the longest equal one.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def find_max_length_brute(nums):
    best = 0
    for start in range(len(nums)):
        zeros = 0
        ones = 0
        for end in range(start, len(nums)):
            if nums[end] == 0:
                zeros += 1
            else:
                ones += 1
            if zeros == ones:
                best = max(best, end - start + 1)
    return best`
      },
      optimal: {
        desc: 'Convert 0 -> -1 and 1 -> +1 mentally, and record the earliest index for each balance score.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def find_max_length(nums):
    # Before index 0 (position -1), the balance of 1s minus 0s is 0
    first_seen = {0: -1}
    balance = 0
    best_length = 0

    for i, value in enumerate(nums):
        # Treat 1 as +1 and 0 as -1
        if value == 1:
            balance += 1
        else:
            balance -= 1

        if balance in first_seen:
            # Everything after first_seen[balance] up to i is balanced
            length = i - first_seen[balance]
            best_length = max(best_length, length)
        else:
            # Save only the FIRST index so future slices are as long as possible
            first_seen[balance] = i

    return best_length`
      },
      dryRun: `nums = [0, 1, 0, 0, 1, 1, 0], first_seen = {0: -1}
i=0 (0): bal=-1, save -1:0
i=1 (1): bal=0, seen at -1 -> len = 1-(-1) = 2, best=2
i=2 (0): bal=-1, seen at 0 -> len = 2-0 = 2, best=2
i=3 (0): bal=-2, save -2:3
i=4 (1): bal=-1, seen at 0 -> len = 4-0 = 4, best=4
i=5 (1): bal=0, seen at -1 -> len = 5-(-1) = 6, best=6
i=6 (0): bal=-1, seen at 0 -> len = 6-0 = 6, best=6`,
      trap: 'Overwriting first_seen[balance] every time you see it shortens future matches. Only store the balance the FIRST time it appears.'
    }
  ]
};
