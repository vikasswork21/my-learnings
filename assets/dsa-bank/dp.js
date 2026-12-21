window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['dp'] = {
  slug: 'dp',
  icon: '🧠',
  name: 'Dynamic Programming',
  plain: 'Dynamic Programming (DP) just means solving a big problem by breaking it into smaller overlapping subproblems and writing down each answer so you never do the same work twice. Instead of blindly retrying every branch, you build the answer step by step.',
  analogy: 'Imagine someone asks you "What is 1 + 1 + 1 + 1 + 1?" You count to 5. Then they add one more "+ 1" and ask again. You do not recount from scratch — you remember 5 and instantly say 6!',
  triggers: 'number of ways, minimum/maximum cost, longest/shortest subsequence, can we reach, optimal choice, overlapping subproblems, take or skip, stair/grid paths.',
  toolbox: '1) Define state: what does dp[i] mean? | 2) Base case: dp[0], dp[1] | 3) Transition formula: how dp[i] uses earlier values | 4) Answer location: dp[-1] or max(dp) | Space trick: keep only last 2 vars if dp[i] only reads i-1 and i-2.',
  trap: 'Jumping straight to code before writing ONE clear English sentence saying what `dp[i]` represents. Also watch out for off-by-one array sizes (needing `n + 1` slots for `0..n`).',
  template: `def dp_template(n):
    # Step 1: Handle tiny base cases directly
    if n <= 1:
        return n

    # Step 2: Create table where dp[i] stores the answer for size i
    dp = [0] * (n + 1)
    dp[0] = 0
    dp[1] = 1

    # Step 3: Fill the table bottom-up using earlier answers
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]

    # Step 4: Return the final state
    return dp[n]`,
  questions: [
    {
      id: 'dp-01',
      title: 'Climbing Stairs',
      diff: 'Easy',
      xp: 10,
      statement: 'You are climbing a staircase with n steps. Each time you can climb either 1 step or 2 steps. How many distinct ways can you reach the top?',
      example: 'Input: n = 3 -> Output: 3 (the ways are 1+1+1, 1+2, and 2+1).',
      why: 'To land on step n, your last move had to come from step n - 1 or step n - 2 — so the ways overlap and add up.',
      hints: [
        'Write down answers for n = 1 (1), n = 2 (2), n = 3 (3), n = 4 (5). Spot the pattern?',
        'Only keep two variables (`prev2` and `prev1`) and slide forward one step at a time.'
      ],
      brute: {
        desc: 'Recursively branch into climbing 1 step or 2 steps from every position until hitting n (recomputes the same steps over and over).',
        time: 'O(2^n)',
        space: 'O(n)',
        code: `def climb_stairs_brute(n):
    if n <= 2:
        return n
    return climb_stairs_brute(n - 1) + climb_stairs_brute(n - 2)`
      },
      optimal: {
        desc: 'Build bottom-up by keeping only the counts for the last two steps — each new step is simply their sum.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def climb_stairs(n):
    # Base cases: 1 way for step 1, 2 ways for step 2
    if n <= 2:
        return n

    # prev2 = ways to reach (i - 2), prev1 = ways to reach (i - 1)
    prev2, prev1 = 1, 2

    # Compute ways for every step from 3 up to n
    for _ in range(3, n + 1):
        current = prev1 + prev2  # arrive by 1 step from prev1 or 2 steps from prev2
        prev2 = prev1
        prev1 = current

    return prev1`
      },
      dryRun: 'n = 4\nstart: prev2=1 (step 1), prev1=2 (step 2)\ni=3: current=2+1=3, prev2=2, prev1=3\ni=4: current=3+2=5, prev2=3, prev1=5\nreturn 5',
      trap: 'Plain recursion looks clean and passes small tests, then suddenly times out around n = 40 because the same subproblems get recalculated millions of times.'
    },
    {
      id: 'dp-02',
      title: 'Min Cost Climbing Stairs',
      diff: 'Easy',
      xp: 10,
      statement: 'Each step i has a price cost[i]. Once you pay it, you can climb 1 or 2 steps. You may start at step 0 or step 1. Return the minimum cost to reach the top (just past the last step).',
      example: 'Input: cost = [10, 15, 20] -> Output: 15 (start at index 1, pay 15, jump 2 steps to the top).',
      why: 'The cheapest way to reach step i depends only on the cheapest way to reach step i - 1 and step i - 2.',
      hints: [
        'Define `dp[i]` as the minimum cost to stand ON step i (before paying for i) or just arrive at step i.',
        'At the top `i = n`, you do not pay any cost — just take `min(dp[n - 1], dp[n - 2])`.'
      ],
      brute: {
        desc: 'Recursively try stepping +1 and +2 from both starting indices (0 and 1) and return the smallest total cost.',
        time: 'O(2^n)',
        space: 'O(n)',
        code: `def min_cost_brute(cost):
    n = len(cost)

    def helper(i):
        if i >= n:
            return 0
        return cost[i] + min(helper(i + 1), helper(i + 2))

    return min(helper(0), helper(1))`
      },
      optimal: {
        desc: 'Track the minimum cost to step onto the previous two stairs and roll forward to the top in one pass.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def min_cost_climbing_stairs(cost):
    # Base cases: cost to start standing at step 0 or step 1
    prev2 = 0  # minimum cost to reach step 0 (free start)
    prev1 = 0  # minimum cost to reach step 1 (free start)

    # Calculate minimum cost to reach step i (from 2 up to top = len(cost))
    for i in range(2, len(cost) + 1):
        from_one_back = prev1 + cost[i - 1]  # pay step i-1 and jump 1
        from_two_back = prev2 + cost[i - 2]  # pay step i-2 and jump 2
        current = min(from_one_back, from_two_back)
        prev2 = prev1
        prev1 = current

    # prev1 now holds the cheapest cost to reach the top
    return prev1`
      },
      dryRun: 'cost = [10, 15, 20]\nstart: prev2=0, prev1=0\ni=2: min(0+15, 0+10) = 10 -> prev2=0, prev1=10\ni=3: min(10+20, 0+15) = 15 -> prev2=10, prev1=15\nreturn 15',
      trap: 'Stopping at `len(cost) - 1` instead of `len(cost)`. The "top" is one position PAST the last stair in the array!'
    },
    {
      id: 'dp-03',
      title: 'Best Time to Buy and Sell Stock',
      diff: 'Easy',
      xp: 10,
      statement: 'Given an array prices where prices[i] is a stock price on day i, pick one day to buy and a later day to sell to maximize profit. If no profit is possible, return 0.',
      example: 'Input: prices = [7, 1, 5, 3, 6, 4] -> Output: 5 (buy at 1, sell at 6).',
      why: 'As we move forward day by day, the only past information we need to remember is the lowest price seen so far (rolling DP state).',
      hints: [
        'If you sell today, which earlier day would have been the best day to buy?',
        'Update `min_price` first (or compute profit using the previous `min_price`) in a single loop.'
      ],
      brute: {
        desc: 'Check every possible (buy_day, sell_day) pair where sell_day > buy_day and track the biggest difference.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def max_profit_brute(prices):
    best = 0
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            best = max(best, prices[j] - prices[i])
    return best`
      },
      optimal: {
        desc: 'Maintain two running states: the cheapest price seen so far and the best profit achievable so far.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def max_profit(prices):
    # Track the lowest buying price seen before today
    min_price = float("inf")
    # Track the best profit we could make so far
    best_profit = 0

    for price in prices:
        # Either we found a cheaper day to buy...
        if price < min_price:
            min_price = price
        # ...or selling today beats our previous best profit
        else:
            best_profit = max(best_profit, price - min_price)

    return best_profit`
      },
      dryRun: 'prices = [7, 1, 5, 3, 6]\n7: min=7, best=0\n1: min=1, best=0\n5: profit=4, best=4\n3: profit=2, best=4\n6: profit=5, best=5\nreturn 5',
      trap: 'Buying and selling at the global min and global max without ensuring the buy day happens strictly BEFORE the sell day.'
    },
    {
      id: 'dp-04',
      title: 'Counting Bits',
      diff: 'Easy',
      xp: 10,
      statement: 'Given an integer n, return an array ans of length n + 1 where ans[i] is the number of 1s in the binary representation of i.',
      example: 'Input: n = 5 -> Output: [0, 1, 1, 2, 1, 2] (binary: 0, 1, 10, 11, 100, 101).',
      why: 'Shifting a number right by 1 (`i >> 1`) gives a smaller number whose 1-bit count we already computed!',
      hints: [
        'Compare the binary of 10 (1010) and 5 (101): 10 is just 5 with one extra bit on the right.',
        'So `bits[i] = bits[i // 2] + (i % 2)`!'
      ],
      brute: {
        desc: 'Convert each integer from 0 to n to binary individually and count how many 1s it contains.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def count_bits_brute(n):
    result = []
    for i in range(n + 1):
        count = 0
        x = i
        while x > 0:
            count += x % 2
            x //= 2
        result.append(count)
    return result`
      },
      optimal: {
        desc: 'Reuse the already-computed answer for `i >> 1` and simply add the last bit `i & 1`.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def count_bits(n):
    # dp[i] holds the number of 1-bits in integer i
    dp = [0] * (n + 1)

    for i in range(1, n + 1):
        # i >> 1 drops the last bit (already solved!); i & 1 is that last bit (0 or 1)
        dp[i] = dp[i >> 1] + (i & 1)

    return dp`
      },
      dryRun: 'n = 5, dp = [0, 0, 0, 0, 0, 0]\ni=1: dp[0] + 1 = 1\ni=2: dp[1] + 0 = 1\ni=3: dp[1] + 1 = 2\ni=4: dp[2] + 0 = 1\ni=5: dp[2] + 1 = 2\nreturn [0,1,1,2,1,2]',
      trap: 'Forgetting operator precedence in Python! Always wrap `(i & 1)` in parentheses because `+` binds tighter than `&`.'
    },
    {
      id: 'dp-05',
      title: 'House Robber',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'You are planning to rob houses along a street, each holding nums[i] money. You cannot rob two adjacent houses (the alarm goes off). Return the maximum amount of money you can steal.',
      example: 'Input: nums = [2, 7, 9, 3, 1] -> Output: 12 (rob houses 0, 2, 4 -> 2 + 9 + 1 = 12).',
      why: 'At each house you make a classic DP choice: skip it (keep best up to i - 1) or rob it (add nums[i] to best up to i - 2).',
      hints: [
        'Greedy (picking the biggest or alternating even/odd) fails on inputs like `[2, 1, 1, 2]`.',
        'Keep `rob_prev2` and `rob_prev1`. For each house money `m`, new best is `max(rob_prev1, rob_prev2 + m)`.'
      ],
      brute: {
        desc: 'Recursively try robbing or skipping each house while jumping +2 when robbing and +1 when skipping.',
        time: 'O(2^n)',
        space: 'O(n)',
        code: `def rob_brute(nums):
    def helper(i):
        if i >= len(nums):
            return 0
        take = nums[i] + helper(i + 2)
        skip = helper(i + 1)
        return max(take, skip)

    return helper(0)`
      },
      optimal: {
        desc: 'Walk left to right keeping only the best total from two houses ago and one house ago.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def rob(nums):
    # prev2 = best loot up to house i - 2
    # prev1 = best loot up to house i - 1
    prev2 = 0
    prev1 = 0

    for money in nums:
        # Choice 1: skip this house and keep prev1
        # Choice 2: rob this house and add prev2
        best_here = max(prev1, prev2 + money)
        # Slide the window forward by one house
        prev2 = prev1
        prev1 = best_here

    return prev1`
      },
      dryRun: 'nums = [2, 1, 1, 2]\nstart: prev2=0, prev1=0\nm=2: max(0, 0+2)=2 -> prev2=0, prev1=2\nm=1: max(2, 0+1)=2 -> prev2=2, prev1=2\nm=1: max(2, 2+1)=3 -> prev2=2, prev1=3\nm=2: max(3, 2+2)=4 -> prev2=3, prev1=4\nreturn 4',
      trap: 'Assuming the answer is simply `max(sum of even indices, sum of odd indices)`. Cases like `[2, 1, 1, 2]` (best = 2 + 2 = 4) prove you can skip TWO houses in a row!'
    },
    {
      id: 'dp-06',
      title: 'Unique Paths',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'A robot sits at the top-left corner of an m x n grid and wants to reach the bottom-right corner. It can only move right or down. How many unique paths exist?',
      example: 'Input: m = 3, n = 2 -> Output: 3 (Right-Down-Down, Down-Right-Down, Down-Down-Right).',
      why: 'Every cell can only be entered from directly above or directly to the left, so `ways(r, c) = ways(r-1, c) + ways(r, c-1)`.',
      hints: [
        'Every cell in the top row and left column has exactly 1 way to reach it.',
        'Fill a 2D table (or reuse a single row) from top-left to bottom-right.'
      ],
      brute: {
        desc: 'Recursively explore going right and going down from (0, 0) and count every time you hit the bottom-right corner.',
        time: 'O(2^(m+n))',
        space: 'O(m + n)',
        code: `def unique_paths_brute(m, n):
    def count(r, c):
        if r == m - 1 and c == n - 1:
            return 1
        if r >= m or c >= n:
            return 0
        return count(r + 1, c) + count(r, c + 1)

    return count(0, 0)`
      },
      optimal: {
        desc: 'Use a 1D DP row initialized to 1s. Each cell updates to `row[c] (from above) + row[c - 1] (from left)`.',
        time: 'O(m * n)',
        space: 'O(n)',
        code: `def unique_paths(m, n):
    # Top row has exactly 1 way to reach every column (keep moving right)
    row = [1] * n

    # Compute each remaining row from row 1 down to row m - 1
    for _ in range(1, m):
        for c in range(1, n):
            # New row[c] = ways from above (old row[c]) + ways from left (row[c - 1])
            row[c] = row[c] + row[c - 1]

    # Bottom-right cell holds total unique paths
    return row[n - 1]`
      },
      dryRun: 'm=3, n=3\nrow starts: [1, 1, 1]\nr=1: [1, 2, 3]\nr=2: [1, 3, 6]\nreturn row[2] -> 6',
      trap: 'Forgetting to start the inner column loop at index 1 instead of 0 — column 0 must always stay 1 (only moving straight down).'
    },
    {
      id: 'dp-07',
      title: 'Minimum Path Sum',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given an m x n grid of non-negative numbers, find a path from top-left to bottom-right that minimizes the sum of all numbers along the way. You can only move right or down.',
      example: 'Input: [[1,3,1],[1,5,1],[4,2,1]] -> Output: 7 (path 1 -> 3 -> 1 -> 1 -> 1).',
      why: 'The cheapest path to cell (r, c) simply takes the cheaper of coming from above or coming from the left and adds grid[r][c].',
      hints: [
        'Pre-fill the first row (can only come from left) and first column (can only come from above).',
        'For every interior cell, add `min(dp[r-1][c], dp[r][c-1])`.'
      ],
      brute: {
        desc: 'Recursively try every right/down path from top-left to bottom-right and return the minimum sum.',
        time: 'O(2^(m+n))',
        space: 'O(m + n)',
        code: `def min_path_sum_brute(grid):
    m, n = len(grid), len(grid[0])

    def helper(r, c):
        if r == m - 1 and c == n - 1:
            return grid[r][c]
        if r >= m or c >= n:
            return float("inf")
        return grid[r][c] + min(helper(r + 1, c), helper(r, c + 1))

    return helper(0, 0)`
      },
      optimal: {
        desc: 'Build a DP table storing the cheapest sum to reach every cell, filling edges first and then interior cells.',
        time: 'O(m * n)',
        space: 'O(m * n)',
        code: `def min_path_sum(grid):
    rows, cols = len(grid), len(grid[0])
    dp = [[0] * cols for _ in range(rows)]
    dp[0][0] = grid[0][0]

    # Top row can only be reached by moving right
    for c in range(1, cols):
        dp[0][c] = dp[0][c - 1] + grid[0][c]

    # Left column can only be reached by moving down
    for r in range(1, rows):
        dp[r][0] = dp[r - 1][0] + grid[r][0]

    # Interior cells pick the cheaper neighbor (top or left)
    for r in range(1, rows):
        for c in range(1, cols):
            dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])

    return dp[rows - 1][cols - 1]`
      },
      dryRun: 'grid=[[1,3],[1,5]]\ndp[0]=[1,4]\ndp[1][0]=1+1=2\ndp[1][1]=5+min(4,2)=7\nreturn 7',
      trap: 'Trying to greedily pick the smaller immediate neighbor at each step — a small number now can force you into a huge number later!'
    },
    {
      id: 'dp-08',
      title: 'Maximum Subarray',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given an integer array nums (which may include negative numbers), find the contiguous subarray with the largest sum and return that sum.',
      example: 'Input: nums = [-2,1,-3,4,-1,2,1,-5,4] -> Output: 6 (subarray [4,-1,2,1] sums to 6).',
      why: 'Kadane algorithm is 1D DP: at each number, either extend the previous subarray or start fresh at the current number.',
      hints: [
        'Ask at index i: "Is the best sum ending HERE better if I drag along the previous sum, or start over with just nums[i]?"',
        'Keep a separate `best_sum` variable because the best subarray might end before the very end of the array.'
      ],
      brute: {
        desc: 'Check every possible start and end index, computing the running sum and tracking the maximum.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def max_subarray_brute(nums):
    best = nums[0]
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            best = max(best, total)
    return best`
      },
      optimal: {
        desc: 'Use Kadane DP: maintain the best subarray ending at the current element and update the overall best.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def max_subarray(nums):
    # Initialize with the first element so all-negative arrays still work
    current_sum = nums[0]
    best_sum = nums[0]

    for num in nums[1:]:
        # Either start a new subarray here, or extend the previous one
        current_sum = max(num, current_sum + num)
        # Keep track of the highest sum seen at any ending position
        best_sum = max(best_sum, current_sum)

    return best_sum`
      },
      dryRun: 'nums = [-2, 1, -3, 4, -1, 2]\nstart: curr=-2, best=-2\n1: curr=max(1,-1)=1, best=1\n-3: curr=max(-3,-2)=-2, best=1\n4: curr=max(4,2)=4, best=4\n-1: curr=max(-1,3)=3, best=4\n2: curr=max(2,5)=5, best=5',
      trap: 'Initializing `best_sum = 0` breaks on arrays of all negative numbers like `[-5, -2, -9]`, where the correct answer is `-2`, not `0`!'
    },
    {
      id: 'dp-09',
      title: 'Coin Change',
      diff: 'Medium',
      xp: 25,
      statement: 'You are given coin denominations and a target amount. Return the fewest number of coins needed to make up that amount (you have infinite copies of each coin). Return -1 if it is impossible.',
      example: 'Input: coins = [1, 2, 5], amount = 11 -> Output: 3 (5 + 5 + 1).',
      why: 'The fewest coins to make value `a` equals `1 + min(dp[a - c])` across all coins `c` — overlapping subproblems for every smaller amount.',
      hints: [
        'Greedy (always pick the biggest coin) fails for `coins = [1, 3, 4], amount = 6` (greedy picks 4+1+1 = 3 coins, optimal is 3+3 = 2!).',
        'Build `dp[0..amount]` filled with infinity, set `dp[0] = 0`, and relax each amount using every coin.'
      ],
      brute: {
        desc: 'Recursively subtract every available coin from the remaining amount until reaching 0 and track the minimum depth.',
        time: 'O(len(coins)^amount)',
        space: 'O(amount)',
        code: `def coin_change_brute(coins, amount):
    def helper(rem):
        if rem == 0:
            return 0
        if rem < 0:
            return float("inf")
        best = float("inf")
        for c in coins:
            best = min(best, 1 + helper(rem - c))
        return best

    ans = helper(amount)
    return -1 if ans == float("inf") else ans`
      },
      optimal: {
        desc: 'Compute bottom-up `dp[a]` = minimum coins to build amount `a`, testing every coin that fits inside `a`.',
        time: 'O(amount * len(coins))',
        space: 'O(amount)',
        code: `def coin_change(coins, amount):
    # Initialize all amounts as unreachable (infinity), except 0 takes 0 coins
    dp = [float("inf")] * (amount + 1)
    dp[0] = 0

    # Solve every amount from 1 up to the target
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                # Try using this coin last and add 1 to the best answer for (a - coin)
                dp[a] = min(dp[a], 1 + dp[a - coin])

    # Convert leftover infinity back to -1 if amount could not be formed
    return -1 if dp[amount] == float("inf") else dp[amount]`
      },
      dryRun: 'coins=[1,3,4], amount=6\ndp=[0, inf, inf, inf, inf, inf, inf]\na=1: 1 | a=2: 2 | a=3: 1 | a=4: 1\na=5: min(1+dp[4],1+dp[2],1+dp[1]) = 2\na=6: min(1+dp[5],1+dp[3],1+dp[2]) = 2 (3+3!)\nreturn 2',
      trap: 'Assuming greedy works on arbitrary coin systems, or returning `float("inf")` instead of `-1` when no combination matches the target.'
    },
    {
      id: 'dp-10',
      title: 'House Robber II',
      diff: 'Medium',
      xp: 25,
      statement: 'Same as House Robber, EXCEPT the houses are arranged in a circle so the very first house and the very last house are neighbors. You cannot rob both. Return the maximum loot.',
      example: 'Input: nums = [2, 3, 2] -> Output: 3 (cannot rob both index 0 and index 2, so rob house 1).',
      why: 'Breaking a circular constraint into two linear House Robber runs (exclude last vs exclude first) cleanly eliminates the wrap-around conflict.',
      hints: [
        'Since house 0 and house n - 1 cannot both be robbed, either house n - 1 is skipped OR house 0 is skipped.',
        'Run your regular House Robber helper on `nums[:-1]` and `nums[1:]` and take the max!'
      ],
      brute: {
        desc: 'Run backtracking with a flag remembering whether house 0 was robbed so you know if house n - 1 is allowed.',
        time: 'O(2^n)',
        space: 'O(n)',
        code: `def rob_circle_brute(nums):
    n = len(nums)
    if n == 1:
        return nums[0]

    def helper(i, took_first):
        if i >= n:
            return 0
        if i == n - 1 and took_first:
            return 0
        skip = helper(i + 1, took_first)
        take = nums[i] + helper(i + 2, took_first or i == 0)
        return max(skip, take)

    return helper(0, False)`
      },
      optimal: {
        desc: 'Reuse the O(1)-space linear House Robber helper twice: once without the last house, once without the first house.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def rob_circle(nums):
    # Special case: with only 1 house, there is no circular conflict
    if len(nums) == 1:
        return nums[0]

    def rob_line(houses):
        prev2 = 0
        prev1 = 0
        for money in houses:
            best = max(prev1, prev2 + money)
            prev2 = prev1
            prev1 = best
        return prev1

    # Case 1: Exclude the last house (house 0 is allowed)
    # Case 2: Exclude the first house (last house is allowed)
    return max(rob_line(nums[:-1]), rob_line(nums[1:]))`
      },
      dryRun: 'nums = [2, 3, 2]\nrob_line([2, 3]) -> 3\nrob_line([3, 2]) -> 3\nmax(3, 3) -> 3\nWith [1, 2, 3, 1]: max(rob([1,2,3])=4, rob([2,3,1])=3) -> 4',
      trap: 'Forgetting the `if len(nums) == 1: return nums[0]` check! Without it, both slices `nums[:-1]` and `nums[1:]` are empty and return 0.'
    },
    {
      id: 'dp-11',
      title: 'Longest Increasing Subsequence',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an integer array nums, return the length of the longest strictly increasing subsequence (elements do not need to be adjacent, just in order).',
      example: 'Input: nums = [10, 9, 2, 5, 3, 7, 101, 18] -> Output: 4 (subsequence [2, 3, 7, 101]).',
      why: 'The longest increasing subsequence ending at index i can extend any earlier index j < i whose value is smaller than nums[i].',
      hints: [
        'Define `dp[i]` as the length of the longest increasing subsequence that ENDS at index i.',
        'Every element starts with `dp[i] = 1` (just itself). Check all earlier `j < i` where `nums[j] < nums[i]`.'
      ],
      brute: {
        desc: 'Recursively try taking or skipping each element while keeping track of the previous chosen value.',
        time: 'O(2^n)',
        space: 'O(n)',
        code: `def lis_brute(nums):
    def helper(i, prev):
        if i == len(nums):
            return 0
        skip = helper(i + 1, prev)
        take = 0
        if nums[i] > prev:
            take = 1 + helper(i + 1, nums[i])
        return max(skip, take)

    return helper(0, float("-inf"))`
      },
      optimal: {
        desc: 'Classic bottom-up 1D DP: for each index i, look back at all smaller earlier numbers and extend the longest sequence found.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def length_of_lis(nums):
    if not nums:
        return 0

    n = len(nums)
    # Every single number by itself is an increasing subsequence of length 1
    dp = [1] * n

    # Build the best subsequence ending at each index i
    for i in range(1, n):
        for j in range(i):
            # Can only extend earlier sequences that end with a strictly smaller number
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)

    # The longest subsequence could end at ANY index, so return max(dp)
    return max(dp)`
      },
      dryRun: 'nums = [3, 1, 2, 4]\ndp starts [1, 1, 1, 1]\ni=1 (1): no smaller -> dp[1]=1\ni=2 (2): 1<2 -> dp[2]=2\ni=3 (4): 3<4(2), 1<4(2), 2<4(3) -> dp[3]=3\nmax(dp) = 3',
      trap: 'Returning `dp[-1]` instead of `max(dp)`. The longest increasing subsequence does NOT have to end at the last element!'
    },
    {
      id: 'dp-12',
      title: 'Longest Common Subsequence',
      diff: 'Medium',
      xp: 25,
      statement: 'Given two strings text1 and text2, return the length of their longest common subsequence (characters appearing in the same relative order, not necessarily contiguous).',
      example: 'Input: text1 = "abcde", text2 = "ace" -> Output: 3 (common subsequence "ace").',
      why: 'Comparing characters from two strings creates a classic 2D grid of overlapping prefix subproblems.',
      hints: [
        'Use a `(m + 1) x (n + 1)` DP table padded with a row and column of 0s for empty string prefixes.',
        'If characters match: `1 + dp[i - 1][j - 1]`. Otherwise: `max(dp[i - 1][j], dp[i][j - 1])`.'
      ],
      brute: {
        desc: 'Recursively compare indices i and j: match moves both forward (+1), mismatch tries skipping either i or j.',
        time: 'O(2^(m+n))',
        space: 'O(m + n)',
        code: `def lcs_brute(text1, text2):
    def helper(i, j):
        if i == len(text1) or j == len(text2):
            return 0
        if text1[i] == text2[j]:
            return 1 + helper(i + 1, j + 1)
        return max(helper(i + 1, j), helper(i, j + 1))

    return helper(0, 0)`
      },
      optimal: {
        desc: 'Fill a 2D DP table where `dp[i][j]` is the LCS length of the first `i` chars of text1 and first `j` chars of text2.',
        time: 'O(m * n)',
        space: 'O(m * n)',
        code: `def longest_common_subsequence(text1, text2):
    m, n = len(text1), len(text2)
    # Extra row 0 and col 0 represent empty prefixes (LCS is 0)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    # Compare every pair of characters
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                # Match! Extend the best answer from both shorter prefixes
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                # No match: drop one char from text1 OR text2 and keep the better result
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    return dp[m][n]`
      },
      dryRun: 'text1="ab", text2="ac"\ndp row 0: [0,0,0]\ni=1 ("a"): j=1("a") match->1, j=2("c")->max(0,1)=1\ni=2 ("b"): j=1("a")->max(1,0)=1, j=2("c")->max(1,1)=1\nreturn dp[2][2] -> 1',
      trap: 'Comparing `text1[i] == text2[j]` instead of `text1[i - 1] == text2[j - 1]` when your DP table has the extra zero-padding row and column.'
    }
  ]
};
