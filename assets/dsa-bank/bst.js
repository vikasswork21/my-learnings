window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['bst'] = {
  slug: 'bst',
  icon: '🌲',
  name: 'Binary Search Trees (BST)',
  plain: 'A Binary Search Tree is a special binary tree where every node acts like a signpost: everything smaller goes to the left, and everything bigger goes to the right. Because of this one rule, finding a value lets you throw away half the remaining tree at every step.',
  analogy: 'Imagine looking up a word in a paper dictionary, or playing the "higher or lower" guessing game. If you guess 50 and hear "lower", you never look at numbers above 50 again — every comparison instantly narrows your search space.',
  triggers: 'Binary Search Tree, BST, sorted order in a tree, kth smallest/largest, range sum [low, high], lowest common ancestor in BST, validate BST, predecessor/successor, balanced tree from sorted array.',
  toolbox: `Node shape:
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

Core BST rule (holds for ENTIRE subtrees, not just direct kids!):
  All nodes in node.left  < node.val
  All nodes in node.right > node.val

Three go-to moves:
1. Search / Go left or right: compare target with node.val -> O(h)
2. Inorder traversal (left -> node -> right): visits values in SORTED order
3. Range bounds (low, high): pass allowed min/max down when validating`,
  trap: 'Checking only node.left.val < node.val < node.right.val! A grandchild deep on the left could still be bigger than the root and quietly break the BST rule. Always pass (low, high) allowed bounds down the tree when validating.',
  template: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def bst_search(root, target):
    # Walk down from the root until we hit None or find target
    curr = root
    while curr is not None:
        if target == curr.val:
            return curr          # Found the exact node
        elif target < curr.val:
            curr = curr.left     # Target can only live on the left
        else:
            curr = curr.right    # Target can only live on the right
    return None                  # Reached a dead end — not in tree


def inorder_sorted(root):
    # Left -> Node -> Right always visits a BST in sorted order
    result = []

    def dfs(node):
        if node is None:
            return
        dfs(node.left)
        result.append(node.val)
        dfs(node.right)

    dfs(root)
    return result`,
  questions: [
    {
      id: 'bst-01',
      title: 'Search for a Value in a BST',
      diff: 'Easy',
      xp: 10,
      statement: 'Given the root of a Binary Search Tree and a target number, return the node whose value equals the target. If the target is not in the tree, return None.',
      example: 'Input: BST [4, 2, 7, 1, 3], target = 2 -> Output: node(2) (since 2 < 4 we go left and immediately find 2).',
      why: 'The BST ordering rule lets you decide left or right at every node instead of checking the whole tree.',
      hints: [
        'Start at the root. Compare target with the current node value — which side could the target possibly be on?',
        'If target < node.val, move to node.left. If target > node.val, move to node.right. Stop if you hit None or match target.'
      ],
      brute: {
        desc: 'Ignore the BST rule and search every single node in the tree using regular DFS.',
        time: 'O(n)',
        space: 'O(h)',
        code: `def search_bst_brute(root, target):
    if root is None:
        return None
    if root.val == target:
        return root
    left_hit = search_bst_brute(root.left, target)
    if left_hit is not None:
        return left_hit
    return search_bst_brute(root.right, target)`
      },
      optimal: {
        desc: 'Use the BST rule in a simple loop to step only left or right, cutting away the other subtree each time.',
        time: 'O(h)',
        space: 'O(1)',
        code: `def search_bst(root, target):
    # Start our pointer at the top of the tree
    curr = root
    # Keep stepping down until we fall off the tree
    while curr is not None:
        if target == curr.val:
            # Exact match found, return this node
            return curr
        elif target < curr.val:
            # Smaller values always live in the left subtree
            curr = curr.left
        else:
            # Larger values always live in the right subtree
            curr = curr.right
    # If the loop finishes, the target is not in the BST
    return None`
      },
      dryRun: `Tree: 4 -> left 2 (1, 3), right 7 | target = 3
Step 1: curr = 4, 3 < 4 -> go left to 2
Step 2: curr = 2, 3 > 2 -> go right to 3
Step 3: curr = 3, 3 == 3 -> return node(3)`,
      trap: 'Forgetting to handle curr is None (an empty tree or missing target), which causes an AttributeError when reading curr.val.'
    },
    {
      id: 'bst-02',
      title: 'Find Minimum and Maximum in a BST',
      diff: 'Easy',
      xp: 10,
      statement: 'Given the root of a non-empty Binary Search Tree, return a tuple (minimum, maximum) containing the smallest and largest values in the tree.',
      example: 'Input: BST [8, 3, 10, 1, 6, None, 14] -> Output: (1, 14) (1 is all the way left, 14 is all the way right).',
      why: 'Smaller values always go left and larger values always go right, so the extremes sit at the leftmost and rightmost nodes.',
      hints: [
        'Where does the very smallest number have to be if every smaller number goes to the left?',
        'Keep walking left until node.left is None for the minimum, and do the mirror walk to the right for the maximum.'
      ],
      brute: {
        desc: 'Visit every node in the tree and track the smallest and largest values seen.',
        time: 'O(n)',
        space: 'O(h)',
        code: `def min_max_brute(root):
    vals = []

    def dfs(node):
        if node is None:
            return
        vals.append(node.val)
        dfs(node.left)
        dfs(node.right)

    dfs(root)
    return (min(vals), max(vals))`
      },
      optimal: {
        desc: 'Walk strictly left from the root to find the minimum, and strictly right from the root to find the maximum.',
        time: 'O(h)',
        space: 'O(1)',
        code: `def find_min_max(root):
    # Handle an empty tree safely
    if root is None:
        return (None, None)

    # Walk as far left as possible to reach the smallest value
    left_ptr = root
    while left_ptr.left is not None:
        left_ptr = left_ptr.left

    # Walk as far right as possible to reach the largest value
    right_ptr = root
    while right_ptr.right is not None:
        right_ptr = right_ptr.right

    # Return both extreme values as a tuple
    return (left_ptr.val, right_ptr.val)`
      },
      dryRun: `Tree: 8 -> left 3 -> left 1; right 10 -> right 14
left_ptr: 8 -> 3 -> 1 (1.left is None, stop -> min = 1)
right_ptr: 8 -> 10 -> 14 (14.right is None, stop -> max = 14)
Return: (1, 14)`,
      trap: 'Assuming the minimum and maximum must be "deepest" nodes. If the root has no left child, the root itself IS the minimum!'
    },
    {
      id: 'bst-03',
      title: 'Print BST Values in Sorted Order',
      diff: 'Easy',
      xp: 10,
      statement: 'Given the root of a Binary Search Tree, return a list containing all its node values sorted from smallest to largest.',
      example: 'Input: BST [5, 2, 8, 1, 3, 7, 9] -> Output: [1, 2, 3, 5, 7, 8, 9] (inorder visits left, node, then right).',
      why: 'Inorder traversal naturally visits smaller left nodes, then the current node, then larger right nodes — producing sorted output with no sorting step.',
      hints: [
        'Which traversal order handles everything smaller than a node before printing the node itself?',
        'Use inorder traversal: recurse on node.left, append node.val, then recurse on node.right.'
      ],
      brute: {
        desc: 'Collect all node values in any order and call Python sorted() at the end.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def sorted_bst_brute(root):
    vals = []

    def dfs(node):
        if node is None:
            return
        vals.append(node.val)
        dfs(node.left)
        dfs(node.right)

    dfs(root)
    return sorted(vals)`
      },
      optimal: {
        desc: 'Perform a single inorder traversal (left, node, right), which reads a BST directly in ascending order.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def bst_to_sorted_list(root):
    # Store the sorted values as we visit each node
    result = []

    def inorder(node):
        # Base case: nothing to do for an empty spot
        if node is None:
            return
        # Step 1: visit all smaller values on the left
        inorder(node.left)
        # Step 2: record the current node's value
        result.append(node.val)
        # Step 3: visit all larger values on the right
        inorder(node.right)

    # Start the traversal from the root
    inorder(root)
    return result`
      },
      dryRun: `Tree: 5 -> left 2 (1, 3), right 8 (7, 9)
Go left to 2 -> go left to 1 -> append 1
Back at 2 -> append 2 -> go right to 3 -> append 3
Back at 5 -> append 5 -> go right to 8
Visit 7 -> append 7 -> append 8 -> visit 9 -> append 9
Result: [1, 2, 3, 5, 7, 8, 9]`,
      trap: 'Putting result.append(node.val) BEFORE inorder(node.left). That gives preorder (root-first) instead of sorted inorder!'
    },
    {
      id: 'bst-04',
      title: 'Range Sum of a BST',
      diff: 'Easy',
      xp: 10,
      statement: 'Given the root of a Binary Search Tree and two numbers low and high, return the sum of all node values that fall between low and high (inclusive).',
      example: 'Input: BST [10, 5, 15, 3, 7, None, 18], low = 7, high = 15 -> Output: 32 (7 + 10 + 15 = 32).',
      why: 'The BST rule lets you skip entire left or right subtrees when a node is already outside the [low, high] range.',
      hints: [
        'If node.val is already smaller than low, can anything in node.left be inside [low, high]?',
        'Only recurse left when node.val > low, and only recurse right when node.val < high. Add node.val if low <= node.val <= high.'
      ],
      brute: {
        desc: 'Walk through every single node in the tree and add it to the total if it sits between low and high.',
        time: 'O(n)',
        space: 'O(h)',
        code: `def range_sum_brute(root, low, high):
    if root is None:
        return 0
    add = root.val if low <= root.val <= high else 0
    return add + range_sum_brute(root.left, low, high) + range_sum_brute(root.right, low, high)`
      },
      optimal: {
        desc: 'Prune whole branches using the BST ordering rule: skip left if node.val <= low and skip right if node.val >= high.',
        time: 'O(n) worst, O(h + k) typical',
        space: 'O(h)',
        code: `def range_sum_bst(root, low, high):
    # Base case: empty node contributes 0 to the sum
    if root is None:
        return 0

    # If the node is too small, ignore the entire left subtree
    if root.val < low:
        return range_sum_bst(root.right, low, high)

    # If the node is too big, ignore the entire right subtree
    if root.val > high:
        return range_sum_bst(root.left, low, high)

    # Otherwise root.val is inside [low, high], so include it and check both sides
    left_sum = range_sum_bst(root.left, low, high)
    right_sum = range_sum_bst(root.right, low, high)
    return root.val + left_sum + right_sum`
      },
      dryRun: `Tree: 10 (5 (3, 7), 15 (None, 18)) | low = 7, high = 15
Node 10: in [7,15] -> 10 + left(5) + right(15)
Node 5: 5 < 7 -> skip left(3), check right(7) -> 7
Node 15: in [7,15] -> 15 + right(18); Node 18: 18 > 15 -> skip right
Total: 10 + 7 + 15 = 32`,
      trap: 'Forgetting that the range is inclusive. When root.val == low or root.val == high, you must include root.val in the sum (and stop going further outside).'
    },
    {
      id: 'bst-05',
      title: 'Insert a New Value into a BST',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given the root of a Binary Search Tree and a new value val (not already in the tree), insert val in its proper spot so the tree remains a valid BST, and return the root.',
      example: 'Input: BST [4, 2, 7, 1, 3], val = 5 -> Output: BST with 5 attached as the left child of 7.',
      why: 'Searching for the missing value naturally leads you to the exact empty child pointer where the new node belongs.',
      hints: [
        'Where does a normal BST search for val end up when val is not in the tree?',
        'Walk down until you hit a None child slot on the side val should go, and attach TreeNode(val) there.'
      ],
      brute: {
        desc: 'Dump all values to a sorted list, insert val, and rebuild the entire tree from scratch.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def insert_bst_brute(root, val):
    vals = []

    def inorder(node):
        if node is None:
            return
        inorder(node.left)
        vals.append(node.val)
        inorder(node.right)

    inorder(root)
    vals.append(val)
    vals.sort()

    def build(lo, hi):
        if lo > hi:
            return None
        mid = (lo + hi) // 2
        node = TreeNode(vals[mid])
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(vals) - 1)`
      },
      optimal: {
        desc: 'Follow the BST search path down to the exact empty left or right pointer and plug the new node right in.',
        time: 'O(h)',
        space: 'O(1)',
        code: `def insert_into_bst(root, val):
    # If the tree is empty, the new node becomes the root
    if root is None:
        return TreeNode(val)

    # Walk down the tree without losing our reference to root
    curr = root
    while True:
        if val < curr.val:
            # If the left slot is open, attach the new node and finish
            if curr.left is None:
                curr.left = TreeNode(val)
                return root
            curr = curr.left
        else:
            # If the right slot is open, attach the new node and finish
            if curr.right is None:
                curr.right = TreeNode(val)
                return root
            curr = curr.right`
      },
      dryRun: `Tree: 4 -> left 2 (1, 3), right 7 | insert val = 5
curr = 4: 5 > 4 -> right exists (7), move to 7
curr = 7: 5 < 7 -> left is None! Attach TreeNode(5) as 7.left
Return original root (4)`,
      trap: 'Forgetting the empty-tree case (root is None) or accidentally returning the newly created child node instead of the original root.'
    },
    {
      id: 'bst-06',
      title: 'Convert Sorted List into a Balanced BST',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of integers sorted in strictly ascending order, build a height-balanced Binary Search Tree (left and right subtrees of every node differ in height by at most 1).',
      example: 'Input: nums = [-10, -3, 0, 5, 9] -> Output: root 0, left child -3 (with left -10), right child 9 (with left 5).',
      why: 'Picking the middle element as the root puts half the numbers on the left (smaller) and half on the right (larger), guaranteeing balance.',
      hints: [
        'If you inserted sorted numbers one by one from left to right, the tree would become a skinny stick. What number makes the best root?',
        'Always pick the middle index mid = (left + right) // 2 as the root, then recursively build the left child from [left..mid-1] and right child from [mid+1..right].'
      ],
      brute: {
        desc: 'Insert elements starting from the middle using Python list slices (which copies sublists on every call).',
        time: 'O(n log n)',
        space: 'O(n log n)',
        code: `def sorted_array_to_bst_brute(nums):
    if not nums:
        return None
    mid = len(nums) // 2
    root = TreeNode(nums[mid])
    root.left = sorted_array_to_bst_brute(nums[:mid])
    root.right = sorted_array_to_bst_brute(nums[mid + 1:])
    return root`
      },
      optimal: {
        desc: 'Use left and right index pointers instead of slicing so we never copy the array while recursively picking each midpoint.',
        time: 'O(n)',
        space: 'O(log n)',
        code: `def sorted_array_to_bst(nums):
    # Helper builds a balanced BST from indices left..right inclusive
    def build(left, right):
        # Base case: empty index range means no node
        if left > right:
            return None
        # Pick the middle element so both halves stay equal in size
        mid = (left + right) // 2
        node = TreeNode(nums[mid])
        # Everything before mid is smaller -> build left subtree
        node.left = build(left, mid - 1)
        # Everything after mid is larger -> build right subtree
        node.right = build(mid + 1, right)
        return node

    # Build using the full range of the input list
    return build(0, len(nums) - 1)`
      },
      dryRun: `nums = [-10, -3, 0, 5, 9]
build(0, 4): mid = 2 -> node(0)
  left build(0, 1): mid = 0 -> node(-10), right build(1, 1) -> node(-3)
  right build(3, 4): mid = 3 -> node(5), right build(4, 4) -> node(9)
Balanced height = 3!`,
      trap: 'Passing mid instead of mid - 1 or mid + 1 to the recursive calls, which puts the root value in the tree twice and causes infinite recursion.'
    },
    {
      id: 'bst-07',
      title: 'Two Sum in a BST',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given the root of a Binary Search Tree and a target integer k, return True if there exist two different nodes in the BST whose values add up to k, and False otherwise.',
      example: 'Input: BST [5, 3, 6, 2, 4, None, 7], k = 9 -> Output: True (2 + 7 = 9, or 3 + 6 = 9).',
      why: 'Inorder traversal turns the BST into a sorted list, letting you apply the classic two-pointer squeeze from both ends.',
      hints: [
        'A BST can easily give you all its numbers in sorted order. Once you have a sorted list, how do you find two numbers summing to k?',
        'Use inorder traversal to fill a sorted list nums, then place pointers left = 0 and right = len(nums) - 1 and move them inward based on the sum.'
      ],
      brute: {
        desc: 'Collect all node values and check every pair (i, j) with two nested loops.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def find_target_brute(root, k):
    vals = []

    def dfs(node):
        if node is None:
            return
        vals.append(node.val)
        dfs(node.left)
        dfs(node.right)

    dfs(root)
    for i in range(len(vals)):
        for j in range(i + 1, len(vals)):
            if vals[i] + vals[j] == k:
                return True
    return False`
      },
      optimal: {
        desc: 'Extract values in sorted order via inorder traversal, then find a matching pair in one pass using two pointers.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def find_target(root, k):
    # Step 1: Collect BST values in ascending sorted order
    nums = []

    def inorder(node):
        if node is None:
            return
        inorder(node.left)
        nums.append(node.val)
        inorder(node.right)

    inorder(root)

    # Step 2: Walk two pointers inward from both ends
    left = 0
    right = len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == k:
            # Found two different nodes summing to k
            return True
        elif total < k:
            # Sum is too small, move left pointer to a bigger value
            left += 1
        else:
            # Sum is too big, move right pointer to a smaller value
            right -= 1
    return False`
      },
      dryRun: `nums (inorder) = [2, 3, 4, 5, 6, 7] | k = 9
left=0 (2), right=5 (7): total = 9 == k -> return True!
(If k were 11: 2+7=9 < 11 -> left=1 (3); 3+7=10 < 11 -> left=2 (4); 4+7=11 -> True)`,
      trap: 'Using while left <= right instead of while left < right. That would falsely allow a single node to be added to itself (e.g., 4 + 4 = 8 when only one 4 exists).'
    },
    {
      id: 'bst-08',
      title: 'Minimum Absolute Difference in a BST',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given the root of a Binary Search Tree with at least two nodes, return the smallest absolute difference between any two different nodes in the tree.',
      example: 'Input: BST [4, 2, 6, 1, 3] -> Output: 1 (sorted values are [1, 2, 3, 4, 6], closest neighbors differ by 1).',
      why: 'In sorted order, the closest pair of numbers must sit right next to each other, so inorder traversal lets you compare only adjacent values.',
      hints: [
        'If numbers are sorted [1, 2, 3, 4, 6], do you need to compare 1 with 6, or only neighbors like 1 with 2?',
        'Keep track of the previous value visited during inorder traversal and update best = min(best, node.val - prev).'
      ],
      brute: {
        desc: 'Collect all node values into a list and compare every possible pair to find the smallest difference.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def min_diff_brute(root):
    vals = []

    def dfs(node):
        if node is None:
            return
        vals.append(node.val)
        dfs(node.left)
        dfs(node.right)

    dfs(root)
    best = float('inf')
    for i in range(len(vals)):
        for j in range(i + 1, len(vals)):
            diff = abs(vals[i] - vals[j])
            if diff < best:
                best = diff
    return best`
      },
      optimal: {
        desc: 'Walk the BST in inorder, remembering only the previously visited value and tracking the smallest gap between consecutive values.',
        time: 'O(n)',
        space: 'O(h)',
        code: `def get_minimum_difference(root):
    # Track previous visited value and best gap found so far
    prev_val = None
    best_diff = float('inf')

    def inorder(node):
        nonlocal prev_val, best_diff
        if node is None:
            return
        # Visit smaller nodes first
        inorder(node.left)
        # Compare current node with the value right before it in sorted order
        if prev_val is not None:
            gap = node.val - prev_val
            if gap < best_diff:
                best_diff = gap
        # Remember current node as the previous value for the next step
        prev_val = node.val
        # Visit larger nodes next
        inorder(node.right)

    inorder(root)
    return best_diff`
      },
      dryRun: `Tree: 4 -> left 2 (1, 3), right 6 (inorder: 1, 2, 3, 4, 6)
Visit 1: prev_val = 1
Visit 2: gap = 2-1 = 1 -> best_diff = 1, prev_val = 2
Visit 3: gap = 3-2 = 1 -> best_diff = 1, prev_val = 3
Visit 4: gap = 4-3 = 1 -> best_diff = 1, prev_val = 4
Visit 6: gap = 6-4 = 2 -> best_diff stays 1 -> return 1`,
      trap: 'Comparing only parent-child pairs! In [236, 104, 701, None, 227, None, 911], the closest pair is 236 and 227 — a grandparent and grandchild, not parent and child.'
    },
    {
      id: 'bst-09',
      title: 'Validate Whether a Tree is a Real BST',
      diff: 'Medium',
      xp: 25,
      statement: 'Given the root of a binary tree, return True if it is a valid Binary Search Tree (every node in the left subtree is strictly smaller than the node, and every node in the right subtree is strictly larger).',
      example: 'Input: [5, 1, 4, None, None, 3, 6] -> Output: False (node 3 sits in the right subtree of 5, which is illegal because 3 < 5!).',
      why: 'Each node must obey an allowed range (low, high) inherited from ALL of its ancestors, not just its immediate parent.',
      hints: [
        'If a node is in the right subtree of 5, and then goes left under 8, what range must its value stay inside?',
        'Pass (low, high) bounds down recursively: going left updates high = node.val; going right updates low = node.val.'
      ],
      brute: {
        desc: 'For every node, scan its entire left subtree to verify all values are smaller and its entire right subtree to verify all values are larger.',
        time: 'O(n^2)',
        space: 'O(h)',
        code: `def is_valid_bst_brute(root):
    def all_less(node, limit):
        if node is None:
            return True
        return node.val < limit and all_less(node.left, limit) and all_less(node.right, limit)

    def all_greater(node, limit):
        if node is None:
            return True
        return node.val > limit and all_greater(node.left, limit) and all_greater(node.right, limit)

    if root is None:
        return True
    if not all_less(root.left, root.val) or not all_greater(root.right, root.val):
        return False
    return is_valid_bst_brute(root.left) and is_valid_bst_brute(root.right)`
      },
      optimal: {
        desc: 'Pass strict (low, high) boundaries down the recursion so every node is checked against all its ancestors in one pass.',
        time: 'O(n)',
        space: 'O(h)',
        code: `def is_valid_bst(root):
    # Each node must stay strictly inside (low, high)
    def check(node, low, high):
        # An empty tree is always a valid BST
        if node is None:
            return True
        # Fail immediately if this node breaks any ancestor's rule
        if not (low < node.val < high):
            return False
        # Left child must be strictly smaller than node.val (new upper bound)
        left_ok = check(node.left, low, node.val)
        # Right child must be strictly larger than node.val (new lower bound)
        right_ok = check(node.right, node.val, high)
        return left_ok and right_ok

    # Root starts with no limits (-infinity to +infinity)
    return check(root, float('-inf'), float('inf'))`
      },
      dryRun: `Tree: 5 -> left 1, right 4 (3, 6)
check(5, -inf, +inf): ok -> left check(1, -inf, 5): ok
right check(4, 5, +inf): 5 < 4 < +inf is FALSE!
Return False immediately`,
      trap: 'Only checking node.left.val < node.val < node.right.val. Also watch out for duplicates: strict inequality (<, not <=) is required for standard strict BSTs.'
    },
    {
      id: 'bst-10',
      title: 'Find Kth Smallest Value in a BST',
      diff: 'Medium',
      xp: 25,
      statement: 'Given the root of a Binary Search Tree and a positive integer k (1-indexed), return the kth smallest value stored in the tree.',
      example: 'Input: BST [5, 3, 6, 2, 4, None, None, 1], k = 3 -> Output: 3 (sorted order is 1, 2, 3, 4, 5, 6; the 3rd one is 3).',
      why: 'Inorder traversal yields nodes in exact ascending order, so we can simply count visits and stop as soon as we hit k.',
      hints: [
        'If you visit the BST in sorted order one node at a time, do you even need to finish the rest of the tree after hitting the kth node?',
        'Use an iterative stack for inorder traversal, decrement k on every pop, and return node.val the instant k hits 0.'
      ],
      brute: {
        desc: 'Run a full inorder traversal to store every value in a list, then return result[k - 1].',
        time: 'O(n)',
        space: 'O(n)',
        code: `def kth_smallest_brute(root, k):
    vals = []

    def inorder(node):
        if node is None:
            return
        inorder(node.left)
        vals.append(node.val)
        inorder(node.right)

    inorder(root)
    return vals[k - 1]`
      },
      optimal: {
        desc: 'Use an explicit stack to run inorder traversal step by step and stop the exact moment we pop the kth smallest node.',
        time: 'O(h + k)',
        space: 'O(h)',
        code: `def kth_smallest(root, k):
    # Stack lets us pause inorder traversal the moment we find the answer
    stack = []
    curr = root
    remaining = k

    while curr is not None or stack:
        # Push everything along the left edge first (smallest values)
        while curr is not None:
            stack.append(curr)
            curr = curr.left

        # Pop the next smallest node in sorted order
        curr = stack.pop()
        remaining -= 1
        # If we have visited k nodes, this is our answer
        if remaining == 0:
            return curr.val

        # Otherwise move into this node's right subtree
        curr = curr.right

    return None`
      },
      dryRun: `Tree: 5 -> left 3 (2 (1), 4), right 6 | k = 3
Push left edge: [5, 3, 2, 1]
Pop 1 (remaining=2) -> Pop 2 (remaining=1) -> Pop 3 (remaining=0)
Return 3 without ever touching 4, 5's right side, or 6!`,
      trap: 'Forgetting that k is 1-indexed (k=1 means the very first smallest node, not the second). Also remember to check curr is not None OR stack is non-empty.'
    },
    {
      id: 'bst-11',
      title: 'Lowest Common Ancestor in a BST',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a Binary Search Tree and two nodes p and q guaranteed to exist in it, return their Lowest Common Ancestor (the lowest node that has both p and q as descendants; a node counts as a descendant of itself).',
      example: 'Input: BST [6, 2, 8, 0, 4, 7, 9], p = 2, q = 8 -> Output: node(6) (6 is the split point where 2 goes left and 8 goes right).',
      why: 'The Lowest Common Ancestor is simply the very first node where p and q no longer both live on the same side.',
      hints: [
        'If both p and q are smaller than the current node, where must their lowest shared ancestor live?',
        'Walk down: if both < curr, go left. If both > curr, go right. The moment they split (or one equals curr), curr is the answer.'
      ],
      brute: {
        desc: 'Record the full path from root to p and from root to q, then find the last node shared by both paths.',
        time: 'O(h)',
        space: 'O(h)',
        code: `def lca_bst_brute(root, p, q):
    def find_path(node, target):
        path = []
        while node is not None:
            path.append(node)
            if target.val == node.val:
                break
            elif target.val < node.val:
                node = node.left
            else:
                node = node.right
        return path

    path_p = find_path(root, p)
    path_q = find_path(root, q)
    lca = root
    for a, b in zip(path_p, path_q):
        if a is b:
            lca = a
        else:
            break
    return lca`
      },
      optimal: {
        desc: 'Walk straight down from the root while both targets sit on the same side; stop at the exact split point.',
        time: 'O(h)',
        space: 'O(1)',
        code: `def lowest_common_ancestor(root, p, q):
    # Start searching from the top of the BST
    curr = root
    while curr is not None:
        if p.val < curr.val and q.val < curr.val:
            # Both nodes are smaller, so the LCA is in the left subtree
            curr = curr.left
        elif p.val > curr.val and q.val > curr.val:
            # Both nodes are larger, so the LCA is in the right subtree
            curr = curr.right
        else:
            # p and q split here (or one equals curr) — we found the LCA!
            return curr
    return None`
      },
      dryRun: `Tree: 6 -> left 2 (0, 4), right 8 (7, 9) | p = 0, q = 4
Step 1: curr = 6 -> both 0 and 4 < 6 -> go left to 2
Step 2: curr = 2 -> 0 < 2 < 4 (they split!) -> return node(2)`,
      trap: 'Forgetting the case where p is an ancestor of q (like p = 2, q = 4). The "else" branch handles it cleanly because curr equals p, so they do not both lie strictly on the same side.'
    },
    {
      id: 'bst-12',
      title: 'Delete a Node from a BST',
      diff: 'Medium',
      xp: 25,
      statement: 'Given the root of a Binary Search Tree and a key, delete the node with that key (if it exists) and return the new root while keeping the BST property intact.',
      example: 'Input: BST [5, 3, 6, 2, 4, None, 7], key = 3 -> Output: BST with 3 replaced by 4 (its next bigger value), keeping 2 on the left.',
      why: 'Deleting a node with two kids stays easy when you replace its value with its inorder successor (the smallest value in its right subtree) and delete that duplicate.',
      hints: [
        'Handle three easy cases when you find the node: no children, one child, or two children.',
        'For two children, find the smallest node in node.right (walk left), copy its value into node.val, and recursively delete that successor from node.right.'
      ],
      brute: {
        desc: 'Extract all values except key into a sorted list, then rebuild a balanced BST from scratch.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def delete_node_brute(root, key):
    vals = []

    def inorder(node):
        if node is None:
            return
        inorder(node.left)
        if node.val != key:
            vals.append(node.val)
        inorder(node.right)

    inorder(root)

    def build(lo, hi):
        if lo > hi:
            return None
        mid = (lo + hi) // 2
        node = TreeNode(vals[mid])
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(vals) - 1)`
      },
      optimal: {
        desc: 'Recursively locate the target node, bypass it if it has 0 or 1 child, or swap in its inorder successor when it has 2 children.',
        time: 'O(h)',
        space: 'O(h)',
        code: `def delete_node(root, key):
    # Base case: key was not found in the tree
    if root is None:
        return None

    if key < root.val:
        # Target lives on the left; reattach the updated left subtree
        root.left = delete_node(root.left, key)
    elif key > root.val:
        # Target lives on the right; reattach the updated right subtree
        root.right = delete_node(root.right, key)
    else:
        # Found the node to delete! Handle 0 or 1 child cases first
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left

        # Two children case: find the smallest value in the right subtree
        successor = root.right
        while successor.left is not None:
            successor = successor.left

        # Copy the successor's value into this node
        root.val = successor.val
        # Delete the duplicate successor node from the right subtree
        root.right = delete_node(root.right, successor.val)

    return root`
      },
      dryRun: `Tree: 5 -> left 3 (2, 4), right 6 (None, 7) | key = 3
Go left from 5 to 3 -> found 3, has two children (2 and 4)
Successor in right subtree (4): smallest is 4
Set node(3).val = 4, then delete 4 from right subtree -> None
Result: 5 -> left 4 (2, None), right 6 (None, 7)`,
      trap: 'Forgetting to reassign root.left = delete_node(...) or root.right = delete_node(...). Without reassignment, the parent stays linked to the old deleted node!'
    }
  ]
};
