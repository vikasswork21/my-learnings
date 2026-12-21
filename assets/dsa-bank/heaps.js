window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['heaps'] = {
  slug: 'heaps',
  icon: '⛰️',
  name: 'Heaps & Priority Queues',
  plain: 'A heap is a smart waiting line that always keeps the smallest (or largest) item right at the front, even as you keep adding and removing items. Unlike fully sorting everything, it does just enough work to hand you the next winner super fast.',
  analogy: 'Think of a hospital emergency room. People arrive in any order, but the doctor does not treat them first-come, first-served — the most urgent patient jumps straight to the front of the line.',
  triggers: 'Top K, Kth largest/smallest, K closest, merge K sorted, running median, repeatedly pick min/max, priority queue, schedule tasks by frequency, connect ropes with minimum cost.',
  toolbox: `Python's heapq module (MIN-heap by default!):
import heapq

heapq.heapify(nums)           # Turn list into a min-heap in-place: O(n)
heapq.heappush(heap, val)     # Add an item: O(log n)
smallest = heapq.heappop(heap)# Remove & return smallest: O(log n)
peek = heap[0]                # Look at smallest without removing: O(1)

MAX-heap trick in Python (negate values!):
heapq.heappush(max_heap, -val)
biggest = -heapq.heappop(max_heap)

Tuple tip: push (priority, tie_breaker, item) so Python never compares unorderable objects!`,
  trap: 'Forgetting that Python heapq is ALWAYS a min-heap! Beginners try to pull the largest item directly and get the smallest instead. To simulate a max-heap, store negative numbers (-val) and flip the sign back when popping.',
  template: `import heapq


def top_k_largest(nums, k):
    # Keep a min-heap holding only the k biggest numbers seen so far
    min_heap = []
    for num in nums:
        heapq.heappush(min_heap, num)
        # If the heap grows bigger than k, kick out the smallest one
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    # What remains is the k largest values (min_heap[0] is the kth largest)
    return min_heap


def max_heap_demo(nums):
    # Negate values to turn Python's min-heap into a max-heap
    max_heap = [-x for x in nums]
    heapq.heapify(max_heap)
    largest = -heapq.heappop(max_heap)
    return largest`,
  questions: [
    {
      id: 'heap-01',
      title: 'Find the K Smallest Numbers',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of integers nums and a positive integer k, return the k smallest numbers in ascending order.',
      example: 'Input: nums = [7, 10, 4, 3, 20, 15], k = 3 -> Output: [3, 4, 7] (the 3 smallest values from the list).',
      why: 'Heapifying lets you pull out the k smallest values one by one without sorting the entire list.',
      hints: [
        'Which data structure hands you the smallest element immediately when you pop from it?',
        'Call heapq.heapify(nums) on a copy, then pop k times into your answer list.'
      ],
      brute: {
        desc: 'Sort the entire array and slice the first k elements.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def k_smallest_brute(nums, k):
    return sorted(nums)[:k]`
      },
      optimal: {
        desc: 'Build a min-heap in linear time, then pop the smallest item exactly k times.',
        time: 'O(n + k log n)',
        space: 'O(n)',
        code: `import heapq


def k_smallest(nums, k):
    # Copy nums so we do not mutate the caller's list
    min_heap = list(nums)
    # Arrange the list into a valid min-heap in O(n) time
    heapq.heapify(min_heap)

    # Pull out the smallest number k times
    result = []
    for _ in range(min(k, len(min_heap))):
        smallest = heapq.heappop(min_heap)
        result.append(smallest)
    return result`
      },
      dryRun: `nums = [7, 10, 4, 3, 20, 15], k = 3
heapify -> [3, 7, 4, 10, 20, 15]
pop 1 -> 3 (result = [3])
pop 2 -> 4 (result = [3, 4])
pop 3 -> 7 (result = [3, 4, 7])`,
      trap: 'Assuming the first k elements of a heapified list (min_heap[:k]) are the k smallest sorted items. Only min_heap[0] is guaranteed to be the smallest — you must pop to get them in order!'
    },
    {
      id: 'heap-02',
      title: 'Last Stone Weight',
      diff: 'Easy',
      xp: 10,
      statement: 'You have a pile of stones with positive weights. Each turn, pick the two heaviest stones and smash them together: if they are equal both vanish, otherwise the lighter one vanishes and the heavier shrinks by the lighter weight. Return the weight of the last stone left (or 0 if none remain).',
      example: 'Input: stones = [2, 7, 4, 1, 8, 1] -> Output: 1 (8 vs 7 leaves 1, 4 vs 2 leaves 2, 2 vs 1 leaves 1, 1 vs 1 vanishes, 1 remains).',
      why: 'You repeatedly need the two largest numbers while also inserting leftover weights back in — a classic max-heap job.',
      hints: [
        'Re-sorting the list after every smash wastes work. How can you grab the two biggest stones in O(log n)?',
        'Use a max-heap by storing negative weights (-w). Pop two, smash them, and push the difference back if non-zero.'
      ],
      brute: {
        desc: 'Sort the list on every single round, pop the last two stones, and append the leftover difference.',
        time: 'O(n^2 log n)',
        space: 'O(n)',
        code: `def last_stone_brute(stones):
    arr = list(stones)
    while len(arr) > 1:
        arr.sort()
        first = arr.pop()
        second = arr.pop()
        if first != second:
            arr.append(first - second)
    return arr[0] if arr else 0`
      },
      optimal: {
        desc: 'Negate every stone weight to build a max-heap with heapq, smashing the top two until 0 or 1 stone remains.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `import heapq


def last_stone_weight(stones):
    # Negate all weights so Python's min-heap behaves like a max-heap
    max_heap = [-w for w in stones]
    heapq.heapify(max_heap)

    # Keep smashing while at least two stones remain
    while len(max_heap) > 1:
        # Pop the two heaviest stones (remember to flip signs back)
        heaviest = -heapq.heappop(max_heap)
        second = -heapq.heappop(max_heap)
        # If there is a leftover piece, put it back into the heap
        if heaviest > second:
            leftover = heaviest - second
            heapq.heappush(max_heap, -leftover)

    # Return the last remaining stone's weight, or 0 if all vanished
    return -max_heap[0] if max_heap else 0`
      },
      dryRun: `stones = [2, 7, 4, 1, 8, 1] -> max_heap = [-8, -7, -4, -2, -1, -1]
Smash 8 & 7 -> push -1. Remaining: [4, 2, 1, 1, 1]
Smash 4 & 2 -> push -2. Remaining: [2, 1, 1, 1]
Smash 2 & 1 -> push -1. Remaining: [1, 1, 1]
Smash 1 & 1 -> both gone. Remaining: [1] -> return 1`,
      trap: 'Forgetting to re-negate the leftover (pushing leftover instead of -leftover) or forgetting to return 0 when max_heap ends up empty.'
    },
    {
      id: 'heap-03',
      title: 'Take Gifts From the Richest Pile',
      diff: 'Easy',
      xp: 10,
      statement: 'You are given piles of gifts and a number of seconds k. Every second, choose the pile with the most gifts and reduce it to floor(sqrt(gifts)). Return the total number of gifts left across all piles after k seconds.',
      example: 'Input: gifts = [25, 64, 9, 4, 100], k = 4 -> Output: 29 (100->10, 64->8, 25->5, 10->3; left: 3+8+9+4+5 = 29).',
      why: 'Every second asks for the current maximum and immediately updates it, which a max-heap handles in logarithmic time.',
      hints: [
        'Each step only changes the single largest pile. Scanning the whole array every second is unnecessary.',
        'Store negative pile counts in a heap, repeat k times: pop max, take math.isqrt(val), and push -new_val back.'
      ],
      brute: {
        desc: 'Scan the entire list k times to find the index of the largest pile and shrink it.',
        time: 'O(k * n)',
        space: 'O(n)',
        code: `import math


def pick_gifts_brute(gifts, k):
    piles = list(gifts)
    for _ in range(k):
        max_idx = 0
        for i in range(1, len(piles)):
            if piles[i] > piles[max_idx]:
                max_idx = i
        piles[max_idx] = math.isqrt(piles[max_idx])
    return sum(piles)`
      },
      optimal: {
        desc: 'Maintain a max-heap (via negative values) so popping and updating the richest pile takes O(log n) per second.',
        time: 'O(n + k log n)',
        space: 'O(n)',
        code: `import heapq
import math


def pick_gifts(gifts, k):
    # Negate values so heapq gives us the largest pile first
    max_heap = [-g for g in gifts]
    heapq.heapify(max_heap)

    # Repeat the reduction for k seconds
    for _ in range(k):
        richest = -heapq.heappop(max_heap)
        # math.isqrt computes exact integer floor(sqrt(richest))
        remaining = math.isqrt(richest)
        heapq.heappush(max_heap, -remaining)

    # Flip the signs back when summing all leftover gifts
    return -sum(max_heap)`
      },
      dryRun: `gifts = [25, 64, 9, 4, 100], k = 4
Sec 1: pop 100 -> push 10
Sec 2: pop 64  -> push 8
Sec 3: pop 25  -> push 5
Sec 4: pop 10  -> push 3
Leftover sum: 3 + 8 + 9 + 4 + 5 = 29`,
      trap: 'Forgetting to negate sum(max_heap) at the end, returning -29 instead of 29! Using int(math.sqrt(x)) can also lose precision on huge ints — math.isqrt(x) is exact.'
    },
    {
      id: 'heap-04',
      title: 'Relative Ranks (Gold, Silver, Bronze)',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of unique athlete scores, return a list of their ranks in the original order: "Gold Medal" for 1st highest, "Silver Medal" for 2nd, "Bronze Medal" for 3rd, and the string rank number ("4", "5", ...) for everyone else.',
      example: 'Input: score = [10, 3, 8, 9, 4] -> Output: ["Gold Medal", "5", "Bronze Medal", "Silver Medal", "4"].',
      why: 'Pushing (-score, index) into a heap lets you hand out medals from highest score to lowest while remembering where each athlete originally stood.',
      hints: [
        'If you sort scores directly, you lose each athlete\'s original position in the array.',
        'Push (-score, i) into a heap and pop one by one, assigning rank 1, 2, 3, ... directly into answer[i].'
      ],
      brute: {
        desc: 'For each athlete, count how many other athletes scored strictly higher to compute their rank.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def relative_ranks_brute(score):
    medals = {1: 'Gold Medal', 2: 'Silver Medal', 3: 'Bronze Medal'}
    result = []
    for s in score:
        rank = 1 + sum(1 for other in score if other > s)
        result.append(medals.get(rank, str(rank)))
    return result`
      },
      optimal: {
        desc: 'Use a max-heap of (-score, original_index) pairs to assign medals in exact descending score order.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `import heapq


def find_relative_ranks(score):
    n = len(score)
    # Build a max-heap storing (-score, original index)
    max_heap = [(-val, idx) for idx, val in enumerate(score)]
    heapq.heapify(max_heap)

    # Pre-allocate the answer list to place labels at the original indices
    answer = [''] * n
    medals = ['Gold Medal', 'Silver Medal', 'Bronze Medal']

    # Pop athletes from highest score to lowest score
    for rank in range(n):
        _, idx = heapq.heappop(max_heap)
        if rank < 3:
            answer[idx] = medals[rank]
        else:
            # Rank is 0-indexed, so 4th place is str(3 + 1)
            answer[idx] = str(rank + 1)

    return answer`
      },
      dryRun: `score = [10, 3, 8, 9, 4]
Pop (-10, 0) -> rank 0 -> answer[0] = "Gold Medal"
Pop (-9, 3)  -> rank 1 -> answer[3] = "Silver Medal"
Pop (-8, 2)  -> rank 2 -> answer[2] = "Bronze Medal"
Pop (-4, 4)  -> rank 3 -> answer[4] = "4"
Pop (-3, 1)  -> rank 4 -> answer[1] = "5"`,
      trap: 'Off-by-one rank label! After Bronze (index 2), the next athlete is "4" (rank + 1), not "3".'
    },
    {
      id: 'heap-05',
      title: 'Kth Largest Number in a List',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given an integer array nums and an integer k, return the kth largest element in the array (duplicates count as separate elements).',
      example: 'Input: nums = [3, 2, 1, 5, 6, 4], k = 2 -> Output: 5 (sorted descending: 6, 5, 4, 3, 2, 1 — 2nd largest is 5).',
      why: 'A min-heap capped at size k acts like a VIP club holding only the k biggest numbers, so its smallest member (heap[0]) is automatically the kth largest.',
      hints: [
        'Surprisingly, finding the Kth LARGEST is easiest with a MIN-heap — can you see why?',
        'Keep a min-heap of size k. Whenever size exceeds k, pop the smallest number so only the k biggest survive.'
      ],
      brute: {
        desc: 'Sort the entire array in descending order and grab index k - 1.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def kth_largest_brute(nums, k):
    return sorted(nums, reverse=True)[k - 1]`
      },
      optimal: {
        desc: 'Maintain a min-heap of size k: kick out the smallest whenever size exceeds k, leaving the kth largest sitting right at index 0.',
        time: 'O(n log k)',
        space: 'O(k)',
        code: `import heapq


def find_kth_largest(nums, k):
    # This min-heap will only ever hold the k biggest numbers seen so far
    min_heap = []

    for num in nums:
        # Push the current number into our top-k club
        heapq.heappush(min_heap, num)
        # If the club gets too big, evict the smallest member
        if len(min_heap) > k:
            heapq.heappop(min_heap)

    # The smallest of the top k numbers IS the kth largest overall
    return min_heap[0]`
      },
      dryRun: `nums = [3, 2, 1, 5, 6, 4], k = 2
+3 -> [3] | +2 -> [2, 3] | +1 -> [1, 2, 3] pop 1 -> [2, 3]
+5 -> [2, 3, 5] pop 2 -> [3, 5]
+6 -> [3, 5, 6] pop 3 -> [5, 6]
+4 -> [4, 5, 6] pop 4 -> [5, 6] -> min_heap[0] = 5`,
      trap: 'Thinking "largest = max-heap" and pushing all n items into a max-heap. A min-heap of size k uses only O(k) memory and O(n log k) time, which wins hugely when k is small!'
    },
    {
      id: 'heap-06',
      title: 'Kth Largest Element in a Stream',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Design a class KthLargest that starts with k and an initial list of scores. Each call to add(val) adds a new score to the stream and returns the kth largest score seen so far.',
      example: 'Input: k = 3, nums = [4, 5, 8, 2]; add(3) -> 4; add(5) -> 5; add(10) -> 5; add(9) -> 8.',
      why: 'New numbers arrive forever, so keeping only the top k numbers in a min-heap makes every update take just O(log k).',
      hints: [
        'Once a number falls out of the top k, can it EVER climb back into the top k as more numbers arrive?',
        'Store a min-heap trimmed to size k inside __init__. In add(val), push val, pop if len > k, and return self.min_heap[0].'
      ],
      brute: {
        desc: 'Store every number ever added, re-sort the full history on each add(), and return index k - 1.',
        time: 'O(n log n) per add',
        space: 'O(n)',
        code: `class KthLargestBrute:
    def __init__(self, k, nums):
        self.k = k
        self.nums = list(nums)

    def add(self, val):
        self.nums.append(val)
        self.nums.sort(reverse=True)
        return self.nums[self.k - 1]`
      },
      optimal: {
        desc: 'Maintain a size-k min-heap so every add() discards anything outside the top k and peeks the kth largest in O(1).',
        time: 'O(log k) per add',
        space: 'O(k)',
        code: `import heapq


class KthLargest:
    def __init__(self, k, nums):
        self.k = k
        # Turn the initial list into a min-heap
        self.min_heap = list(nums)
        heapq.heapify(self.min_heap)
        # Drop any extra smaller items until only the top k remain
        while len(self.min_heap) > k:
            heapq.heappop(self.min_heap)

    def add(self, val):
        # Add the new score into the top-k heap
        heapq.heappush(self.min_heap, val)
        # Keep only the k biggest numbers seen so far
        if len(self.min_heap) > self.k:
            heapq.heappop(self.min_heap)
        # The smallest element of the top k is always the kth largest
        return self.min_heap[0]`
      },
      dryRun: `k = 3, nums = [4, 5, 8, 2] -> trim 2 -> heap = [4, 5, 8]
add(3): push 3 -> pop 3 -> [4, 5, 8] -> return 4
add(5): push 5 -> pop 4 -> [5, 5, 8] -> return 5
add(10): push 10 -> pop 5 -> [5, 8, 10] -> return 5`,
      trap: 'Handling the initial list with if instead of while! If nums starts with 10 items and k is 3, you must pop in a while loop until len(self.min_heap) <= k.'
    },
    {
      id: 'heap-07',
      title: 'Minimum Cost to Connect Ropes',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'You have several ropes of different lengths. Connecting any two ropes costs the sum of their lengths, and creates one combined rope. Find the minimum total cost to connect all ropes into a single rope.',
      example: 'Input: ropes = [4, 3, 2, 6] -> Output: 29 (connect 2+3=5 cost 5, then 4+5=9 cost 9, then 6+9=15 cost 15; total = 5+9+15 = 29).',
      why: 'Earlier ropes get added to the cost multiple times, so you always want to merge the two shortest available ropes first — a min-heap job.',
      hints: [
        'If you merge two huge ropes first, you will keep paying for their combined length on every later merge!',
        'Put all rope lengths in a min-heap. While more than one rope remains, pop the two smallest, add their sum to total_cost, and push the combined rope back.'
      ],
      brute: {
        desc: 'Sort the rope list after every single merge to pick the two shortest ones.',
        time: 'O(n^2 log n)',
        space: 'O(n)',
        code: `def connect_ropes_brute(ropes):
    arr = list(ropes)
    total = 0
    while len(arr) > 1:
        arr.sort()
        first = arr.pop(0)
        second = arr.pop(0)
        cost = first + second
        total += cost
        arr.append(cost)
    return total`
      },
      optimal: {
        desc: 'Use a min-heap to repeatedly pop the two shortest ropes, add their combined length to the cost, and push the new rope back.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `import heapq


def connect_ropes(ropes):
    # A single rope or empty list needs no connections
    if len(ropes) <= 1:
        return 0

    min_heap = list(ropes)
    heapq.heapify(min_heap)
    total_cost = 0

    # Keep merging the two shortest ropes until only one remains
    while len(min_heap) > 1:
        first = heapq.heappop(min_heap)
        second = heapq.heappop(min_heap)
        merged = first + second
        # Pay the cost of this connection
        total_cost += merged
        # Put the new longer rope back into the pool
        heapq.heappush(min_heap, merged)

    return total_cost`
      },
      dryRun: `ropes = [4, 3, 2, 6] -> min_heap = [2, 3, 4, 6]
Merge 2 + 3 = 5 (total=5), push 5 -> [4, 5, 6]
Merge 4 + 5 = 9 (total=14), push 9 -> [6, 9]
Merge 6 + 9 = 15 (total=29), push 15 -> [15] -> return 29`,
      trap: 'Forgetting to push the merged rope back onto the heap! Without pushing it, you miss the later costs where that combined rope gets connected again.'
    },
    {
      id: 'heap-08',
      title: 'K Closest Points to Origin',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of 2D points [x, y] and an integer k, return the k points closest to the origin (0, 0).',
      example: 'Input: points = [[3, 3], [5, -1], [-2, 4]], k = 2 -> Output: [[3, 3], [-2, 4]] (squared distances are 18, 26, and 20).',
      why: 'We want only the k smallest distances, so a max-heap of size k kicks out the farthest point every time we see a closer one.',
      hints: [
        'Do you actually need to compute math.sqrt(x*x + y*y) to compare distances?',
        'Use squared distance d = x*x + y*y (same order, no float rounding!). Push (-d, point) into a heap of size k and pop whenever len > k.'
      ],
      brute: {
        desc: 'Sort all points by their squared distance from the origin and slice the first k points.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def k_closest_brute(points, k):
    return sorted(points, key=lambda p: p[0] * p[0] + p[1] * p[1])[:k]`
      },
      optimal: {
        desc: 'Keep a max-heap of size k storing (-distance_squared, x, y) so only the k closest points stay in the heap.',
        time: 'O(n log k)',
        space: 'O(k)',
        code: `import heapq


def k_closest(points, k):
    # Max-heap (via negative squared distance) keeps the k closest points
    max_heap = []

    for x, y in points:
        # Compare x^2 + y^2 directly — avoids unnecessary square roots
        dist_sq = x * x + y * y
        heapq.heappush(max_heap, (-dist_sq, x, y))
        # If more than k points are stored, remove the farthest one
        if len(max_heap) > k:
            heapq.heappop(max_heap)

    # Extract the [x, y] coordinates from the surviving k entries
    return [[x, y] for _, x, y in max_heap]`
      },
      dryRun: `points = [[3, 3], [5, -1], [-2, 4]], k = 2
[3, 3]: d=18 -> heap [(-18, 3, 3)]
[5, -1]: d=26 -> heap [(-26, 5, -1), (-18, 3, 3)]
[-2, 4]: d=20 -> push (-20, -2, 4), pop (-26, 5, -1)
Surviving: [[3, 3], [-2, 4]]`,
      trap: 'Forgetting to negate dist_sq when keeping the k CLOSEST points! If you use a min-heap capped at size k, you accidentally throw away the closest points and keep the farthest ones.'
    },
    {
      id: 'heap-09',
      title: 'Top K Most Frequent Elements',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an integer array nums and an integer k, return the k numbers that appear most frequently in nums (in any order).',
      example: 'Input: nums = [1, 1, 1, 2, 2, 3], k = 2 -> Output: [1, 2] (1 appears 3 times, 2 appears 2 times, 3 appears 1 time).',
      why: 'First count frequencies with a hash map, then let a min-heap of size k keep only the k highest-frequency items.',
      hints: [
        'Two clean steps: count how often each number appears, then pick the top k by count.',
        'Push (count, num) into a min-heap and pop whenever len(heap) > k. Only the k most frequent survive!'
      ],
      brute: {
        desc: 'Count frequencies in a dictionary, sort all unique entries by count descending, and take the first k keys.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def top_k_frequent_brute(nums, k):
    counts = {}
    for num in nums:
        counts[num] = counts.get(num, 0) + 1
    ordered = sorted(counts.items(), key=lambda pair: pair[1], reverse=True)
    return [num for num, _ in ordered[:k]]`
      },
      optimal: {
        desc: 'Count frequencies in O(n), then maintain a size-k min-heap of (frequency, value) pairs to avoid sorting all unique elements.',
        time: 'O(n log k)',
        space: 'O(n)',
        code: `import heapq
from collections import Counter


def top_k_frequent(nums, k):
    # Step 1: Count how many times each number appears
    counts = Counter(nums)

    # Step 2: Keep a min-heap containing only the k highest frequencies
    min_heap = []
    for num, freq in counts.items():
        # Put freq FIRST in the tuple so Python compares by frequency
        heapq.heappush(min_heap, (freq, num))
        if len(min_heap) > k:
            # Evict the least frequent item currently in the heap
            heapq.heappop(min_heap)

    # Return just the numbers from the surviving (freq, num) pairs
    return [num for _, num in min_heap]`
      },
      dryRun: `nums = [1, 1, 1, 2, 2, 3], k = 2
counts = {1: 3, 2: 2, 3: 1}
(3, 1) -> [(3, 1)]
(2, 2) -> [(2, 2), (3, 1)]
(1, 3) -> push (1, 3), pop (1, 3) -> [(2, 2), (3, 1)]
Return [2, 1]`,
      trap: 'Putting (num, freq) instead of (freq, num) in the tuple! Python compares tuples element-by-element from left to right, so the priority score MUST come first.'
    },
    {
      id: 'heap-10',
      title: 'Sort a Nearly Sorted (K-Sorted) Array',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an array where every element is at most k positions away from its final sorted position, sort the array completely in ascending order.',
      example: 'Input: arr = [6, 5, 3, 2, 8, 10, 9], k = 3 -> Output: [2, 3, 5, 6, 8, 9, 10] (every item starts within 3 spots of home).',
      why: 'The true smallest element is guaranteed to be inside the first k + 1 elements, so a sliding min-heap window of size k + 1 sorts it faster than O(n log n).',
      hints: [
        'Where can the very smallest number of the whole array possibly be hiding if it moved at most k spots?',
        'Load the first k + 1 numbers into a min-heap. Then for each remaining number, pop the min into your output and push the new number in.'
      ],
      brute: {
        desc: 'Ignore the k-sorted guarantee and call Python\'s standard full sort.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def sort_k_sorted_brute(arr, k):
    return sorted(arr)`
      },
      optimal: {
        desc: 'Slide a min-heap of size k + 1 across the array, popping the next guaranteed minimum at each step.',
        time: 'O(n log k)',
        space: 'O(k)',
        code: `import heapq


def sort_k_sorted(arr, k):
    if not arr:
        return []

    # First window holds up to k + 1 elements (always contains the global min)
    window_size = min(k + 1, len(arr))
    min_heap = arr[:window_size]
    heapq.heapify(min_heap)

    result = []
    # Slide the window forward one element at a time
    for idx in range(window_size, len(arr)):
        result.append(heapq.heappop(min_heap))
        heapq.heappush(min_heap, arr[idx])

    # Drain whatever elements remain in the heap in sorted order
    while min_heap:
        result.append(heapq.heappop(min_heap))

    return result`
      },
      dryRun: `arr = [6, 5, 3, 2, 8, 10, 9], k = 3 -> window_size = 4
Init heap: [2, 3, 5, 6]
idx=4 (8): pop 2, push 8 -> [3, 5, 6, 8]
idx=5 (10): pop 3, push 10 -> [5, 6, 8, 10]
idx=6 (9): pop 5, push 9 -> [6, 8, 9, 10]
Drain heap -> 6, 8, 9, 10 -> [2, 3, 5, 6, 8, 9, 10]`,
      trap: 'Using a window size of k instead of k + 1! An element starting at index k is k spots away from index 0, so index 0..k has k + 1 elements.'
    },
    {
      id: 'heap-11',
      title: 'Task Scheduler with Cooldown',
      diff: 'Medium',
      xp: 25,
      statement: 'You have a list of CPU tasks (letters) and a cooldown integer n. The same task must wait at least n intervals before running again (you can stay idle during a tick). Return the minimum number of time units needed to finish all tasks.',
      example: 'Input: tasks = ["A", "A", "A", "B", "B", "B"], n = 2 -> Output: 8 (A -> B -> idle -> A -> B -> idle -> A -> B).',
      why: 'Always running the task with the MOST remaining copies prevents getting stuck with leftover copies of one task at the end.',
      hints: [
        'Which task should you run first when several tasks are ready to go?',
        'Use a max-heap of remaining counts plus a waiting queue storing (ready_time, count). Move tasks from the queue back to the heap when time == ready_time.'
      ],
      brute: {
        desc: 'Track a last-used timestamp per task and scan all task types every tick to pick the ready one with the highest count.',
        time: 'O(total_time * 26)',
        space: 'O(26)',
        code: `from collections import Counter


def least_interval_brute(tasks, n):
    counts = Counter(tasks)
    last_run = {t: -n - 1 for t in counts}
    time = 0
    remaining = len(tasks)
    while remaining > 0:
        best_task = None
        for task, cnt in counts.items():
            if cnt > 0 and time - last_run[task] > n:
                if best_task is None or cnt > counts[best_task]:
                    best_task = task
        if best_task is not None:
            counts[best_task] -= 1
            last_run[best_task] = time
            remaining -= 1
        time += 1
    return time`
      },
      optimal: {
        desc: 'Simulate the schedule using a max-heap of ready task counts and a FIFO cooldown queue storing when each task becomes ready again.',
        time: 'O(total_time * log 26)',
        space: 'O(26)',
        code: `import heapq
from collections import Counter, deque


def least_interval(tasks, n):
    # Max-heap of remaining task counts (negated for heapq)
    max_heap = [-cnt for cnt in Counter(tasks).values()]
    heapq.heapify(max_heap)

    # Queue holds tasks currently cooling down: (ready_time, remaining_neg_cnt)
    cooldown = deque()
    time = 0

    while max_heap or cooldown:
        time += 1
        if max_heap:
            # Run the most frequent ready task (add 1 because count is negative)
            rem = heapq.heappop(max_heap) + 1
            # If more copies remain, put it in cooldown until time + n
            if rem != 0:
                cooldown.append((time + n, rem))

        # If the front cooling task has finished waiting, put it back in heap
        if cooldown and cooldown[0][0] == time:
            _, ready_cnt = cooldown.popleft()
            heapq.heappush(max_heap, ready_cnt)

    return time`
      },
      dryRun: `tasks = [A, A, A, B, B, B], n = 2 -> max_heap = [-3, -3]
t=1: run A (rem -2), cool until 3 | t=2: run B (rem -2), cool until 4
t=3: idle, A ready! | t=4: run A (rem -1), cool until 6, B ready!
t=5: run B (rem -1), cool until 7 | t=6: idle, A ready!
t=7: run A (done), B ready! | t=8: run B (done) -> return 8`,
      trap: 'Re-pushing a task with rem == 0 back into the cooldown queue, or using ready_time = time + n + 1 (off by one because we check cooldown at the end of the tick).'
    },
    {
      id: 'heap-12',
      title: 'Merge K Sorted Lists',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of k individually sorted arrays of integers, merge them all into one single sorted array.',
      example: 'Input: lists = [[1, 4, 5], [1, 3, 4], [2, 6]] -> Output: [1, 1, 2, 3, 4, 4, 5, 6].',
      why: 'At any moment, the next smallest overall value must be at the front of one of the k lists — a min-heap finds it in O(log k) instead of scanning all k fronts.',
      hints: [
        'Instead of flattening and sorting from scratch, compare only the current front element of each non-empty list.',
        'Push (value, list_index, element_index) for the first item of each list. Pop the smallest, append it, and push the next element from that same list!'
      ],
      brute: {
        desc: 'Dump every value from every list into one big list and sort the entire thing.',
        time: 'O(N log N)',
        space: 'O(N)',
        code: `def merge_k_lists_brute(lists):
    combined = []
    for arr in lists:
        combined.extend(arr)
    combined.sort()
    return combined`
      },
      optimal: {
        desc: 'Keep a min-heap holding one front element from each list, popping the smallest and advancing that list pointer each step.',
        time: 'O(N log k)',
        space: 'O(N + k)',
        code: `import heapq


def merge_k_sorted_lists(lists):
    # Heap stores (value, which_list, index_in_list)
    min_heap = []
    for list_idx, arr in enumerate(lists):
        # Skip empty lists safely
        if arr:
            heapq.heappush(min_heap, (arr[0], list_idx, 0))

    merged = []
    while min_heap:
        # Pop the globally smallest current front item
        val, list_idx, elem_idx = heapq.heappop(min_heap)
        merged.append(val)

        # If that same list has another item, push it into the heap
        next_idx = elem_idx + 1
        if next_idx < len(lists[list_idx]):
            next_val = lists[list_idx][next_idx]
            heapq.heappush(min_heap, (next_val, list_idx, next_idx))

    return merged`
      },
      dryRun: `lists = [[1, 4, 5], [1, 3, 4], [2, 6]]
Init heap: [(1,0,0), (1,1,0), (2,2,0)]
Pop (1,0,0) -> out=[1], push (4,0,1)
Pop (1,1,0) -> out=[1,1], push (3,1,1)
Pop (2,2,0) -> out=[1,1,2], push (6,2,1)
Continue popping 3, 4, 4, 5, 6 -> [1, 1, 2, 3, 4, 4, 5, 6]`,
      trap: 'Forgetting to skip empty sublists (if arr:) before accessing arr[0], which throws an IndexError when input contains [].'
    }
  ]
};
