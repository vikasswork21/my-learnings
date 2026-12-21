window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['trees'] = {
  slug: 'trees',
  icon: '🌳',
  name: 'Binary Trees (DFS & BFS)',
  plain: 'A binary tree is an upside-down family tree where each node has a value and at most two children: left and right. DFS dives deep down one branch first; BFS sweeps across one level at a time.',
  analogy: 'DFS is exploring a maze by always walking as far down one hallway as possible before backtracking. BFS is ripples spreading outward on a pond — hitting every node 1 step away, then 2 steps away, then 3.',
  triggers: 'TreeNode, root, left/right child, depth/height, leaf node, path sum, mirror/symmetric, level-by-level (BFS), lowest common ancestor, binary search tree (BST)',
  toolbox: 'Base case (DFS): if not node: return 0 / None / True\nDFS: recurse on node.left and node.right\nBFS (deque): q = deque([root]); for _ in range(len(q)): node = q.popleft()\nBST rule: left < node < right (every descendant, not just immediate child!)',
  trap: 'Forgetting the base case "if not node:" causes infinite recursion or AttributeError on None.left. And for BST validation, checking only node.left < node < node.right misses grand-children violating an ancestor bound!',
  template: `from collections import deque

# Standard node definition used by all tree problems:
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# DFS recursive template (go deep first)
def dfs_template(root):
    if not root:
        return 0
    left = dfs_template(root.left)
    right = dfs_template(root.right)
    return 1 + max(left, right)

# BFS level-order template (go row by row)
def bfs_template(root):
    if not root:
        return []
    q = deque([root])
    levels = []
    while q:
        level = []
        for _ in range(len(q)):  # snapshot current row size
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        levels.append(level)
    return levels`,
  questions: [
    {
      id: 'tree-01',
      title: 'Maximum Depth of Binary Tree',
      diff: 'Easy',
      xp: 10,
      statement: 'Given the root of a binary tree, return its maximum depth — the number of nodes along the longest path from the root down to a leaf.',
      example: 'Input: [3, 9, 20, null, null, 15, 7] -> Output: 3 (path 3 -> 20 -> 15 or 3 -> 20 -> 7).',
      why: 'The height of any node is simply 1 (itself) plus whichever of its left or right subtrees is taller — natural recursion.',
      hints: [
        'Base case: an empty tree (root is None) has depth 0.',
        'Ask the left child for its depth, ask the right child for its depth, and return 1 + max(left, right).'
      ],
      brute: {
        desc: 'Run BFS level by level with a queue, counting how many full rows exist.',
        time: 'O(n)',
        space: 'O(w) max width',
        code: `from collections import deque

def max_depth_bfs(root):
    if not root:
        return 0
    q = deque([root])
    depth = 0
    while q:
        depth += 1
        for _ in range(len(q)):
            node = q.popleft()
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
    return depth`
      },
      optimal: {
        desc: 'Use clean recursive DFS: return 0 for empty nodes, and otherwise 1 plus the deeper of the left and right subtrees.',
        time: 'O(n)',
        space: 'O(h) tree height',
        code: `def max_depth(root):
    # Empty spot adds zero depth
    if not root:
        return 0

    # Ask both subtrees for their own maximum depths
    left_depth = max_depth(root.left)
    right_depth = max_depth(root.right)

    # Count this node plus the taller side below it
    return 1 + max(left_depth, right_depth)`
      },
      dryRun: `Tree: 3 (left=9, right=20(15, 7))
depth(9)  = 1 + max(0, 0) = 1
depth(15) = 1, depth(7) = 1
depth(20) = 1 + max(1, 1) = 2
depth(3)  = 1 + max(1, 2) = 3`,
      trap: 'Forgetting "if not root: return 0" makes the function crash with AttributeError on leaf children. Note: a single-node tree has depth 1, not 0.'
    },
    {
      id: 'tree-02',
      title: 'Count Total Nodes in a Tree',
      diff: 'Easy',
      xp: 10,
      statement: 'Given the root of a binary tree, return the total number of nodes inside the tree.',
      example: 'Input: [1, 2, 3, 4, 5] -> Output: 5.',
      why: 'Every node contributes 1 plus the total nodes in its left subtree plus the total nodes in its right subtree.',
      hints: [
        'Base case: if root is None, return 0.',
        'Return 1 + count(root.left) + count(root.right).'
      ],
      brute: {
        desc: 'Perform a BFS sweep using a queue and increment a counter each time you pop a node.',
        time: 'O(n)',
        space: 'O(w) max width',
        code: `from collections import deque

def count_nodes_bfs(root):
    if not root:
        return 0
    q = deque([root])
    total = 0
    while q:
        node = q.popleft()
        total += 1
        if node.left:
            q.append(node.left)
        if node.right:
            q.append(node.right)
    return total`
      },
      optimal: {
        desc: 'Recursively sum 1 (current node) plus the node counts from both left and right subtrees.',
        time: 'O(n)',
        space: 'O(h) tree height',
        code: `def count_nodes(root):
    # No node here contributes 0 to the count
    if not root:
        return 0

    # Count left subtree and right subtree separately
    left_count = count_nodes(root.left)
    right_count = count_nodes(root.right)

    # Include this node itself
    return 1 + left_count + right_count`
      },
      dryRun: `Tree: 1 (left=2(4, 5), right=3)
count(4)=1, count(5)=1 -> count(2)=1+1+1=3
count(3)=1
count(1)=1+3+1=5`,
      trap: 'Comparing depth vs count: depth uses max(left, right), while count uses left + right. It is the exact same DFS skeleton with one operator changed!'
    },
    {
      id: 'tree-03',
      title: 'Invert (Mirror) a Binary Tree',
      diff: 'Easy',
      xp: 10,
      statement: 'Flip a binary tree horizontally like looking at it in a mirror — swap every node left and right child across the entire tree — and return the root.',
      example: 'Input: [4, 2, 7, 1, 3, 6, 9] -> Output: [4, 7, 2, 9, 6, 3, 1].',
      why: 'Swapping root.left and root.right and asking recursion to do the exact same job on both children mirrors the whole tree effortlessly.',
      hints: [
        'Base case: if root is None, return None.',
        'Swap root.left and root.right using tuple unpacking, then recursively invert both children.'
      ],
      brute: {
        desc: 'Use a BFS queue to visit every node and swap its left and right child pointers.',
        time: 'O(n)',
        space: 'O(w) max width',
        code: `from collections import deque

def invert_tree_bfs(root):
    if not root:
        return None
    q = deque([root])
    while q:
        node = q.popleft()
        node.left, node.right = node.right, node.left
        if node.left:
            q.append(node.left)
        if node.right:
            q.append(node.right)
    return root`
      },
      optimal: {
        desc: 'Swap left and right pointers at the current node, then recursively mirror the left and right subtrees.',
        time: 'O(n)',
        space: 'O(h) tree height',
        code: `def invert_tree(root):
    # Empty node stays empty
    if not root:
        return None

    # Swap left and right children at this node
    root.left, root.right = root.right, root.left

    # Mirror both subtrees recursively
    invert_tree(root.left)
    invert_tree(root.right)

    return root`
      },
      dryRun: `Tree: 4 (left=2, right=7)
at 4: swap -> left=7, right=2
at 7: swap None/None
at 2: swap None/None
return 4 (now left=7, right=2)`,
      trap: 'Writing "root.left = root.right" then "root.right = root.left" overwrites left before copying it! Always use Python tuple swap: root.left, root.right = root.right, root.left.'
    },
    {
      id: 'tree-04',
      title: 'Same Tree Check',
      diff: 'Easy',
      xp: 10,
      statement: 'Given the roots of two binary trees p and q, return True if they have the exact same shape AND the exact same values at every node.',
      example: 'Input: p=[1,2,3], q=[1,2,3] -> Output: True. Input: p=[1,2], q=[1,null,2] -> Output: False.',
      why: 'Walk both trees in lockstep: two trees are identical if their roots match, their left subtrees match, and their right subtrees match.',
      hints: [
        'Handle the three quick checks first: both None (True), only one None (False), values differ (False).',
        'Otherwise return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right).'
      ],
      brute: {
        desc: 'Serialize both trees (including explicit None markers for missing children) into lists and compare them.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def is_same_tree_brute(p, q):
    def serialize(node, out):
        if not node:
            out.append(None)
            return
        out.append(node.val)
        serialize(node.left, out)
        serialize(node.right, out)
    a, b = [], []
    serialize(p, a)
    serialize(q, b)
    return a == b`
      },
      optimal: {
        desc: 'Compare both trees node-by-node simultaneously with DFS, stopping early at the very first difference.',
        time: 'O(n)',
        space: 'O(h) tree height',
        code: `def is_same_tree(p, q):
    # Both spots empty means this branch matches
    if not p and not q:
        return True

    # Only one empty OR values disagree means mismatch
    if not p or not q or p.val != q.val:
        return False

    # Both left subtrees AND both right subtrees must match
    left_ok = is_same_tree(p.left, q.left)
    right_ok = is_same_tree(p.right, q.right)
    return left_ok and right_ok`
      },
      dryRun: `p=[1,2,3], q=[1,2,3]
compare (1,1): equal -> check left & right
compare (2,2): equal -> (None,None)=True, (None,None)=True
compare (3,3): equal -> (None,None)=True, (None,None)=True
return True`,
      trap: 'Comparing p.val != q.val before checking "if not p or not q" crashes when one tree has a missing child. Always check None before reading .val.'
    },
    {
      id: 'tree-05',
      title: 'Symmetric Tree (Mirror of Itself)',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Return True if a binary tree is a mirror image of itself around its vertical center line.',
      example: 'Input: [1, 2, 2, 3, 4, 4, 3] -> Output: True. Input: [1, 2, 2, null, 3, null, 3] -> Output: False.',
      why: 'Just like Same Tree, except instead of pairing left-with-left you pair outer-with-outer (left.left vs right.right) and inner-with-inner (left.right vs right.left).',
      hints: [
        'Write a helper is_mirror(a, b) taking two nodes to compare as mirrors.',
        'Check a.val == b.val, then verify is_mirror(a.left, b.right) AND is_mirror(a.right, b.left).'
      ],
      brute: {
        desc: 'Run BFS row by row, including None placeholders, and check whether each level reads the same forward and backward.',
        time: 'O(n)',
        space: 'O(w) max width',
        code: `from collections import deque

def is_symmetric_bfs(root):
    if not root:
        return True
    q = deque([root.left, root.right])
    while q:
        a = q.popleft()
        b = q.popleft()
        if not a and not b:
            continue
        if not a or not b or a.val != b.val:
            return False
        q.append(a.left)
        q.append(b.right)
        q.append(a.right)
        q.append(b.left)
    return True`
      },
      optimal: {
        desc: 'Compare the left and right subtrees using a mirror DFS helper that crosses over: left-vs-right and right-vs-left.',
        time: 'O(n)',
        space: 'O(h) tree height',
        code: `def is_symmetric(root):
    if not root:
        return True

    # Helper checks if two subtrees are mirror images
    def is_mirror(a, b):
        if not a and not b:
            return True
        if not a or not b or a.val != b.val:
            return False

        # Outer edges must match, and inner edges must match
        outer = is_mirror(a.left, b.right)
        inner = is_mirror(a.right, b.left)
        return outer and inner

    return is_mirror(root.left, root.right)`
      },
      dryRun: `[1, 2, 2, 3, 4, 4, 3]
is_mirror(2, 2): values match
  outer: is_mirror(3, 3) -> True
  inner: is_mirror(4, 4) -> True
return True`,
      trap: 'Comparing a.left with b.left checks if the two halves are identical copies, NOT mirrors! Always cross: (a.left, b.right) and (a.right, b.left).'
    },
    {
      id: 'tree-06',
      title: 'Path Sum (Root to Leaf)',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a binary tree and a target_sum, return True if there is a path from the root down to any LEAF node (a node with NO children) whose values add up to target_sum.',
      example: 'Input: [5,4,8,11,null,13,4], target_sum = 20 -> Output: True (path 5 -> 4 -> 11 = 20).',
      why: 'As DFS walks downward, subtracting the current node value from target_sum shrinks the problem to: "Can a child finish the remaining sum?"',
      hints: [
        'A node is only a leaf when BOTH node.left and node.right are None.',
        'If it is a leaf, check root.val == target_sum. Otherwise recurse with remaining = target_sum - root.val.'
      ],
      brute: {
        desc: 'Collect the sum of every complete root-to-leaf path in a list, then check if target_sum is in the list.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def has_path_sum_brute(root, target_sum):
    if not root:
        return False
    sums = []
    def collect(node, curr):
        curr += node.val
        if not node.left and not node.right:
            sums.append(curr)
            return
        if node.left:
            collect(node.left, curr)
        if node.right:
            collect(node.right, curr)
    collect(root, 0)
    return target_sum in sums`
      },
      optimal: {
        desc: 'Subtract each node value as DFS goes down and return True the moment any true leaf matches the exact remaining amount.',
        time: 'O(n)',
        space: 'O(h) tree height',
        code: `def has_path_sum(root, target_sum):
    # Empty tree has no root-to-leaf path at all
    if not root:
        return False

    # Leaf check: no left child AND no right child
    if not root.left and not root.right:
        return root.val == target_sum

    # Subtract current value and ask either child to finish the rest
    remaining = target_sum - root.val
    return (
        has_path_sum(root.left, remaining)
        or has_path_sum(root.right, remaining)
    )`
      },
      dryRun: `[5, 4, 8, 11], target = 20
at 5: rem = 15
  at 4: rem = 11
    at 11 (leaf): 11 == 11 -> return True!`,
      trap: 'Checking "if not root: return target_sum == 0" wrongly returns True for an empty tree with target 0, and wrongly treats a one-child node as a leaf!'
    },
    {
      id: 'tree-07',
      title: 'Diameter of Binary Tree',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Return the length (number of edges) of the longest path between ANY two nodes in a binary tree. The path does not have to pass through the root.',
      example: 'Input: [1, 2, 3, 4, 5] -> Output: 3 (path 4 -> 2 -> 1 -> 3 or 5 -> 2 -> 1 -> 3 has 3 edges).',
      why: 'At every node during a height DFS, the longest arch bending through THAT node is simply left_height + right_height — update a global best while returning height upward.',
      hints: [
        'Write a height() DFS helper that returns the height of a subtree.',
        'At every node, check if left_h + right_h beats your best diameter seen so far.'
      ],
      brute: {
        desc: 'At every single node, re-compute max_depth(left) + max_depth(right) from scratch.',
        time: 'O(n^2)',
        space: 'O(h)',
        code: `def diameter_brute(root):
    def depth(node):
        if not node:
            return 0
        return 1 + max(depth(node.left), depth(node.right))

    def dfs(node):
        if not node:
            return 0
        through_here = depth(node.left) + depth(node.right)
        return max(through_here, dfs(node.left), dfs(node.right))

    return dfs(root)`
      },
      optimal: {
        desc: 'Compute heights bottom-up in ONE single DFS pass, updating best_diameter whenever left_h + right_h creates a longer path.',
        time: 'O(n)',
        space: 'O(h) tree height',
        code: `def diameter_of_binary_tree(root):
    # Track the longest edge-count path found at any node
    best = [0]

    def height(node):
        if not node:
            return 0

        left_h = height(node.left)
        right_h = height(node.right)

        # Path bending through this node has left_h + right_h edges
        if left_h + right_h > best[0]:
            best[0] = left_h + right_h

        # Return height (single longest downward branch) to parent
        return 1 + max(left_h, right_h)

    height(root)
    return best[0]`
      },
      dryRun: `[1, 2, 3, 4, 5]
4: L=0, R=0 -> best=0, ret 1
5: L=0, R=0 -> best=0, ret 1
2: L=1, R=1 -> best=2, ret 2
3: L=0, R=0 -> best=2, ret 1
1: L=2, R=1 -> best=3, ret 3 -> return 3`,
      trap: 'Forgetting that the diameter is measured in EDGES (left_h + right_h), NOT nodes (left_h + right_h + 1). Also remember to return single-branch height to the parent, not the arch!'
    },
    {
      id: 'tree-08',
      title: 'Balanced Binary Tree Check',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'A binary tree is height-balanced if for EVERY node, the heights of its left and right subtrees differ by at most 1. Return True if the tree is balanced.',
      example: 'Input: [3,9,20,null,null,15,7] -> Output: True. Input: [1,2,2,3,3,null,null,4,4] -> Output: False.',
      why: 'Using a sentinel value (-1) in a single bottom-up height DFS instantly signals "already unbalanced!" so you avoid re-computing heights over and over.',
      hints: [
        'Write a helper height(node) that returns -1 if any subtree below is unbalanced.',
        'If left == -1, right == -1, or abs(left - right) > 1, return -1 right away.'
      ],
      brute: {
        desc: 'For every node, call max_depth on left and right separately and check abs(left - right) <= 1.',
        time: 'O(n^2)',
        space: 'O(h)',
        code: `def is_balanced_brute(root):
    def depth(node):
        if not node:
            return 0
        return 1 + max(depth(node.left), depth(node.right))

    if not root:
        return True
    if abs(depth(root.left) - depth(root.right)) > 1:
        return False
    return is_balanced_brute(root.left) and is_balanced_brute(root.right)`
      },
      optimal: {
        desc: 'Bottom-up DFS returns each subtree height, or -1 as soon as any imbalance is discovered, checking every node once.',
        time: 'O(n)',
        space: 'O(h) tree height',
        code: `def is_balanced(root):
    # Returns subtree height, or -1 if the subtree is unbalanced
    def check(node):
        if not node:
            return 0

        left_h = check(node.left)
        if left_h == -1:
            # Left side already failed; bubble failure straight up
            return -1

        right_h = check(node.right)
        if right_h == -1:
            # Right side already failed; bubble failure straight up
            return -1

        if abs(left_h - right_h) > 1:
            # Height gap too large at this node
            return -1

        return 1 + max(left_h, right_h)

    return check(root) != -1`
      },
      dryRun: `[3, 9, 20, null, null, 15, 7]
9 -> height 1
15 -> 1, 7 -> 1, 20 -> abs(1-1)=0 -> height 2
3 -> abs(1-2)=1 <= 1 -> height 3 != -1 -> True`,
      trap: 'Checking only root.left and root.right heights misses deep imbalances inside a subtree! Both subtrees must be balanced recursively.'
    },
    {
      id: 'tree-09',
      title: 'Level Order Traversal (BFS by Row)',
      diff: 'Medium',
      xp: 25,
      statement: 'Return the node values of a binary tree grouped row by row from top to bottom, left to right within each level.',
      example: 'Input: [3, 9, 20, null, null, 15, 7] -> Output: [[3], [9, 20], [15, 7]].',
      why: 'A FIFO queue visits nodes in exact top-to-bottom order; taking a snapshot of len(q) before each loop cleanly isolates one full row at a time.',
      hints: [
        'Start a deque containing just [root].',
        'Each outer while iteration snapshots row_size = len(q), pops exactly row_size nodes into level, and pushes their children for the next row.'
      ],
      brute: {
        desc: 'Run DFS passing each node current depth, appending values into result[depth].',
        time: 'O(n)',
        space: 'O(n)',
        code: `def level_order_dfs(root):
    levels = []
    def dfs(node, depth):
        if not node:
            return
        if depth == len(levels):
            levels.append([])
        levels[depth].append(node.val)
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)
    dfs(root, 0)
    return levels`
      },
      optimal: {
        desc: 'Use BFS with collections.deque and freeze len(q) at the start of each level so newly added children wait for the next row.',
        time: 'O(n)',
        space: 'O(w) max width',
        code: `from collections import deque

def level_order(root):
    if not root:
        return []

    q = deque([root])
    result = []

    while q:
        # Snapshot how many nodes belong to THIS row only
        row_size = len(q)
        level = []

        for _ in range(row_size):
            node = q.popleft()
            level.append(node.val)

            # Enqueue children for the NEXT row
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)

        result.append(level)

    return result`
      },
      dryRun: `[3, 9, 20, null, null, 15, 7]
Row 1 (size 1): pop 3, push 9,20 -> level=[3]
Row 2 (size 2): pop 9, pop 20 (push 15,7) -> level=[9,20]
Row 3 (size 2): pop 15, pop 7 -> level=[15,7]
Result: [[3], [9, 20], [15, 7]]`,
      trap: 'Forgetting "if not root: return []" puts None inside the queue and immediately crashes on node.val! Always guard against an empty root.'
    },
    {
      id: 'tree-10',
      title: 'Binary Tree Right Side View',
      diff: 'Medium',
      xp: 25,
      statement: 'Imagine standing on the right side of a binary tree and looking left. Return the values of the nodes you can see from top to bottom (the rightmost node at every level).',
      example: 'Input: [1, 2, 3, null, 5, null, 4] -> Output: [1, 3, 4].',
      why: 'Once you group nodes by row with BFS, the visible node on each level is literally the very last node popped in that row.',
      hints: [
        'Start from the exact BFS level-order template.',
        'When the inner loop index i equals row_size - 1, append node.val to your answer.'
      ],
      brute: {
        desc: 'Build the complete 2D level_order list first, then take row[-1] from every row.',
        time: 'O(n)',
        space: 'O(n)',
        code: `from collections import deque

def right_side_view_brute(root):
    if not root:
        return []
    q = deque([root])
    levels = []
    while q:
        row = []
        for _ in range(len(q)):
            node = q.popleft()
            row.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        levels.append(row)
    return [row[-1] for row in levels]`
      },
      optimal: {
        desc: 'Perform BFS row by row and record only the last node (i == row_size - 1) of each level without allocating temporary row lists.',
        time: 'O(n)',
        space: 'O(w) max width',
        code: `from collections import deque

def right_side_view(root):
    if not root:
        return []

    q = deque([root])
    view = []

    while q:
        row_size = len(q)

        for i in range(row_size):
            node = q.popleft()

            # The last node popped in this row is visible from the right
            if i == row_size - 1:
                view.append(node.val)

            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)

    return view`
      },
      dryRun: `[1, 2, 3, null, 5, null, 4]
Row 1 (size 1): i=0==0 -> see 1; push 2, 3
Row 2 (size 2): pop 2 (push 5), pop 3 (i=1==1 -> see 3, push 4)
Row 3 (size 2): pop 5, pop 4 (i=1==1 -> see 4)
Result: [1, 3, 4]`,
      trap: 'Simply walking down root.right -> root.right misses nodes visible from the right when the right branch is shorter than the left branch! BFS handles uneven trees automatically.'
    },
    {
      id: 'tree-11',
      title: 'Lowest Common Ancestor of a BST',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a Binary Search Tree (BST) and two nodes p and q inside it, find their Lowest Common Ancestor (the deepest node that has both p and q as descendants — a node counts as a descendant of itself).',
      example: 'Input: BST [6,2,8,0,4,7,9], p=2, q=8 -> Output: 6. For p=2, q=4 -> Output: 2.',
      why: 'In a BST, everything smaller sits left and everything larger sits right — the very first node where p and q split onto opposite sides (or equal the node) IS the LCA.',
      hints: [
        'Start curr at root and loop while curr is not None.',
        'If both p and q are smaller than curr, go left. If both are larger, go right. Otherwise you found the split point!'
      ],
      brute: {
        desc: 'Run general binary tree DFS searching both subtrees recursively, ignoring the BST ordering.',
        time: 'O(n)',
        space: 'O(h)',
        code: `def lca_bst_brute(root, p, q):
    if not root or root == p or root == q:
        return root
    left = lca_bst_brute(root.left, p, q)
    right = lca_bst_brute(root.right, p, q)
    if left and right:
        return root
    return left if left else right`
      },
      optimal: {
        desc: 'Walk down one path using BST ordering: move left if both targets are smaller, right if both are larger, and stop the instant they diverge.',
        time: 'O(h)',
        space: 'O(1)',
        code: `def lowest_common_ancestor(root, p, q):
    curr = root

    while curr:
        if p.val < curr.val and q.val < curr.val:
            # Both targets live strictly in the left subtree
            curr = curr.left
        elif p.val > curr.val and q.val > curr.val:
            # Both targets live strictly in the right subtree
            curr = curr.right
        else:
            # Split point (or curr equals p/q): this is the LCA!
            return curr

    return None`
      },
      dryRun: `BST rooted at 6, p=2, q=4
curr=6: 2 < 6 and 4 < 6 -> go left to 2
curr=2: NOT (both < 2) and NOT (both > 2) -> return node 2`,
      trap: 'Assuming p.val is always smaller than q.val breaks when p=8 and q=2! Checking both p and q against curr works regardless of which one is larger.'
    },
    {
      id: 'tree-12',
      title: 'Validate Binary Search Tree',
      diff: 'Medium',
      xp: 25,
      statement: 'Given the root of a binary tree, return True if it is a valid Binary Search Tree (BST): every node in the left subtree is strictly smaller than the node, and every node in the right subtree is strictly larger.',
      example: 'Input: [2, 1, 3] -> Output: True. Input: [5, 1, 4, null, null, 3, 6] -> Output: False (3 is in the right subtree of 5 yet 3 < 5).',
      why: 'Passing a shrinking allowed range (low, high) down through DFS enforces EVERY ancestor rule at once, catching grand-children that break an earlier bound.',
      hints: [
        'Start the allowed range as (-infinity, +infinity).',
        'When stepping left, the new upper bound becomes node.val. When stepping right, the new lower bound becomes node.val.'
      ],
      brute: {
        desc: 'Run an inorder DFS traversal to dump all values into a list, then check if every number is strictly greater than the one before it.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def is_valid_bst_brute(root):
    vals = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        vals.append(node.val)
        inorder(node.right)
    inorder(root)
    for i in range(1, len(vals)):
        if vals[i] <= vals[i - 1]:
            return False
    return True`
      },
      optimal: {
        desc: 'Pass valid (low, high) bounds down every recursive call. Each node must sit strictly inside (low, high) or the tree is invalid.',
        time: 'O(n)',
        space: 'O(h) tree height',
        code: `def is_valid_bst(root):
    # Every node must stay strictly between low and high
    def valid(node, low, high):
        if not node:
            return True

        # Violated an ancestor boundary (equal values are NOT allowed)
        if node.val <= low or node.val >= high:
            return False

        # Left child must stay below node.val; right child must stay above
        left_ok = valid(node.left, low, node.val)
        right_ok = valid(node.right, node.val, high)
        return left_ok and right_ok

    return valid(root, float("-inf"), float("inf"))`
      },
      dryRun: `[5, 1, 8, null, null, 3, 9]
root 5 in (-inf, inf): ok
  left 1 in (-inf, 5): ok
  right 8 in (5, inf): ok
    left 3 in (5, 8): 3 <= 5 -> FAIL -> return False!`,
      trap: 'Only checking node.left.val < node.val < node.right.val misses sneaky bugs like 3 hiding inside the right subtree of 5! Carrying (low, high) bounds fixes that completely.'
    }
  ]
};
