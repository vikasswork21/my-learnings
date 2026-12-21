window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['recursion-backtracking'] = {
  slug: 'recursion-backtracking',
  icon: '🔁',
  name: 'Recursion & Backtracking',
  plain: 'Recursion solves a big problem by calling the same function on a slightly smaller version of itself until it hits a simple stopping point (the base case). Backtracking builds on that idea to explore all valid choices: try one option, recurse to explore where it leads, then undo your choice and try the next option.',
  analogy: 'Imagine walking through a maze with a piece of chalk. At every fork, you pick a tunnel and draw a line. If you hit a dead end, you walk back to the fork, erase that last choice, and try the next tunnel.',
  triggers: 'Generate all subsets/permutations/combinations, valid parentheses, solve maze/board, nested lists/trees, base case + smaller subproblem, phone letter combinations, sum to target.',
  toolbox: `Every recursive function needs TWO parts:
1. Base case: when to stop immediately (so it never loops forever!)
2. Recursive step: make the problem smaller and call itself

The 3-step Backtracking Recipe (Choose -> Explore -> Undo):
  path.append(choice)          # 1. CHOOSE
  backtrack(next_state, path)  # 2. EXPLORE
  path.pop()                   # 3. UNDO (restore state for next choice!)

CRITICAL copy rule:
  result.append(path[:])       # Save a COPY, NOT path itself!`,
  trap: 'Writing result.append(path) instead of result.append(path[:])! Because backtracking keeps mutating and popping that same path list, forgetting to copy leaves your answer full of empty lists [[], [], []] at the end.',
  template: `def generate_subsets(nums):
    result = []

    def backtrack(start, path):
        # Record a COPY of the current choice set
        result.append(path[:])

        # Try adding each remaining element
        for i in range(start, len(nums)):
            path.append(nums[i])          # 1. Choose
            backtrack(i + 1, path)        # 2. Explore further choices
            path.pop()                    # 3. Undo choice (backtrack!)

    backtrack(0, [])
    return result`,
  questions: [
    {
      id: 'rec-01',
      title: 'Sum of Numbers from 1 to N',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a non-negative integer n, compute the sum 1 + 2 + 3 + ... + n using recursion (return 0 when n is 0).',
      example: 'Input: n = 4 -> Output: 10 (4 + 3 + 2 + 1 + 0 = 10).',
      why: 'The sum up to n is simply n plus the smaller identical problem of summing up to n - 1.',
      hints: [
        'What is the simplest input n whose answer you already know with zero work?',
        'Base case: if n <= 0 return 0. Recursive case: return n + sum_to_n(n - 1).'
      ],
      brute: {
        desc: 'Use a standard for-loop to add every number from 1 up to n.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def sum_to_n_iter(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total`
      },
      optimal: {
        desc: 'Break the sum down recursively into n + sum_to_n(n - 1) until reaching the base case n == 0.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def sum_to_n(n):
    # Base case: stopping condition so recursion finishes
    if n <= 0:
        return 0
    # Recursive step: current number plus the sum of all smaller numbers
    return n + sum_to_n(n - 1)`
      },
      dryRun: `sum_to_n(4) -> 4 + sum_to_n(3)
            -> 4 + 3 + sum_to_n(2)
            -> 4 + 3 + 2 + sum_to_n(1)
            -> 4 + 3 + 2 + 1 + 0 = 10`,
      trap: 'Forgetting the base case (or checking n == 1 when someone passes n = 0), which leads to RecursionError: maximum recursion depth exceeded.'
    },
    {
      id: 'rec-02',
      title: 'Factorial of N',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a non-negative integer n, return n! (the product 1 * 2 * ... * n). By definition, 0! = 1.',
      example: 'Input: n = 5 -> Output: 120 (5 * 4 * 3 * 2 * 1 = 120).',
      why: 'n! naturally equals n times the smaller problem (n - 1)!, stopping cleanly at 0! = 1.',
      hints: [
        'Notice how factorial looks just like sum_to_n, except we multiply instead of add.',
        'Base case: if n <= 1 return 1 (so both 0! and 1! return 1). Recursive step: return n * factorial(n - 1).'
      ],
      brute: {
        desc: 'Multiply numbers from 1 to n iteratively using a loop.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def factorial_iter(n):
    product = 1
    for i in range(2, n + 1):
        product *= i
    return product`
      },
      optimal: {
        desc: 'Express factorial directly as n * factorial(n - 1) with base case n <= 1 returning 1.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def factorial(n):
    # Base case: 0! and 1! are both defined as 1
    if n <= 1:
        return 1
    # Recursive step: multiply n by the factorial of n - 1
    return n * factorial(n - 1)`
      },
      dryRun: `factorial(4) -> 4 * factorial(3)
             -> 4 * 3 * factorial(2)
             -> 4 * 3 * 2 * factorial(1)
             -> 4 * 3 * 2 * 1 = 24`,
      trap: 'Returning 0 instead of 1 in the base case! Multiplying anything by 0 wipes out the entire answer and returns 0 for every n.'
    },
    {
      id: 'rec-03',
      title: 'Check if a Word is a Palindrome',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a string s, return True if it reads the same forwards and backwards (like "racecar"), using recursion.',
      example: 'Input: s = "racecar" -> Output: True (first & last "r" match, leaving "aceca", which also matches inward).',
      why: 'A word is a palindrome if its outer two letters match AND the smaller substring between them is also a palindrome.',
      hints: [
        'Compare the first and last letters. If they do not match, stop immediately and return False!',
        'Use left and right index pointers so you do not copy strings: base case left >= right returns True.'
      ],
      brute: {
        desc: 'Slice off the first and last letters on every recursive call (s[1:-1]), creating new strings each step.',
        time: 'O(n^2)',
        space: 'O(n^2)',
        code: `def is_palindrome_brute(s):
    if len(s) <= 1:
        return True
    if s[0] != s[-1]:
        return False
    return is_palindrome_brute(s[1:-1])`
      },
      optimal: {
        desc: 'Pass left and right pointers inward recursively so we check matching outer characters with zero string copying.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def is_palindrome(s):
    def check(left, right):
        # Base case: pointers met or crossed, so every pair matched
        if left >= right:
            return True
        # Fail immediately if outer characters differ
        if s[left] != s[right]:
            return False
        # Shrink inward and check the smaller middle substring
        return check(left + 1, right - 1)

    return check(0, len(s) - 1)`
      },
      dryRun: `s = "radar"
check(0, 4): 'r' == 'r' -> check(1, 3)
check(1, 3): 'a' == 'a' -> check(2, 2)
check(2, 2): left >= right -> return True`,
      trap: 'Checking only left == right in the base case. For even-length strings like "abba", pointers jump from (1, 2) to (2, 1) and cross right past each other — always use left >= right!'
    },
    {
      id: 'rec-04',
      title: 'Reverse a String Recursively',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a string s, return a brand-new string with all characters in reverse order using recursion.',
      example: 'Input: s = "hello" -> Output: "olleh" (swap first/last inward, or move last char to the front).',
      why: 'Swapping the outer two letters reduces the problem to reversing just the middle slice between them.',
      hints: [
        'Convert s to a list of characters so swapping two positions is easy and fast.',
        'Swap chars[left] and chars[right], then recurse on (left + 1, right - 1) until left >= right.'
      ],
      brute: {
        desc: 'Repeatedly concatenate the last character with the reversed prefix (creates a new string at every call).',
        time: 'O(n^2)',
        space: 'O(n^2)',
        code: `def reverse_string_brute(s):
    if len(s) <= 1:
        return s
    return s[-1] + reverse_string_brute(s[:-1])`
      },
      optimal: {
        desc: 'Convert once to a mutable list, swap characters inward recursively with two pointers, and join once at the end.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def reverse_string(s):
    # Strings are immutable in Python, so work on a list of characters
    chars = list(s)

    def swap_inward(left, right):
        # Base case: reached or passed the center
        if left >= right:
            return
        # Swap the outer pair
        chars[left], chars[right] = chars[right], chars[left]
        # Recursively reverse the remaining inner slice
        swap_inward(left + 1, right - 1)

    swap_inward(0, len(chars) - 1)
    return ''.join(chars)`
      },
      dryRun: `s = "abcd" -> chars = ['a', 'b', 'c', 'd']
swap(0, 3): ['d', 'b', 'c', 'a']
swap(1, 2): ['d', 'c', 'b', 'a']
swap(2, 1): base case, stop -> join to "dcba"`,
      trap: 'Trying to assign s[left] = s[right] directly on a Python string, which raises TypeError because strings cannot be modified in place.'
    },
    {
      id: 'rec-05',
      title: 'Sum of All Elements in a Nested List',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list that can contain integers AND other nested lists of integers (to any depth), return the sum of every integer inside.',
      example: 'Input: nested = [1, [2, 3], [4, [5]]] -> Output: 15 (1 + 2 + 3 + 4 + 5 = 15).',
      why: 'You cannot write fixed nested loops when depth is unknown, whereas recursion handles any nesting depth naturally.',
      hints: [
        'As you loop over each item, there are only two possibilities: it is a number, or it is another list.',
        'Use isinstance(item, list): if True, add nested_sum(item); otherwise add item directly.'
      ],
      brute: {
        desc: 'Use an explicit stack to manually flatten every nested list into one big list, then call sum().',
        time: 'O(n)',
        space: 'O(n)',
        code: `def nested_sum_stack(nested):
    stack = list(nested)
    total = 0
    while stack:
        item = stack.pop()
        if isinstance(item, list):
            stack.extend(item)
        else:
            total += item
    return total`
      },
      optimal: {
        desc: 'Loop through each item: add numbers directly, and recursively sum any inner list no matter how deeply it is nested.',
        time: 'O(n)',
        space: 'O(d)',
        code: `def nested_sum(nested):
    total = 0
    for item in nested:
        if isinstance(item, list):
            # Item is another list — let recursion handle its depth
            total += nested_sum(item)
        else:
            # Base case: item is a plain number, add it straight in
            total += item
    return total`
      },
      dryRun: `nested = [1, [2, 3], [4, [5]]]
item 1 -> total = 1
item [2, 3] -> recurse -> 2 + 3 = 5 -> total = 6
item [4, [5]] -> recurse -> 4 + recurse([5]) -> 4 + 5 = 9
Final total: 6 + 9 = 15`,
      trap: 'Forgetting to handle empty nested lists like [1, [], [2]]. Our loop safely adds 0 for [] and keeps going!'
    },
    {
      id: 'rec-06',
      title: 'Fast Power Function pow(x, n)',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Compute x raised to the power n (where n is an integer, possibly negative or 0) without calling x ** n.',
      example: 'Input: x = 2.0, n = 10 -> Output: 1024.0 (split n=10 into 2^5 * 2^5 instead of multiplying 10 times).',
      why: 'Splitting the exponent in half on every recursive call turns n multiplications into just log(n) multiplications.',
      hints: [
        'If you already know x^5, how fast can you compute x^10?',
        'Compute half = power(x, n // 2). If n is even, return half * half; if odd, return half * half * x. For negative n, flip to 1 / power(x, -n).'
      ],
      brute: {
        desc: 'Multiply x by itself |n| times in a simple loop.',
        time: 'O(|n|)',
        space: 'O(1)',
        code: `def my_pow_brute(x, n):
    if n < 0:
        x = 1 / x
        n = -n
    result = 1.0
    for _ in range(n):
        result *= x
    return result`
      },
      optimal: {
        desc: 'Use recursive exponentiation by squaring: compute half once, square it, and multiply by x one extra time when n is odd.',
        time: 'O(log |n|)',
        space: 'O(log |n|)',
        code: `def my_pow(x, n):
    # Convert negative exponents into a positive exponent on 1 / x
    if n < 0:
        return my_pow(1.0 / x, -n)

    def fast_power(base, exp):
        # Base case: anything to the power of 0 is 1
        if exp == 0:
            return 1.0
        # Compute half ONCE and reuse it (critical for O(log n) speed!)
        half = fast_power(base, exp // 2)
        if exp % 2 == 0:
            return half * half
        else:
            return half * half * base

    return fast_power(x, n)`
      },
      dryRun: `my_pow(2.0, 5):
fast_power(2, 5) -> needs half = fast_power(2, 2)
fast_power(2, 2) -> needs half = fast_power(2, 1)
fast_power(2, 1) -> half=1.0 -> odd -> 1*1*2 = 2.0
fast_power(2, 2) -> even -> 2*2 = 4.0
fast_power(2, 5) -> odd -> 4*4*2 = 32.0`,
      trap: 'Calling fast_power(base, exp // 2) * fast_power(base, exp // 2) TWICE! Doing that throws away the speedup and turns O(log n) right back into O(n).'
    },
    {
      id: 'rec-07',
      title: 'Generate All Binary Strings of Length N',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a non-negative integer n, return a list of all possible binary strings (made of "0" and "1") of exact length n.',
      example: 'Input: n = 2 -> Output: ["00", "01", "10", "11"] (there are 2^2 = 4 binary strings of length 2).',
      why: 'Every position branches into exactly two choices ("0" or "1"), making this the gentlest possible introduction to backtracking trees.',
      hints: [
        'At position 0 you can pick "0" or "1". Once picked, what smaller problem remains?',
        'Use backtrack(path): when len(path) == n, save "".join(path). Otherwise loop over ("0", "1"): append, recurse, pop.'
      ],
      brute: {
        desc: 'Loop through integers 0 to 2^n - 1 and format each number in zero-padded binary.',
        time: 'O(n * 2^n)',
        space: 'O(n * 2^n)',
        code: `def binary_strings_iter(n):
    result = []
    for num in range(1 << n):
        result.append(format(num, f'0{n}b'))
    return result`
      },
      optimal: {
        desc: 'Use choose-explore-undo backtracking to branch between "0" and "1" at each position up to length n.',
        time: 'O(n * 2^n)',
        space: 'O(n)',
        code: `def binary_strings(n):
    result = []

    def backtrack(path):
        # Base case: reached the target length, save the completed string
        if len(path) == n:
            result.append(''.join(path))
            return

        # Try both choices for the next character
        for bit in ('0', '1'):
            path.append(bit)      # 1. Choose
            backtrack(path)       # 2. Explore
            path.pop()            # 3. Undo choice before trying the next bit

    backtrack([])
    return result`
      },
      dryRun: `n = 2
path=[] -> try '0' -> path=['0'] -> try '0' -> save "00", pop
                                 -> try '1' -> save "01", pop
        -> pop '0', try '1' -> path=['1'] -> save "10", save "11"
Result: ["00", "01", "10", "11"]`,
      trap: 'Forgetting path.pop() after backtrack(path)! Without undoing your choice, path grows longer and longer and you miss the second branch completely.'
    },
    {
      id: 'rec-08',
      title: 'Generate All Subsets (Power Set)',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of unique integers nums, return all possible subsets (the power set), including the empty subset []. No duplicate subsets.',
      example: 'Input: nums = [1, 2, 3] -> Output: [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]] (8 total).',
      why: 'Every element gives a clean choice: include it in the current subset or skip past it — backtracking explores every combination cleanly.',
      hints: [
        'Use a start index so you only move forward through nums (that guarantees [1, 2] and [2, 1] are never both created).',
        'At the top of backtrack(start, path), record path[:]. Then loop i from start to len(nums) - 1: choose nums[i], recurse with i + 1, and pop.'
      ],
      brute: {
        desc: 'Start with [[]] and for every number duplicate all existing subsets with that number added.',
        time: 'O(n * 2^n)',
        space: 'O(n * 2^n)',
        code: `def subsets_iter(nums):
    result = [[]]
    for num in nums:
        new_sets = [sub + [num] for sub in result]
        result.extend(new_sets)
    return result`
      },
      optimal: {
        desc: 'Explore forward-only choices with backtracking, saving a copy of path at every node in the recursion tree.',
        time: 'O(n * 2^n)',
        space: 'O(n)',
        code: `def subsets(nums):
    result = []

    def backtrack(start, path):
        # Every partial path is a valid subset — save a COPY of it!
        result.append(path[:])

        # Only pick elements at or after start to avoid duplicate subsets
        for i in range(start, len(nums)):
            path.append(nums[i])      # 1. Choose nums[i]
            backtrack(i + 1, path)    # 2. Explore elements strictly after i
            path.pop()                # 3. Undo choice for the next iteration

    backtrack(0, [])
    return result`
      },
      dryRun: `nums = [1, 2]
start=0, path=[] -> save []
  i=0 (1): path=[1] -> save [1]
    i=1 (2): path=[1, 2] -> save [1, 2], pop 2
  pop 1
  i=1 (2): path=[2] -> save [2], pop 2
Result: [[], [1], [1, 2], [2]]`,
      trap: 'Writing result.append(path) instead of result.append(path[:])! You end up with [[], [], [], []] because every saved entry points to the exact same list.'
    },
    {
      id: 'rec-09',
      title: 'Generate All Permutations',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of distinct integers nums, return all possible orderings (permutations) of the elements.',
      example: 'Input: nums = [1, 2, 3] -> Output: [[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]] (3! = 6 total).',
      why: 'Unlike subsets, order matters here — so any unused element can be picked next, tracked cleanly with a used boolean array.',
      hints: [
        'In subsets you only looked forward from start. Why can you NOT use start in permutations?',
        'Keep a boolean list used = [False] * len(nums). For each unused index i, mark used[i] = True, append nums[i], recurse, then pop and reset used[i] = False.'
      ],
      brute: {
        desc: 'Use Python\'s built-in itertools.permutations helper (great to know, though interviews ask you to code the backtracking).',
        time: 'O(n * n!)',
        space: 'O(n * n!)',
        code: `import itertools


def permute_builtin(nums):
    return [list(p) for p in itertools.permutations(nums)]`
      },
      optimal: {
        desc: 'Track which positions are already placed with a boolean array, using choose-explore-undo to build every ordering.',
        time: 'O(n * n!)',
        space: 'O(n)',
        code: `def permute(nums):
    result = []
    used = [False] * len(nums)

    def backtrack(path):
        # Base case: path holds all elements — save a copy!
        if len(path) == len(nums):
            result.append(path[:])
            return

        # Try placing every element that has not been used yet
        for i in range(len(nums)):
            if used[i]:
                continue
            # 1. Choose
            used[i] = True
            path.append(nums[i])
            # 2. Explore
            backtrack(path)
            # 3. Undo both changes so the next branch sees clean state
            path.pop()
            used[i] = False

    backtrack([])
    return result`
      },
      dryRun: `nums = [1, 2]
Pick 1 (used=[T,F], path=[1]) -> pick 2 -> save [1, 2], undo 2, undo 1
Pick 2 (used=[F,T], path=[2]) -> pick 1 -> save [2, 1], undo 1, undo 2
Result: [[1, 2], [2, 1]]`,
      trap: 'Forgetting to reset used[i] = False right next to path.pop()! Every state change you make before recursing must be undone after returning.'
    },
    {
      id: 'rec-10',
      title: 'Combination Sum (Reuse Allowed)',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of distinct positive integers candidates and a target integer, return all unique combinations that sum to target. You may reuse the same candidate any number of times.',
      example: 'Input: candidates = [2, 3, 6, 7], target = 7 -> Output: [[2, 2, 3], [7]].',
      why: 'Sorting lets you stop exploring as soon as remaining sum turns negative, and passing i (not i + 1) allows reusing the same number without producing duplicate orderings.',
      hints: [
        'How do you allow reusing candidates[i] while still preventing both [2, 2, 3] and [2, 3, 2] from showing up?',
        'Recurse with start = i (NOT i + 1 and NOT 0). Subtract candidates[i] from remaining; if sorted and candidates[i] > remaining, break early!'
      ],
      brute: {
        desc: 'Explore all combinations starting from index 0 every time, then sort and deduplicate matching tuples at the end.',
        time: 'O(n^(T/min))',
        space: 'O(T/min)',
        code: `def combination_sum_brute(candidates, target):
    found = set()

    def dfs(remaining, path):
        if remaining == 0:
            found.add(tuple(sorted(path)))
            return
        if remaining < 0:
            return
        for num in candidates:
            path.append(num)
            dfs(remaining - num, path)
            path.pop()

    dfs(target, [])
    return [list(combo) for combo in found]`
      },
      optimal: {
        desc: 'Sort candidates for early pruning and recurse with index i (reuse allowed, never go backward) to avoid duplicate sets completely.',
        time: 'O(n^(T/min)) worst, heavily pruned',
        space: 'O(T/min)',
        code: `def combination_sum(candidates, target):
    # Sorting lets us break early as soon as a number exceeds remaining
    ordered = sorted(candidates)
    result = []

    def backtrack(start, remaining, path):
        # Hit exact target — save a copy of this combination
        if remaining == 0:
            result.append(path[:])
            return

        for i in range(start, len(ordered)):
            num = ordered[i]
            # Because ordered is sorted, all later numbers are also too big
            if num > remaining:
                break
            path.append(num)                          # 1. Choose num
            backtrack(i, remaining - num, path)       # 2. Pass i so reuse is allowed
            path.pop()                                # 3. Undo choice

    backtrack(0, target, [])
    return result`
      },
      dryRun: `candidates = [2, 3, 6, 7], target = 7
Pick 2 (rem=5) -> pick 2 (rem=3) -> pick 2 (rem=1) -> 2>1 break
                                 -> pick 3 (rem=0) -> save [2, 2, 3]!
Pick 3 (rem=4) -> pick 3 (rem=1) -> break
Pick 6 (rem=1) -> break | Pick 7 (rem=0) -> save [7]!`,
      trap: 'Passing i + 1 (which accidentally forbids reusing numbers) or passing 0 (which produces duplicate orderings like [2, 3, 2] and [3, 2, 2]). Passing i hits the sweet spot!'
    },
    {
      id: 'rec-11',
      title: 'Generate Valid Parentheses',
      diff: 'Medium',
      xp: 25,
      statement: 'Given n pairs of parentheses, generate every combination of well-formed (properly balanced) parentheses strings.',
      example: 'Input: n = 3 -> Output: ["((()))", "(()())", "(())()", "()(())", "()()()"] (5 valid strings).',
      why: 'Two tiny guard rules let backtracking build ONLY valid strings directly, never wasting time generating broken ones.',
      hints: [
        'When is it legal to add an opening "("? When is it legal to add a closing ")"?',
        'Add "(" anytime open_count < n. Add ")" only when close_count < open_count (you can only close what is already open!).'
      ],
      brute: {
        desc: 'Generate all 2^(2n) strings of "(" and ")", then filter to keep only balanced ones.',
        time: 'O(n * 2^(2n))',
        space: 'O(n)',
        code: `def generate_parens_brute(n):
    def is_valid(s):
        balance = 0
        for ch in s:
            balance += 1 if ch == '(' else -1
            if balance < 0:
                return False
        return balance == 0

    result = []

    def build(path):
        if len(path) == 2 * n:
            text = ''.join(path)
            if is_valid(text):
                result.append(text)
            return
        for ch in ('(', ')'):
            path.append(ch)
            build(path)
            path.pop()

    build([])
    return result`
      },
      optimal: {
        desc: 'Prune invalid branches during backtracking using two counters: open_count < n for "(" and close_count < open_count for ")".',
        time: 'O(4^n / sqrt(n))',
        space: 'O(n)',
        code: `def generate_parenthesis(n):
    result = []

    def backtrack(open_cnt, close_cnt, path):
        # Base case: used all n opening and n closing parentheses
        if len(path) == 2 * n:
            result.append(''.join(path))
            return

        # Rule 1: We can add '(' if we have not used all n yet
        if open_cnt < n:
            path.append('(')
            backtrack(open_cnt + 1, close_cnt, path)
            path.pop()

        # Rule 2: We can add ')' only if an unmatched '(' is waiting
        if close_cnt < open_cnt:
            path.append(')')
            backtrack(open_cnt, close_cnt + 1, path)
            path.pop()

    backtrack(0, 0, [])
    return result`
      },
      dryRun: `n = 2
Start (0,0,"") -> add '(' -> (1,0,"(")
  -> add '(' -> (2,0,"((") -> only ')' allowed -> save "(())"
  -> add ')' -> (1,1,"()") -> add '(' -> (2,1,"()(") -> save "()()"
Result: ["(())", "()()"]`,
      trap: 'Checking close_cnt < n instead of close_cnt < open_cnt! That allows invalid strings like ")(" where a closing parenthesis appears before any opening one.'
    },
    {
      id: 'rec-12',
      title: 'Letter Combinations of a Phone Number',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a string of digits from "2" to "9", return all possible letter combinations those digits could represent on a classic phone keypad (2="abc", 3="def", etc.). Return [] for an empty string.',
      example: 'Input: digits = "23" -> Output: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"].',
      why: 'Each digit index gives a small menu of letters to choose from — backtracking walks down one digit at a time and explores every branch.',
      hints: [
        'Store the keypad mapping in a simple dictionary mapping "2" -> "abc", ..., "9" -> "wxyz".',
        'Use backtrack(idx, path): when idx == len(digits), save "".join(path). Otherwise loop over each letter mapped to digits[idx].'
      ],
      brute: {
        desc: 'Expand combinations iteratively by building a new list of strings after every digit.',
        time: 'O(n * 4^n)',
        space: 'O(n * 4^n)',
        code: `def letter_combos_iter(digits):
    if not digits:
        return []
    keypad = {
        '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
        '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'
    }
    combos = ['']
    for d in digits:
        combos = [prefix + ch for prefix in combos for ch in keypad[d]]
    return combos`
      },
      optimal: {
        desc: 'Use clean backtracking with a keypad dictionary to pick one letter per digit position, saving each completed string.',
        time: 'O(n * 4^n)',
        space: 'O(n)',
        code: `def letter_combinations(digits):
    # Empty input must return [] (not [''])
    if not digits:
        return []

    keypad = {
        '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
        '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'
    }
    result = []

    def backtrack(idx, path):
        # Base case: picked one letter for every digit
        if idx == len(digits):
            result.append(''.join(path))
            return

        # Try every letter mapped to the current digit
        for ch in keypad[digits[idx]]:
            path.append(ch)             # 1. Choose letter
            backtrack(idx + 1, path)    # 2. Move to the next digit
            path.pop()                  # 3. Undo letter for next branch

    backtrack(0, [])
    return result`
      },
      dryRun: `digits = "23"
idx=0 ('2' -> "abc"):
  pick 'a' -> idx=1 ('3' -> "def") -> save "ad", "ae", "af"
  pick 'b' -> idx=1 ('3' -> "def") -> save "bd", "be", "bf"
  pick 'c' -> idx=1 ('3' -> "def") -> save "cd", "ce", "cf"`,
      trap: 'Forgetting the if not digits: return [] check at the start! Without it, backtracking immediately hits idx == 0 == len("") and wrongly returns [""] instead of [].'
    }
  ]
};
