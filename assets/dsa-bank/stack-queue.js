window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['stack-queue'] = {
  slug: 'stack-queue',
  icon: '🥞',
  name: 'Stacks, Queues & Deques',
  plain: 'Stacks handle the newest item first (like a stack of pancakes), queues handle the oldest item first (like a coffee shop line), and deques let you quickly add or remove from both ends.',
  analogy: 'A stack is a pile of clean plates where you only take the top plate (LIFO). A queue is a grocery checkout line where the first person in is the first person served (FIFO). A deque is a train with doors at both the front and back.',
  triggers: 'matching brackets, undo/backspace, most recent item, level-by-level processing, first-come-first-served, next greater/smaller element, sliding window max/min, reverse polish notation, monotone order',
  toolbox: 'Stack (Python list): append(x) to push, pop() to pop top, s[-1] to peek, not s to check empty.\nQueue (collections.deque): append(x) to join back, popleft() to leave front, q[0] to peek front.\nDeque (collections.deque): append/appendleft and pop/popleft — all O(1) fast!',
  trap: 'Calling pop(), popleft(), or reading s[-1] on an empty stack/queue crashes with IndexError. Always guard with "while stack:" or "if not stack:" first. Also never use list.pop(0) for a queue — it shifts every item and turns O(1) into O(n)!',
  template: `from collections import deque

# Stack (Last-In, First-Out)
def stack_pattern(items):
    stack = []
    for item in items:
        # Process earlier items while top breaks a rule
        while stack and False:
            stack.pop()
        stack.append(item)
    return stack

# Queue (First-In, First-Out)
def queue_pattern(items):
    q = deque(items)
    result = []
    while q:
        curr = q.popleft()
        result.append(curr)
    return result`,
  questions: [
    {
      id: 'sq-01',
      title: 'Valid Parentheses',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a string made only of the bracket characters (, ), [, ], {, and }, decide if every opening bracket is closed by the exact same type in the right order.',
      example: 'Input: "({[]})" -> Output: True (innermost [ ] closes first, then { }, then ( )). Input: "(]" -> Output: False.',
      why: 'The most recently opened bracket must be the very first one closed — that is the exact Last-In, First-Out rule of a stack.',
      hints: [
        'As you read from left to right, remember every opening bracket you still need to close.',
        'Use a dictionary mapping each closing bracket to its matching opener, and pop from the stack to check if they match.'
      ],
      brute: {
        desc: 'Repeatedly search for and delete "()", "[]", and "{}" pairs until nothing changes, then check if the string is empty.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def is_valid_brute(s):
    prev = None
    while prev != s:
        prev = s
        s = s.replace("()", "").replace("[]", "").replace("{}", "")
    return s == ""`
      },
      optimal: {
        desc: 'Push opening brackets onto a stack. Whenever you see a closing bracket, make sure the top of the stack holds its matching opener and pop it off.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def is_valid(s):
    # Map each closing bracket to the opener it requires
    pairs = {")": "(", "]": "[", "}": "{"}
    # Stack holds unclosed opening brackets in order
    stack = []

    for ch in s:
        if ch in pairs:
            # Closing bracket with empty stack or wrong opener fails
            if not stack or stack[-1] != pairs[ch]:
                return False
            # Matched pair cancels out
            stack.pop()
        else:
            # Opening bracket waits on top for its partner
            stack.append(ch)

    # Valid only if no unclosed brackets remain
    return len(stack) == 0`
      },
      dryRun: `s = "({[]})"
ch='(' -> push -> stack=['(']
ch='{' -> push -> stack=['(', '{']
ch='[' -> push -> stack=['(', '{', '[']
ch=']' -> matches '[' -> pop -> stack=['(', '{']
ch='}' -> matches '{' -> pop -> stack=['(']
ch=')' -> matches '(' -> pop -> stack=[] -> True`,
      trap: 'Forgetting to check "len(stack) == 0" at the end causes inputs like "(((" to wrongly return True. Also check "if not stack" before reading stack[-1] for inputs like ")".'
    },
    {
      id: 'sq-02',
      title: 'Reverse a String Using a Stack',
      diff: 'Easy',
      xp: 10,
      statement: 'Write a function that reverses a given string by pushing all characters onto a stack and popping them back off in reverse order.',
      example: 'Input: "hello" -> Output: "olleh" (the last letter pushed is the first letter popped).',
      why: 'A stack naturally flips order because the last character put in is always the first one that comes out.',
      hints: [
        'Put each letter of the string into a list one by one using append().',
        'Pop letters off one by one until the stack is empty and join them together.'
      ],
      brute: {
        desc: 'Build a reversed string by prepending each character to the front of a brand-new string on every step.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def reverse_string_brute(s):
    result = ""
    for ch in s:
        result = ch + result
    return result`
      },
      optimal: {
        desc: 'Push every character onto a stack, then pop them into a list and join once at the end to avoid slow repeated string copying.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def reverse_string(s):
    # Push all characters onto the stack
    stack = []
    for ch in s:
        stack.append(ch)

    # Pop characters off (last-in comes out first)
    output = []
    while stack:
        output.append(stack.pop())

    # Join once in O(n) time instead of copying strings repeatedly
    return "".join(output)`
      },
      dryRun: `s = "cat"
Push phase: stack = ['c', 'a', 't']
Pop 't' -> output=['t']
Pop 'a' -> output=['t', 'a']
Pop 'c' -> output=['t', 'a', 'c']
Join -> "tac"`,
      trap: 'Doing result += stack.pop() in a loop can copy the growing string many times in some languages; collecting in a list and calling "".join(output) is cleaner and guaranteed linear.'
    },
    {
      id: 'sq-03',
      title: 'Remove All Adjacent Duplicates',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a lowercase string, repeatedly remove any two side-by-side identical letters until no adjacent duplicates remain. Return the final string.',
      example: 'Input: "abbaca" -> Output: "ca" (removing "bb" makes "aaca", then removing "aa" leaves "ca").',
      why: 'After deleting a pair, the letter just before it meets the next letter — a stack keeps that "just before" letter right on top.',
      hints: [
        'Walk through the string once, comparing the current letter with the last kept letter.',
        'If they match, discard both (pop the stack). Otherwise keep the current letter (push it).'
      ],
      brute: {
        desc: 'Scan the string over and over looking for any pair of equal neighbors and slicing them out until a full pass finds none.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def remove_duplicates_brute(s):
    changed = True
    while changed:
        changed = False
        i = 0
        while i < len(s) - 1:
            if s[i] == s[i + 1]:
                s = s[:i] + s[i + 2:]
                changed = True
                break
            i += 1
    return s`
      },
      optimal: {
        desc: 'Keep a stack of surviving letters. When a new letter equals the stack top, pop the top instead of pushing, automatically exposing the letter behind it for chain reactions.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def remove_duplicates(s):
    # Stack holds letters that have survived so far
    stack = []

    for ch in s:
        # If this letter matches the previous kept letter, cancel both
        if stack and stack[-1] == ch:
            stack.pop()
        else:
            # Otherwise keep this letter on top
            stack.append(ch)

    # Combine surviving letters into the final string
    return "".join(stack)`
      },
      dryRun: `s = "abbaca"
ch='a' -> push -> ['a']
ch='b' -> push -> ['a', 'b']
ch='b' -> matches 'b' -> pop -> ['a']
ch='a' -> matches 'a' -> pop -> []
ch='c' -> push -> ['c']
ch='a' -> push -> ['c', 'a'] -> "ca"`,
      trap: 'Notice it removes PAIRS of two, not three at once. For "aaa", the first two "a"s cancel out and the third "a" remains, leaving "a".'
    },
    {
      id: 'sq-04',
      title: 'Backspace String Compare',
      diff: 'Easy',
      xp: 10,
      statement: 'Given two strings where "#" means pressing the Backspace key (deleting the previous character, if any), return True if both strings produce the exact same final text.',
      example: 'Input: s = "ab#c", t = "ad#c" -> Output: True (both become "ac").',
      why: 'Typing adds the newest letter and Backspace deletes the newest letter — the exact push and pop behavior of a stack.',
      hints: [
        'Write a tiny helper function that simulates typing a single string into an editor.',
        'If the string is empty when you see "#", do nothing instead of crashing.'
      ],
      brute: {
        desc: 'Repeatedly find the first "#" in each string and slice out it and the character before it until no "#" remains.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def type_out_brute(text):
    while "#" in text:
        idx = text.index("#")
        if idx == 0:
            text = text[1:]
        else:
            text = text[:idx - 1] + text[idx + 1:]
    return text

def backspace_compare_brute(s, t):
    return type_out_brute(s) == type_out_brute(t)`
      },
      optimal: {
        desc: 'Use a stack helper to process each string in a single left-to-right pass, popping on "#" when non-empty and pushing regular characters.',
        time: 'O(n + m)',
        space: 'O(n + m)',
        code: `def backspace_compare(s, t):
    # Helper simulates typing one string using a stack
    def build(text):
        stack = []
        for ch in text:
            if ch == "#":
                # Backspace only deletes if something was typed
                if stack:
                    stack.pop()
            else:
                # Normal character gets added to the end
                stack.append(ch)
        return stack

    # Compare the final typed characters of both strings
    return build(s) == build(t)`
      },
      dryRun: `s = "ab#c": 'a'->['a'], 'b'->['a','b'], '#'->['a'], 'c'->['a','c']
t = "ad#c": 'a'->['a'], 'd'->['a','d'], '#'->['a'], 'c'->['a','c']
['a', 'c'] == ['a', 'c'] -> True`,
      trap: 'Calling stack.pop() on "#" without checking "if stack:" crashes on inputs like "a##b" where there are extra backspaces on an empty line.'
    },
    {
      id: 'sq-05',
      title: 'Baseball Game Score Keeper',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'You keep score for a weird baseball game given a list of string operations: an integer adds that score, "+" adds the sum of the last two valid scores, "D" adds double the last score, and "C" cancels (removes) the last score. Return the total sum of remaining scores.',
      example: 'Input: ["5","2","C","D","+"] -> Output: 30 (scores become [5] -> [5,2] -> [5] -> [5,10] -> [5,10,15], sum = 30).',
      why: 'Every special operation ("C", "D", "+") looks at or cancels only the most recent one or two valid scores on top of a stack.',
      hints: [
        'Store each active round score as an integer inside a stack.',
        'For "D" use stack[-1] * 2; for "+" use stack[-1] + stack[-2]; for "C" call stack.pop().'
      ],
      brute: {
        desc: 'Track a list plus a manual active-length counter, overwriting cancelled entries and scanning from index 0 to sum only active slots.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def cal_points_brute(ops):
    scores = [0] * len(ops)
    size = 0
    for op in ops:
        if op == "C":
            size -= 1
        elif op == "D":
            scores[size] = scores[size - 1] * 2
            size += 1
        elif op == "+":
            scores[size] = scores[size - 1] + scores[size - 2]
            size += 1
        else:
            scores[size] = int(op)
            size += 1
    total = 0
    for i in range(size):
        total += scores[i]
    return total`
      },
      optimal: {
        desc: 'Use a Python list as a clean stack of valid scores. Each command reads or pops from the end in O(1) time, and sum(stack) gives the final score.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def cal_points(ops):
    # Stack holds only the currently valid round scores
    stack = []

    for op in ops:
        if op == "C":
            # Cancel the most recent valid score
            stack.pop()
        elif op == "D":
            # Record double the most recent score
            stack.append(stack[-1] * 2)
        elif op == "+":
            # Record the sum of the two most recent scores
            stack.append(stack[-1] + stack[-2])
        else:
            # Convert numeric string (including negatives) to int
            stack.append(int(op))

    # Add up all remaining valid scores
    return sum(stack)`
      },
      dryRun: `ops = ["5","2","C","D","+"]
"5" -> [5]
"2" -> [5, 2]
"C" -> [5]
"D" -> [5, 10]
"+" -> [5, 10, 15]
sum([5, 10, 15]) = 30`,
      trap: 'Negative score strings like "-2" fail str.isdigit()! Always use if/elif for "C", "D", "+" and put int(op) in the else branch.'
    },
    {
      id: 'sq-06',
      title: 'Implement a Queue Using Two Stacks',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Build a MyQueue class that behaves like a First-In, First-Out queue (push, pop, peek, empty) using ONLY two stacks (Python lists with append and pop from the end).',
      example: 'push(1), push(2), peek() -> 1, pop() -> 1, empty() -> False.',
      why: 'Pouring a stack into a second stack flips its order upside down, putting the oldest element right on top for O(1) removal.',
      hints: [
        'Keep one stack for incoming items (in_stack) and one for outgoing items (out_stack).',
        'Only pour from in_stack into out_stack when out_stack is completely empty.'
      ],
      brute: {
        desc: 'On every pop or peek, pour every item into a temp stack, grab the bottom item, and pour everything right back.',
        time: 'O(n) per pop/peek',
        space: 'O(n)',
        code: `class MyQueueBrute:
    def __init__(self):
        self.s = []

    def push(self, x):
        self.s.append(x)

    def pop(self):
        temp = []
        while len(self.s) > 1:
            temp.append(self.s.pop())
        front = self.s.pop()
        while temp:
            self.s.append(temp.pop())
        return front

    def peek(self):
        temp = []
        while len(self.s) > 1:
            temp.append(self.s.pop())
        front = self.s[-1]
        while temp:
            self.s.append(temp.pop())
        return front

    def empty(self):
        return len(self.s) == 0`
      },
      optimal: {
        desc: 'Lazy transfer: push always appends to in_stack. When pop or peek needs the front item, move items to out_stack only if out_stack is empty. Each element moves at most once.',
        time: 'O(1) amortized',
        space: 'O(n)',
        code: `class MyQueue:
    def __init__(self):
        # New items arrive here (newest on top)
        self.in_stack = []
        # Ready-to-serve items wait here (oldest on top)
        self.out_stack = []

    def _move_if_needed(self):
        # Only flip items when the outgoing stack runs dry
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())

    def push(self, x):
        # Always add new items to the inbox stack
        self.in_stack.append(x)

    def pop(self):
        # Ensure oldest item sits on top of out_stack
        self._move_if_needed()
        return self.out_stack.pop()

    def peek(self):
        # Look at the oldest item without removing it
        self._move_if_needed()
        return self.out_stack[-1]

    def empty(self):
        # Queue is empty only when both stacks are empty
        return not self.in_stack and not self.out_stack`
      },
      dryRun: `push(1): in=[1], out=[]
push(2): in=[1,2], out=[]
peek(): out empty -> pour -> in=[], out=[2,1] -> top is 1
push(3): in=[3], out=[2,1]
pop(): out not empty -> pop 1 -> out=[2]
pop(): pop 2 -> out=[]`,
      trap: 'Pouring in_stack into out_stack while out_stack still has items scrambles the queue order! Always guard the pour with "if not self.out_stack:".'
    },
    {
      id: 'sq-07',
      title: 'Number of Recent Calls',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Build a RecentCounter class with ping(t) that records a request at time t (always increasing) and returns how many requests arrived in the inclusive window [t - 3000, t].',
      example: 'ping(1)->1, ping(100)->2, ping(3001)->3, ping(3002)->3 (the request at t=1 falls outside [2, 3002]).',
      why: 'Because timestamps arrive in sorted order, the oldest requests expire first — a FIFO queue lets you drop expired ones from the front in O(1).',
      hints: [
        'Append every new timestamp t to the back of a deque.',
        'While the front timestamp is strictly less than t - 3000, pop it off the front.'
      ],
      brute: {
        desc: 'Store every timestamp ever received in a list and re-scan the entire history on every ping call.',
        time: 'O(n) per ping',
        space: 'O(n)',
        code: `class RecentCounterBrute:
    def __init__(self):
        self.times = []

    def ping(self, t):
        self.times.append(t)
        count = 0
        for x in self.times:
            if t - 3000 <= x <= t:
                count += 1
        return count`
      },
      optimal: {
        desc: 'Keep only requests inside the last 3000ms in a deque. Add the new time at the back and evict expired times from the front; the queue length is the answer.',
        time: 'O(1) amortized',
        space: 'O(W) window size',
        code: `from collections import deque

class RecentCounter:
    def __init__(self):
        # Queue holds timestamps from the last 3000 ms only
        self.q = deque()

    def ping(self, t):
        # Record the new request at the back
        self.q.append(t)

        # Drop requests older than the start of [t - 3000, t]
        while self.q and self.q[0] < t - 3000:
            self.q.popleft()

        # Remaining items are exactly the calls inside the window
        return len(self.q)`
      },
      dryRun: `ping(1): q=[1] -> 1
ping(100): q=[1,100] -> 2
ping(3001): 1 >= 1 (keep), q=[1,100,3001] -> 3
ping(3002): 1 < 2 (drop), q=[100,3001,3002] -> 3`,
      trap: 'The range [t - 3000, t] is inclusive! Use "< t - 3000" (not "<= t - 3000") so a call at t=1 is still counted when t=3001.'
    },
    {
      id: 'sq-08',
      title: 'Min Stack (Instant Minimum)',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Design a stack supporting push(val), pop(), top(), and get_min() — where EVERY single operation, including finding the smallest element currently in the stack, runs in O(1) constant time.',
      example: 'push(5), push(2), push(7), get_min() -> 2, pop(), pop(), get_min() -> 5.',
      why: 'If a second helper stack remembers the smallest value seen up to each height, popping automatically restores the previous minimum.',
      hints: [
        'Use two parallel stacks: one for actual values and one for the minimum at that depth.',
        'On every push(val), push min(val, min_stack[-1]) onto min_stack.'
      ],
      brute: {
        desc: 'Use a normal stack and call Python min(stack) inside get_min(), scanning every item each time.',
        time: 'O(n) for get_min',
        space: 'O(n)',
        code: `class MinStackBrute:
    def __init__(self):
        self.stack = []

    def push(self, val):
        self.stack.append(val)

    def pop(self):
        self.stack.pop()

    def top(self):
        return self.stack[-1]

    def get_min(self):
        return min(self.stack)`
      },
      optimal: {
        desc: 'Keep a twin min_stack of the exact same length where each slot stores the running minimum so far. Push and pop both stacks in lockstep.',
        time: 'O(1) all ops',
        space: 'O(n)',
        code: `class MinStack:
    def __init__(self):
        # Main stack stores every pushed number
        self.stack = []
        # Twin stack stores the smallest number at or below each level
        self.min_stack = []

    def push(self, val):
        self.stack.append(val)
        # New minimum is either val or the previous running minimum
        if self.min_stack:
            curr_min = min(val, self.min_stack[-1])
        else:
            curr_min = val
        self.min_stack.append(curr_min)

    def pop(self):
        # Remove from both stacks together so they stay in sync
        self.stack.pop()
        self.min_stack.pop()

    def top(self):
        return self.stack[-1]

    def get_min(self):
        # Top of min_stack is always the current minimum
        return self.min_stack[-1]`
      },
      dryRun: `push(5): stack=[5], min_stack=[5]
push(2): stack=[5,2], min_stack=[5,2]
push(7): stack=[5,2,7], min_stack=[5,2,2]
get_min() -> 2
pop() -> stack=[5,2], min_stack=[5,2]
pop() -> stack=[5], min_stack=[5] -> get_min() -> 5`,
      trap: 'If you try to save space by only pushing to min_stack when val < min_stack[-1] (strict less-than), duplicate minimums like push(2), push(2), pop() will break! Using <= or keeping both stacks equal height avoids that bug completely.'
    },
    {
      id: 'sq-09',
      title: 'Evaluate Reverse Polish Notation',
      diff: 'Medium',
      xp: 25,
      statement: 'Evaluate a math expression given in postfix (Reverse Polish) notation like ["2","1","+","3","*"], where each operator applies to the two most recent numbers before it. Division truncates toward zero.',
      example: 'Input: ["2","1","+","3","*"] -> Output: 9 (because (2 + 1) * 3 = 9).',
      why: 'Operands wait until an operator arrives and immediately consumes the top two most recent values — textbook stack evaluation.',
      hints: [
        'Push numbers onto the stack as integers. When you see +, -, *, or /, pop two numbers.',
        'Watch the order: the FIRST popped number is the RIGHT operand (b), and the SECOND popped is the LEFT operand (a).'
      ],
      brute: {
        desc: 'Repeatedly scan the token list to find the first operator, compute it with the two items before it, and rebuild the list.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def eval_rpn_brute(tokens):
    tokens = list(tokens)
    while len(tokens) > 1:
        for i, tok in enumerate(tokens):
            if tok in "+-*/":
                a = int(tokens[i - 2])
                b = int(tokens[i - 1])
                if tok == "+":
                    res = a + b
                elif tok == "-":
                    res = a - b
                elif tok == "*":
                    res = a * b
                else:
                    res = int(a / b)
                tokens = tokens[:i - 2] + [str(res)] + tokens[i + 1:]
                break
    return int(tokens[0])`
      },
      optimal: {
        desc: 'Walk through tokens once. Push numbers onto a stack; on an operator, pop right (b) then left (a), compute the result, and push it back.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def eval_rpn(tokens):
    # Stack holds numbers waiting for an operator
    stack = []

    for tok in tokens:
        if tok in {"+", "-", "*", "/"}:
            # First pop is the right side; second pop is the left side
            b = stack.pop()
            a = stack.pop()

            if tok == "+":
                stack.append(a + b)
            elif tok == "-":
                stack.append(a - b)
            elif tok == "*":
                stack.append(a * b)
            else:
                # int(a / b) truncates toward zero (even for negatives)
                stack.append(int(a / b))
        else:
            # Push parsed integer onto the stack
            stack.append(int(tok))

    # One final answer remains on top
    return stack[0]`
      },
      dryRun: `tokens = ["4","13","5","/","+"]
"4" -> [4]
"13" -> [4, 13]
"5" -> [4, 13, 5]
"/" -> b=5, a=13 -> int(13/5)=2 -> [4, 2]
"+" -> b=2, a=4 -> 6 -> [6] -> 6`,
      trap: 'Python floor division (-3 // 2 == -2) rounds toward negative infinity, NOT zero! Use int(a / b) so -3 / 2 becomes -1. Also never swap a and b for subtraction or division.'
    },
    {
      id: 'sq-10',
      title: 'Daily Temperatures',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of daily temperatures, return a list where answer[i] is how many days you must wait after day i to get a strictly warmer temperature. If no warmer day ever comes, put 0.',
      example: 'Input: [73, 74, 75, 71, 69, 72, 76, 73] -> Output: [1, 1, 4, 2, 1, 1, 0, 0].',
      why: 'Days still waiting for a warmer day form a decreasing ("monotonic") stack of indices; as soon as a warmer day arrives, it resolves all cooler days waiting on top.',
      hints: [
        'Store day INDICES (not temperatures) on the stack so you can subtract indices to get the number of days waited.',
        'While today is warmer than temperatures[stack[-1]], pop that older day and record i - older_day.'
      ],
      brute: {
        desc: 'For each day, scan forward day by day until you hit a warmer temperature or reach the end.',
        time: 'O(n^2)',
        space: 'O(1) extra',
        code: `def daily_temperatures_brute(temps):
    n = len(temps)
    ans = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            if temps[j] > temps[i]:
                ans[i] = j - i
                break
    return ans`
      },
      optimal: {
        desc: 'Maintain a monotonic decreasing stack of unresolved day indices. Each warmer temperature pops and answers every cooler day waiting on top.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def daily_temperatures(temps):
    n = len(temps)
    # Default answer is 0 for days with no warmer day ahead
    ans = [0] * n
    # Stack holds indices of days still waiting for a warmer day
    stack = []

    for i in range(n):
        # Today is warmer than the day waiting on top of the stack
        while stack and temps[i] > temps[stack[-1]]:
            prev_day = stack.pop()
            # Distance between indices is the number of days waited
            ans[prev_day] = i - prev_day
        # Push today so it can wait for its own warmer day
        stack.append(i)

    return ans`
      },
      dryRun: `temps = [73, 74, 75, 71, 69, 72]
i=0 (73): push 0 -> stack=[0]
i=1 (74): >73 -> pop 0, ans[0]=1; push 1 -> [1]
i=2 (75): >74 -> pop 1, ans[1]=1; push 2 -> [2]
i=3 (71): push 3 -> [2, 3]
i=4 (69): push 4 -> [2, 3, 4]
i=5 (72): >69 pop 4 (ans[4]=1); >71 pop 3 (ans[3]=2); push 5 -> [2, 5]`,
      trap: 'Storing temperature values instead of indices leaves you unable to calculate "how many days later". Also use strict ">" (not ">=") because equal temperatures are NOT warmer.'
    },
    {
      id: 'sq-11',
      title: 'Next Greater Element (Circular Array)',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a circular array of numbers (after the last element it wraps back around to the first), find the first strictly greater number after each element, or -1 if none exists.',
      example: 'Input: [1, 2, 1] -> Output: [2, -1, 2] (for the last 1, wrapping around finds 2).',
      why: 'Walking through the array twice using modulo (i % n) simulates the wrap-around while a monotonic decreasing stack resolves waiting indices in one clean pass.',
      hints: [
        'Loop i from 0 to 2 * n - 1 and read nums[i % n] to pretend the array is duplicated.',
        'Only push indices during the first pass (when i < n) so you do not solve the same index twice.'
      ],
      brute: {
        desc: 'For each position, scan up to n - 1 steps forward using modulo wrap-around to find the first bigger value.',
        time: 'O(n^2)',
        space: 'O(1) extra',
        code: `def next_greater_circular_brute(nums):
    n = len(nums)
    ans = [-1] * n
    for i in range(n):
        for step in range(1, n):
            j = (i + step) % n
            if nums[j] > nums[i]:
                ans[i] = nums[j]
                break
    return ans`
      },
      optimal: {
        desc: 'Loop twice around the circle using i % n. Use a monotonic decreasing stack of indices waiting for their next greater value, pushing each index only on the first lap.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def next_greater_circular(nums):
    n = len(nums)
    # Default is -1 if no strictly greater element exists
    ans = [-1] * n
    # Stack stores indices still waiting for a bigger value
    stack = []

    # Walk two laps so tail elements can see wrapped front elements
    for i in range(2 * n):
        curr = nums[i % n]
        # Resolve every waiting index whose value is smaller than curr
        while stack and curr > nums[stack[-1]]:
            prev_idx = stack.pop()
            ans[prev_idx] = curr
        # Only push indices during the first lap
        if i < n:
            stack.append(i)

    return ans`
      },
      dryRun: `nums = [1, 2, 1], n = 3
i=0 (curr=1): push 0 -> stack=[0]
i=1 (curr=2): pop 0 (ans[0]=2); push 1 -> [1]
i=2 (curr=1): push 2 -> [1, 2]
i=3 (curr=1): nothing popped (no push)
i=4 (curr=2): pop 2 (ans[2]=2); [1] stays (2 is not > 2)
Result: [2, -1, 2]`,
      trap: 'Forgetting "if i < n:" pushes indices twice and does extra work. Also remember the comparison is strict ">", so the maximum element never pops itself on the second lap.'
    },
    {
      id: 'sq-12',
      title: 'Sliding Window Maximum',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an array of integers and a window size k, slide a window of size k from left to right and return the maximum value inside the window at each position.',
      example: 'Input: nums = [1,3,-1,-3,5,3,6,7], k = 3 -> Output: [3,3,5,5,6,7].',
      why: 'A monotonic deque drops useless smaller numbers from the back AND expired out-of-window indices from the front, keeping the current max at q[0] at all times.',
      hints: [
        'Store indices in a deque kept in decreasing order of their values.',
        'At each step: (1) pop expired index from front if q[0] <= i - k, (2) pop smaller values from back, (3) append i, (4) record nums[q[0]] once i >= k - 1.'
      ],
      brute: {
        desc: 'For every possible window start, take max() over that slice of length k.',
        time: 'O(n * k)',
        space: 'O(1) extra',
        code: `def max_sliding_window_brute(nums, k):
    ans = []
    for i in range(len(nums) - k + 1):
        ans.append(max(nums[i:i + k]))
    return ans`
      },
      optimal: {
        desc: 'Keep a deque of candidate indices ordered from largest value (front) to smallest (back). Any older element smaller than the newest element can never be the max again, so drop it immediately.',
        time: 'O(n)',
        space: 'O(k)',
        code: `from collections import deque

def max_sliding_window(nums, k):
    # Deque stores indices with values sorted largest -> smallest
    q = deque()
    ans = []

    for i, val in enumerate(nums):
        # 1. Remove front index if it slid outside the left edge
        if q and q[0] <= i - k:
            q.popleft()

        # 2. Drop smaller values from back (they can never win again)
        while q and nums[q[-1]] <= val:
            q.pop()

        # 3. Add current index as a candidate
        q.append(i)

        # 4. Once the first full window finishes, front is the max
        if i >= k - 1:
            ans.append(nums[q[0]])

    return ans`
      },
      dryRun: `nums = [1,3,-1,-3,5], k = 3
i=0 (1): q=[0]
i=1 (3): pop 0 (1<=3), q=[1]
i=2 (-1): q=[1,2] -> max=nums[1]=3
i=3 (-3): q=[1,2,3] -> max=nums[1]=3
i=4 (5): pop all (<=5), q=[4] -> max=nums[4]=5`,
      trap: 'Checking "q[0] < i - k" instead of "<= i - k" leaves an expired element inside the window by one position! The current window covers [i - k + 1, i].'
    }
  ]
};
