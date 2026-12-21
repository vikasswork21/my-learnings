window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['greedy-intervals'] = {
  slug: 'greedy-intervals',
  icon: '📅',
  name: 'Greedy & Intervals',
  plain: 'Greedy algorithms make the smartest local choice right now — like picking the meeting that ends earliest or spending the biggest coin first — hoping those smart choices add up to the best overall answer. Interval problems simply deal with [start, end] time ranges, which almost always become effortless once you sort them.',
  analogy: 'Think about squeezing as many fun events as possible into your Saturday. You naturally pick the event that finishes earliest so you still have the rest of the day free for more events!',
  triggers: 'Meetings, calendar, schedule, overlapping intervals, merge ranges, minimum rooms, minimum removals, jump to the end, gas station, assign resources, max/min count after sorting.',
  toolbox: `Essential sorting moves:
intervals.sort(key=lambda x: x[0])   # Sort by START time (merge, insert, attend all)
intervals.sort(key=lambda x: x[1])   # Sort by END time (max non-overlapping / min removals)

Two-interval overlap check (when a[0] <= b[0]):
  Overlaps if:  b[0] < a[1]          (strict: [1,2] & [2,3] touch, no overlap)
  Or if touching counts: b[0] <= a[1]

Merge two overlapping intervals:
  merged_end = max(prev_end, curr_end)  # NOT just curr_end!`,
  trap: 'When merging intervals, setting merged[-1][1] = curr_end instead of max(merged[-1][1], curr_end). If [1, 10] completely swallows [2, 5], blindly taking 5 shrinks the merged interval and breaks the answer!',
  template: `def merge_intervals(intervals):
    # Step 1: Sort by start time so overlapping ranges sit next to each other
    if not intervals:
        return []
    intervals.sort(key=lambda pair: pair[0])

    # Step 2: Start output with the very first interval
    merged = [intervals[0][:]]

    for start, end in intervals[1:]:
        last_end = merged[-1][1]
        if start <= last_end:
            # Overlap! Stretch the last interval's end if needed
            merged[-1][1] = max(last_end, end)
        else:
            # No overlap! Start a brand new interval
            merged.append([start, end])

    return merged`,
  questions: [
    {
      id: 'grd-01',
      title: 'Assign Cookies to Kids',
      diff: 'Easy',
      xp: 10,
      statement: 'Each child i has a greed factor g[i] (minimum cookie size they want), and each cookie j has a size s[j]. Each child gets at most one cookie. Return the maximum number of children you can make happy.',
      example: 'Input: g = [1, 2, 3], s = [1, 1] -> Output: 1 (only one child with greed 1 can be satisfied).',
      why: 'Giving the smallest cookie that still fits the least greedy child saves bigger cookies for pickier children later.',
      hints: [
        'Should you waste a giant cookie on a child who would be happy with a tiny one?',
        'Sort both lists ascending. Use two pointers: if cookie s[j] satisfies kid g[i], move both forward; otherwise try a bigger cookie.'
      ],
      brute: {
        desc: 'For each child, scan all remaining unused cookies to find the smallest one that fits and remove it.',
        time: 'O(n * m)',
        space: 'O(m)',
        code: `def assign_cookies_brute(g, s):
    cookies = list(s)
    happy = 0
    for greed in sorted(g):
        best_idx = -1
        for j, size in enumerate(cookies):
            if size >= greed:
                if best_idx == -1 or size < cookies[best_idx]:
                    best_idx = j
        if best_idx != -1:
            happy += 1
            cookies.pop(best_idx)
    return happy`
      },
      optimal: {
        desc: 'Sort kids and cookies ascending, then match them greedily from smallest to largest with two pointers.',
        time: 'O(n log n + m log m)',
        space: 'O(n + m)',
        code: `def find_content_children(g, s):
    # Sort both lists so we always try smallest cookie for least greedy kid
    kids = sorted(g)
    cookies = sorted(s)

    kid_idx = 0
    cookie_idx = 0

    while kid_idx < len(kids) and cookie_idx < len(cookies):
        if cookies[cookie_idx] >= kids[kid_idx]:
            # This cookie satisfies the current kid! Move to next kid
            kid_idx += 1
        # Either the cookie was used or it was too small — move to next cookie
        cookie_idx += 1

    # kid_idx equals the total number of happy kids
    return kid_idx`
      },
      dryRun: `g = [1, 2], s = [1, 2, 3]
kid=0 (1), cookie=0 (1): 1 >= 1 -> happy! kid=1, cookie=1
kid=1 (2), cookie=1 (2): 2 >= 2 -> happy! kid=2, cookie=2
Loop stops (no more kids) -> return 2`,
      trap: 'Advancing kid_idx when the cookie is too small! A tiny cookie that cannot satisfy the current kid should be skipped, NOT the kid.'
    },
    {
      id: 'grd-02',
      title: 'Lemonade Change',
      diff: 'Easy',
      xp: 10,
      statement: 'Lemonades cost $5 each. Customers line up paying with $5, $10, or $20 bills (in order), and you start with no cash. Return True if you can give exact change to every customer, or False otherwise.',
      example: 'Input: bills = [5, 5, 5, 10, 20] -> Output: True (keep three $5s, trade one for $10, give $10+$5 for the $20).',
      why: 'When making $15 change for a $20 bill, greedily spending a $10+$5 instead of three $5s preserves flexible $5 bills for future customers.',
      hints: [
        'Which bill is more valuable to keep in your pocket — a $5 bill or a $10 bill?',
        'Track only counts of fives and tens. For a $20 bill, always try giving (one $10 + one $5) first before falling back to (three $5s).'
      ],
      brute: {
        desc: 'Keep a full list of every bill in the cash register and try combinations when making change.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def lemonade_change_brute(bills):
    register = {5: 0, 10: 0, 20: 0}
    for bill in bills:
        register[bill] += 1
        change = bill - 5
        if change == 5:
            if register[5] == 0:
                return False
            register[5] -= 1
        elif change == 15:
            if register[10] >= 1 and register[5] >= 1:
                register[10] -= 1
                register[5] -= 1
            elif register[5] >= 3:
                register[5] -= 3
            else:
                return False
    return True`
      },
      optimal: {
        desc: 'Track only the count of $5 and $10 bills (we never give $20 back as change) and greedily prefer spending $10 before $5.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def lemonade_change(bills):
    # Track counts of bills we can actually use as change
    fives = 0
    tens = 0

    for bill in bills:
        if bill == 5:
            # Exact payment — no change needed
            fives += 1
        elif bill == 10:
            # Must give one $5 bill back
            if fives == 0:
                return False
            fives -= 1
            tens += 1
        else:
            # Customer paid $20 -> need $15 change
            # Greedy choice: spend a $10 + $5 first to save flexible $5 bills
            if tens > 0 and fives > 0:
                tens -= 1
                fives -= 1
            elif fives >= 3:
                fives -= 3
            else:
                return False

    return True`
      },
      dryRun: `bills = [5, 5, 10, 10, 20]
5 -> fives=1, tens=0
5 -> fives=2, tens=0
10 -> fives=1, tens=1
10 -> fives=0, tens=2
20 -> need $15: have tens=2 but fives=0! Cannot make change -> False`,
      trap: 'Spending three $5 bills for a $20 when you have a $10 available. Those $5 bills are the only way to make change for future $10 customers!'
    },
    {
      id: 'grd-03',
      title: 'Best Time to Buy and Sell Stock Once',
      diff: 'Easy',
      xp: 10,
      statement: 'Given daily stock prices where prices[i] is the price on day i, choose one day to buy and a later day to sell to maximize profit. Return the maximum profit (or 0 if no profit is possible).',
      example: 'Input: prices = [7, 1, 5, 3, 6, 4] -> Output: 5 (buy on day 2 at 1, sell on day 5 at 6 for profit 5).',
      why: 'For any sell day, the best possible buy day is simply the cheapest price seen strictly before today.',
      hints: [
        'As you walk through prices left to right, what single number from earlier days do you wish you remembered?',
        'Track min_price_so_far and update best_profit = max(best_profit, price - min_price_so_far) on each day.'
      ],
      brute: {
        desc: 'Check every possible (buy_day, sell_day) pair where sell_day > buy_day.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def max_profit_brute(prices):
    best = 0
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            profit = prices[j] - prices[i]
            if profit > best:
                best = profit
    return best`
      },
      optimal: {
        desc: 'Track the lowest price seen so far in one pass and check what profit selling today would earn.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def max_profit(prices):
    # Lowest buy price seen so far
    min_price = float('inf')
    # Best profit achievable so far
    best_profit = 0

    for price in prices:
        if price < min_price:
            # Found a cheaper day to buy
            min_price = price
        else:
            # Check profit if we bought at min_price and sold today
            profit = price - min_price
            if profit > best_profit:
                best_profit = profit

    return best_profit`
      },
      dryRun: `prices = [7, 1, 5, 3, 6, 4]
p=7: min=7, best=0 | p=1: min=1, best=0
p=5: profit=4 -> best=4 | p=3: profit=2 -> best=4
p=6: profit=5 -> best=5 | p=4: profit=3 -> best=5
Return 5`,
      trap: 'Trying to do max(prices) - min(prices) directly! That fails when the highest price happens BEFORE the lowest price (you cannot travel back in time to sell).'
    },
    {
      id: 'grd-04',
      title: 'Can You Attend All Meetings?',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of meeting time intervals [start, end], return True if one person can attend all of them without any overlaps (a meeting ending at 10 and another starting at 10 do NOT overlap).',
      example: 'Input: intervals = [[0, 30], [5, 10], [15, 20]] -> Output: False ([0, 30] overlaps with [5, 10]).',
      why: 'Once sorted by start time, an overlap can ONLY happen between two meetings sitting right next to each other.',
      hints: [
        'If meetings are scattered in random order, checking overlaps takes pairs. What single step lines them up chronologically?',
        'Sort by start time, then check if any meeting starts strictly before the previous meeting ends (curr_start < prev_end).'
      ],
      brute: {
        desc: 'Compare every pair of meetings to see if any two overlap.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def can_attend_brute(intervals):
    for i in range(len(intervals)):
        for j in range(i + 1, len(intervals)):
            a_start, a_end = intervals[i]
            b_start, b_end = intervals[j]
            if a_start < b_end and b_start < a_end:
                return False
    return True`
      },
      optimal: {
        desc: 'Sort meetings by start time, then verify each meeting starts at or after the previous meeting ends.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def can_attend_meetings(intervals):
    # Sort meetings chronologically by their start time
    ordered = sorted(intervals, key=lambda pair: pair[0])

    # Only adjacent meetings need to be checked for overlap
    for i in range(1, len(ordered)):
        prev_end = ordered[i - 1][1]
        curr_start = ordered[i][0]
        # Strict < means back-to-back meetings like [1, 5] and [5, 8] are allowed
        if curr_start < prev_end:
            return False

    return True`
      },
      dryRun: `intervals = [[7, 10], [2, 4]]
sorted -> [[2, 4], [7, 10]]
i=1: curr_start=7, prev_end=4 -> 7 < 4 is False (no overlap)
Return True`,
      trap: 'Using <= instead of < for overlap checking. Back-to-back meetings like [2, 5] and [5, 8] can both be attended!'
    },
    {
      id: 'grd-05',
      title: 'Can Place Flowers',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'A flowerbed is an array of 0s (empty) and 1s (planted). Flowers cannot be planted in adjacent spots. Return True if you can plant n new flowers without breaking that rule.',
      example: 'Input: flowerbed = [1, 0, 0, 0, 1], n = 1 -> Output: True (plant at index 2).',
      why: 'Planting a flower at the very first legal spot never hurts your chances later — it gives the maximum room to the right.',
      hints: [
        'For spot i to be legal, what must be true about spot i, spot i-1 (if it exists), and spot i+1 (if it exists)?',
        'Walk left to right. If spot i is 0 and both neighbors are empty (or out of bounds), plant a 1 right there and decrease n.'
      ],
      brute: {
        desc: 'Try recursively planting or skipping at every empty spot to see if any combination fits n flowers.',
        time: 'O(2^m)',
        space: 'O(m)',
        code: `def can_place_flowers_brute(flowerbed, n):
    bed = list(flowerbed)

    def try_place(i, left):
        if left == 0:
            return True
        if i >= len(bed):
            return False
        left_empty = (i == 0) or (bed[i - 1] == 0)
        right_empty = (i == len(bed) - 1) or (bed[i + 1] == 0)
        if bed[i] == 0 and left_empty and right_empty:
            bed[i] = 1
            if try_place(i + 2, left - 1):
                return True
            bed[i] = 0
        return try_place(i + 1, left)

    return try_place(0, n)`
      },
      optimal: {
        desc: 'Walk left to right, greedily planting a flower at every spot whose neighbors are empty, and stop early once n flowers are planted.',
        time: 'O(m)',
        space: 'O(m)',
        code: `def can_place_flowers(flowerbed, n):
    if n == 0:
        return True

    # Copy so we do not alter the caller's list
    bed = list(flowerbed)
    length = len(bed)
    planted = 0

    for i in range(length):
        if bed[i] == 0:
            # Out-of-bounds edges count as empty neighbors
            left_empty = (i == 0) or (bed[i - 1] == 0)
            right_empty = (i == length - 1) or (bed[i + 1] == 0)
            if left_empty and right_empty:
                # Plant right away so we immediately block i + 1
                bed[i] = 1
                planted += 1
                if planted >= n:
                    return True

    return False`
      },
      dryRun: `flowerbed = [1, 0, 0, 0, 1], n = 1
i=0: bed[0]=1 (skip) | i=1: left is 1 (skip)
i=2: left=0, right=0 -> PLANT! bed[2]=1, planted=1 >= n -> return True`,
      trap: 'Forgetting to check n == 0 at the start (or checking planted >= n only inside the plant block), AND forgetting to update bed[i] = 1 after planting so you double-plant next to it.'
    },
    {
      id: 'grd-06',
      title: 'Maximum Units on a Truck',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'You have boxTypes where each item is [numberOfBoxes, unitsPerBox], and a truck that holds at most truckSize total boxes. Return the maximum total units you can load onto the truck.',
      example: 'Input: boxTypes = [[1, 3], [2, 2], [3, 1]], truckSize = 4 -> Output: 8 (take 1*3 + 2*2 + 1*1 = 8).',
      why: 'Every box takes exactly 1 slot on the truck, so greedily loading boxes with the highest unitsPerBox first always gives the maximum total.',
      hints: [
        'Each box takes up the same space regardless of how many units sit inside it. Which type should you pack first?',
        'Sort boxTypes by unitsPerBox descending. Load min(count, remaining_space) boxes from each type until the truck is full.'
      ],
      brute: {
        desc: 'Expand every single box into a giant list of individual unit values, sort descending, and sum the first truckSize values.',
        time: 'O(B log B)',
        space: 'O(B)',
        code: `def max_units_brute(box_types, truck_size):
    all_boxes = []
    for count, units in box_types:
        all_boxes.extend([units] * count)
    all_boxes.sort(reverse=True)
    return sum(all_boxes[:truck_size])`
      },
      optimal: {
        desc: 'Sort box types by units per box descending, then load as many boxes as fit from each type until truck space runs out.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def maximum_units(box_types, truck_size):
    # Sort from highest units-per-box down to lowest
    ordered = sorted(box_types, key=lambda pair: pair[1], reverse=True)
    space_left = truck_size
    total_units = 0

    for count, units in ordered:
        if space_left == 0:
            break
        # Take either all boxes of this type, or just enough to fill the truck
        take = min(count, space_left)
        total_units += take * units
        space_left -= take

    return total_units`
      },
      dryRun: `boxTypes = [[1, 3], [2, 2], [3, 1]], truckSize = 4
Type [1, 3]: take=min(1, 4)=1 -> units=3, space_left=3
Type [2, 2]: take=min(2, 3)=2 -> units=7, space_left=1
Type [3, 1]: take=min(3, 1)=1 -> units=8, space_left=0 -> break
Return 8`,
      trap: 'Sorting by pair[0] (number of boxes) instead of pair[1] (units per box), or forgetting min(count, space_left) and overloading the truck.'
    },
    {
      id: 'grd-07',
      title: 'Merge Overlapping Intervals',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of intervals [start, end], merge all overlapping intervals (touching endpoints like [1, 4] and [4, 5] count as overlapping) and return the merged list.',
      example: 'Input: intervals = [[1, 3], [2, 6], [8, 10], [15, 18]] -> Output: [[1, 6], [8, 10], [15, 18]].',
      why: 'Sorting by start time puts every overlapping group right next to each other, so a single linear sweep merges them cleanly.',
      hints: [
        'Sort the intervals by start time first. When does the next interval merge into the last one in your output?',
        'If start <= merged[-1][1], merge them by updating merged[-1][1] = max(merged[-1][1], end). Otherwise append [start, end].'
      ],
      brute: {
        desc: 'Keep scanning pairs of intervals and merging overlapping ones until a full pass makes zero merges.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def merge_brute(intervals):
    arr = [pair[:] for pair in intervals]
    changed = True
    while changed:
        changed = False
        i = 0
        while i < len(arr):
            j = i + 1
            while j < len(arr):
                a_s, a_e = arr[i]
                b_s, b_e = arr[j]
                if a_s <= b_e and b_s <= a_e:
                    arr[i] = [min(a_s, b_s), max(a_e, b_e)]
                    arr.pop(j)
                    changed = True
                else:
                    j += 1
            i += 1
    return sorted(arr)`
      },
      optimal: {
        desc: 'Sort by start time, then build the merged list in one pass by extending the end of the last interval whenever the next overlaps.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def merge(intervals):
    if not intervals:
        return []

    # Sort by start time (copy inner lists so input is not mutated)
    ordered = sorted([pair[:] for pair in intervals], key=lambda pair: pair[0])
    merged = [ordered[0]]

    for start, end in ordered[1:]:
        last_end = merged[-1][1]
        if start <= last_end:
            # Overlap! Keep the larger of the two end times
            merged[-1][1] = max(last_end, end)
        else:
            # Disjoint interval — start a new merged block
            merged.append([start, end])

    return merged`
      },
      dryRun: `intervals = [[1, 4], [2, 3], [8, 10]]
merged starts as [[1, 4]]
[2, 3]: 2 <= 4 -> max(4, 3) = 4 -> merged = [[1, 4]]
[8, 10]: 8 > 4 -> append [8, 10] -> [[1, 4], [8, 10]]`,
      trap: 'Writing merged[-1][1] = end instead of max(last_end, end). That fails whenever a long interval swallows a shorter one like [1, 4] and [2, 3]!'
    },
    {
      id: 'grd-08',
      title: 'Insert a New Interval',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a sorted list of non-overlapping intervals and a newInterval [start, end], insert newInterval into its proper place and merge any overlapping intervals.',
      example: 'Input: intervals = [[1, 3], [6, 9]], newInterval = [2, 5] -> Output: [[1, 5], [6, 9]].',
      why: 'Because the list is already sorted, every interval cleanly falls into one of three zones: strictly before, overlapping, or strictly after newInterval.',
      hints: [
        'Don\'t re-sort the whole list! Split the loop into 3 clean phases.',
        'Phase 1: append intervals ending before newStart. Phase 2: expand newInterval across all overlapping ones. Phase 3: append the rest.'
      ],
      brute: {
        desc: 'Append newInterval to the list and run a full sort-and-merge from scratch.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def insert_brute(intervals, new_interval):
    combined = [pair[:] for pair in intervals] + [new_interval[:]]
    combined.sort(key=lambda pair: pair[0])
    merged = [combined[0]]
    for start, end in combined[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`
      },
      optimal: {
        desc: 'Walk through the already-sorted intervals in one linear pass using three clean while loops: before, overlapping, and after.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def insert_interval(intervals, new_interval):
    result = []
    i = 0
    n = len(intervals)
    new_start, new_end = new_interval

    # Phase 1: Add all intervals that finish strictly before new_interval starts
    while i < n and intervals[i][1] < new_start:
        result.append(intervals[i][:])
        i += 1

    # Phase 2: Merge all intervals that overlap with [new_start, new_end]
    while i < n and intervals[i][0] <= new_end:
        new_start = min(new_start, intervals[i][0])
        new_end = max(new_end, intervals[i][1])
        i += 1
    result.append([new_start, new_end])

    # Phase 3: Add all remaining intervals that start strictly after
    while i < n:
        result.append(intervals[i][:])
        i += 1

    return result`
      },
      dryRun: `intervals = [[1, 3], [6, 9]], new = [2, 5]
Phase 1: [1, 3] ends at 3 >= 2 -> stop (i=0)
Phase 2: [1, 3] starts at 1 <= 5 -> merge to [1, 5], i=1
         [6, 9] starts at 6 > 5 -> stop. Append [1, 5]
Phase 3: append [6, 9] -> [[1, 5], [6, 9]]`,
      trap: 'Checking intervals[i][0] < new_end instead of <= in Phase 2, which misses touching endpoints like [2, 5] and [5, 8].'
    },
    {
      id: 'grd-09',
      title: 'Non-Overlapping Intervals (Min Removals)',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of intervals [start, end], return the minimum number of intervals you must remove so the rest do not overlap (touching endpoints like [1, 2] and [2, 3] are fine).',
      example: 'Input: intervals = [[1, 2], [2, 3], [3, 4], [1, 3]] -> Output: 1 (remove [1, 3] and the other 3 never overlap).',
      why: 'Sorting by END time lets you greedily keep the meeting that frees up your calendar earliest, maximizing how many intervals survive.',
      hints: [
        'Instead of picking which interval to remove, think about which interval is safest to KEEP when two collide.',
        'Sort by END time. Keep the first interval; for each next one, if start >= prev_end keep it and update prev_end, otherwise count a removal!'
      ],
      brute: {
        desc: 'Use recursion to try keeping or dropping every interval and pick the valid subset that drops the fewest.',
        time: 'O(2^n)',
        space: 'O(n)',
        code: `def erase_overlap_brute(intervals):
    ordered = sorted(intervals, key=lambda pair: pair[0])

    def dfs(i, last_end):
        if i == len(ordered):
            return 0
        skip = 1 + dfs(i + 1, last_end)
        keep = float('inf')
        if ordered[i][0] >= last_end:
            keep = dfs(i + 1, ordered[i][1])
        return min(skip, keep)

    return dfs(0, float('-inf'))`
      },
      optimal: {
        desc: 'Sort intervals by end time and greedily keep every interval that starts at or after the last kept interval ends.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def erase_overlap_intervals(intervals):
    if not intervals:
        return 0

    # Sorting by END time always prefers the interval that finishes earliest
    ordered = sorted(intervals, key=lambda pair: pair[1])
    removals = 0
    prev_end = ordered[0][1]

    for start, end in ordered[1:]:
        if start < prev_end:
            # Overlap! Drop this interval (it ends later than the one we kept)
            removals += 1
        else:
            # Safe to keep — advance our calendar clock to its end time
            prev_end = end

    return removals`
      },
      dryRun: `intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]
Sort by end -> [[1, 2], [2, 3], [1, 3], [3, 4]]
Keep [1, 2] (prev_end=2)
[2, 3]: 2 >= 2 -> keep (prev_end=3)
[1, 3]: 1 < 3 -> remove! (removals=1)
[3, 4]: 3 >= 3 -> keep (prev_end=4) -> return 1`,
      trap: 'Sorting by start time instead of end time! If a giant interval [1, 100] starts first, keeping it forces you to delete dozens of tiny meetings inside it.'
    },
    {
      id: 'grd-10',
      title: 'Minimum Meeting Rooms Needed',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of meeting intervals [start, end], return the minimum number of conference rooms required so every meeting can happen without conflict.',
      example: 'Input: intervals = [[0, 30], [5, 10], [15, 20]] -> Output: 2 ([0, 30] needs room 1; [5, 10] and [15, 20] share room 2).',
      why: 'Separating and sorting start times and end times lets you sweep through time: every start needs a room and every finished meeting frees one up.',
      hints: [
        'Do we care WHICH room finishes, or only HOW MANY meetings have ended before the next one begins?',
        'Sort starts and ends separately. Walk through starts with pointer s; whenever starts[s] >= ends[e], a room just freed up so advance e without needing a new room.'
      ],
      brute: {
        desc: 'Check for every meeting start time how many total meetings are active at that exact moment.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def min_rooms_brute(intervals):
    max_rooms = 0
    for s, _ in intervals:
        active = 0
        for other_s, other_e in intervals:
            if other_s <= s < other_e:
                active += 1
        if active > max_rooms:
            max_rooms = active
    return max_rooms`
      },
      optimal: {
        desc: 'Sort all start times and end times separately, then track active rooms with a simple two-pointer sweep.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def min_meeting_rooms(intervals):
    if not intervals:
        return 0

    # Separate and sort all start times and end times chronologically
    starts = sorted(pair[0] for pair in intervals)
    ends = sorted(pair[1] for pair in intervals)

    end_ptr = 0
    rooms = 0

    for start in starts:
        if start < ends[end_ptr]:
            # Earliest ongoing meeting has not finished -> open a new room
            rooms += 1
        else:
            # A meeting finished on or before start -> reuse its freed room
            end_ptr += 1

    return rooms`
      },
      dryRun: `intervals = [[0, 30], [5, 10], [15, 20]]
starts = [0, 5, 15], ends = [10, 20, 30]
start=0 < ends[0]=10 -> open room (rooms=1)
start=5 < ends[0]=10 -> open room (rooms=2)
start=15 >= ends[0]=10 -> reuse room! (end_ptr=1, rooms=2)
Return 2`,
      trap: 'Using <= instead of < in start < ends[end_ptr]. When one meeting ends at 10 and another starts at 10, the same room can be reused!'
    },
    {
      id: 'grd-11',
      title: 'Jump Game (Can You Reach the End?)',
      diff: 'Medium',
      xp: 25,
      statement: 'You start at index 0 of a list nums where nums[i] is the maximum number of steps you can jump forward from index i. Return True if you can reach the last index, or False otherwise.',
      example: 'Input: nums = [2, 3, 1, 1, 4] -> Output: True (jump 1 step to index 1, then 3 steps to index 4).',
      why: 'You never need to pick exact jump paths — just track the farthest index reachable so far as you walk forward.',
      hints: [
        'If your current index i is already past the farthest index you could ever reach, can you continue?',
        'Keep farthest = 0. For each i: if i > farthest return False; otherwise update farthest = max(farthest, i + nums[i]).'
      ],
      brute: {
        desc: 'Try every possible jump length from every index recursively to see if any path hits the last index.',
        time: 'O(2^n)',
        space: 'O(n)',
        code: `def can_jump_brute(nums):
    last = len(nums) - 1

    def dfs(idx):
        if idx >= last:
            return True
        for step in range(1, nums[idx] + 1):
            if dfs(idx + step):
                return True
        return False

    return dfs(0)`
      },
      optimal: {
        desc: 'Walk left to right tracking the single farthest index reachable so far; fail immediately if you ever get stranded.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def can_jump(nums):
    # Track the farthest index we can reach from indices 0..i
    farthest = 0
    last = len(nums) - 1

    for i, jump in enumerate(nums):
        # If we cannot even reach index i, we are stuck forever
        if i > farthest:
            return False
        # Stretch our maximum reach using the jump available at i
        farthest = max(farthest, i + jump)
        # Early win as soon as the last index is inside our reach
        if farthest >= last:
            return True

    return True`
      },
      dryRun: `nums = [3, 2, 1, 0, 4] | last = 4
i=0 (3): farthest = 3 | i=1 (2): farthest = 3
i=2 (1): farthest = 3 | i=3 (0): farthest = 3
i=4 (4): 4 > farthest (3) -> stranded! Return False`,
      trap: 'Assuming hitting a 0 always means False! You only fail when you cannot jump OVER the 0 (for example [2, 0, 1] easily jumps from 0 directly to 2).'
    },
    {
      id: 'grd-12',
      title: 'Gas Station Circular Trip',
      diff: 'Medium',
      xp: 25,
      statement: 'There are n gas stations in a circle. Station i gives gas[i] fuel and costs cost[i] fuel to reach station i+1. Return the unique starting station index that lets you complete the full loop with an empty starting tank, or -1 if impossible.',
      example: 'Input: gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2] -> Output: 3 (starting at index 3 leaves tank >= 0 the entire circle).',
      why: 'If total gas >= total cost, a solution is guaranteed — and whenever your running tank dips below 0, no station between your old start and here can possibly work, so reset start to i + 1.',
      hints: [
        'First check: if sum(gas) < sum(cost), can ANY starting point finish the circle?',
        'If total gas >= total cost, walk once with tank = 0. Whenever tank < 0, reset tank = 0 and set start = i + 1.'
      ],
      brute: {
        desc: 'Try starting at every station from 0 to n - 1 and simulate driving the full loop.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def gas_station_brute(gas, cost):
    n = len(gas)
    for start in range(n):
        tank = 0
        ok = True
        for offset in range(n):
            idx = (start + offset) % n
            tank += gas[idx] - cost[idx]
            if tank < 0:
                ok = False
                break
        if ok:
            return start
    return -1`
      },
      optimal: {
        desc: 'Rule out impossible trips with total gas vs cost, then greedily reset the candidate start whenever the tank runs negative.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def can_complete_circuit(gas, cost):
    # If total fuel is less than total cost, no loop is possible
    if sum(gas) < sum(cost):
        return -1

    # Otherwise a valid start is guaranteed to exist
    start = 0
    tank = 0

    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        # If tank goes negative here, every index from start..i fails too
        if tank < 0:
            # Try starting fresh right after the station where we ran dry
            start = i + 1
            tank = 0

    return start`
      },
      dryRun: `gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2] (sums: 15 >= 15)
i=0: tank=-2 < 0 -> reset start=1, tank=0
i=1: tank=-2 < 0 -> reset start=2, tank=0
i=2: tank=-2 < 0 -> reset start=3, tank=0
i=3: tank=+3 | i=4: tank=+6 -> return start = 3`,
      trap: 'Forgetting the sum(gas) < sum(cost) check at the start, which causes the loop to return a bogus start index even when no valid trip exists!'
    }
  ]
};
