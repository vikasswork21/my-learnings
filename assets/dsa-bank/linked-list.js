window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['linked-list'] = {
  slug: 'linked-list',
  icon: '🔗',
  name: 'Linked Lists',
  plain: 'A linked list is a chain of separate node boxes where each box stores a value and a single arrow (.next) pointing to the next box — no index lookup, you walk along the arrows.',
  analogy: 'Think of a treasure hunt: each clue only tells you the treasure here (.val) and where the next clue is hidden (.next). To reach clue #5, you have to follow clues 1, 2, 3, and 4 first.',
  triggers: 'ListNode, reverse a chain, detect a cycle, find middle node, merge sorted lists, remove nth from end, dummy head, fast and slow pointers',
  toolbox: 'Walk: curr = head; while curr: curr = curr.next\nDummy head: dummy = ListNode(0, head); return dummy.next\nFast & slow: slow = slow.next; fast = fast.next.next\nRewire safely: save nxt = curr.next BEFORE overwriting curr.next!',
  trap: 'Losing the rest of the list or crashing on None.next! Always save curr.next before changing it, and always check "while fast and fast.next:" before reading fast.next.next.',
  template: `# Standard node definition used by all linked list problems:
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

# Dummy head + walker pattern
def linked_list_template(head):
    dummy = ListNode(0, head)
    prev = dummy
    curr = head
    while curr:
        nxt = curr.next  # save before rewiring
        prev = curr
        curr = nxt
    return dummy.next`,
  questions: [
    {
      id: 'll-01',
      title: 'Count Nodes (Length of a Linked List)',
      diff: 'Easy',
      xp: 10,
      statement: 'Given the head node of a singly linked list, return the total number of nodes in the list. An empty list (head is None) has length 0.',
      example: 'Input: 1 -> 2 -> 3 -> None -> Output: 3.',
      why: 'Linked lists do not have len(head); you count nodes by following .next arrows until you hit None.',
      hints: [
        'Start a counter at 0 and a walker pointer curr = head.',
        'While curr is not None, add 1 to count and advance curr = curr.next.'
      ],
      brute: {
        desc: 'Recursively return 1 + length(head.next), using extra call-stack memory for every node.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def count_nodes_brute(head):
    if head is None:
        return 0
    return 1 + count_nodes_brute(head.next)`
      },
      optimal: {
        desc: 'Walk through the list once with a pointer and a counter so you use zero extra memory.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def count_nodes(head):
    # Count every node we visit along the chain
    count = 0
    curr = head

    while curr is not None:
        count += 1
        # Step forward to the next node
        curr = curr.next

    return count`
      },
      dryRun: `head: 1 -> 2 -> 3 -> None
start: count=0, curr=1
step 1: count=1, curr=2
step 2: count=2, curr=3
step 3: count=3, curr=None -> return 3`,
      trap: 'Checking "while curr.next:" instead of "while curr:" skips the last node AND crashes with AttributeError when the list is empty (None).'
    },
    {
      id: 'll-02',
      title: 'Find Middle of the Linked List',
      diff: 'Easy',
      xp: 10,
      statement: 'Given the head of a linked list, return the middle node. If the list has an even number of nodes, return the second of the two middle nodes.',
      example: 'Input: 1 -> 2 -> 3 -> 4 -> 5 -> Output: node 3. Input: 1 -> 2 -> 3 -> 4 -> Output: node 3.',
      why: 'Moving a fast pointer 2 steps for every 1 step of a slow pointer guarantees slow stands at the exact halfway mark when fast reaches the end.',
      hints: [
        'Start both slow and fast pointers at head.',
        'Loop while fast and fast.next are both not None; move slow by 1 and fast by 2.'
      ],
      brute: {
        desc: 'Store every node in a Python list and return nodes[len(nodes) // 2].',
        time: 'O(n)',
        space: 'O(n)',
        code: `def middle_node_brute(head):
    nodes = []
    curr = head
    while curr:
        nodes.append(curr)
        curr = curr.next
    return nodes[len(nodes) // 2]`
      },
      optimal: {
        desc: 'Use the tortoise-and-hare technique: slow takes 1 step while fast takes 2 steps. When fast hits the end, slow is right in the middle.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def middle_node(head):
    # Both walkers start at the beginning
    slow = head
    fast = head

    # Keep going while fast can safely jump two steps
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    # Slow has walked half as far, so it is at the middle
    return slow`
      },
      dryRun: `1 -> 2 -> 3 -> 4 -> None
start: slow=1, fast=1
step 1: slow=2, fast=3
step 2: slow=3, fast=None
loop ends -> return node 3`,
      trap: 'Writing "while fast.next and fast:" flips the short-circuit check and crashes when fast is None! Always check "fast" before "fast.next".'
    },
    {
      id: 'll-03',
      title: 'Reverse a Linked List',
      diff: 'Easy',
      xp: 10,
      statement: 'Given the head of a singly linked list, flip every arrow backward so the list is reversed, and return the new head.',
      example: 'Input: 1 -> 2 -> 3 -> None -> Output: 3 -> 2 -> 1 -> None.',
      why: 'Walking node by node and flipping curr.next backward to point at prev reverses the entire chain in a single pass with zero extra memory.',
      hints: [
        'Keep three pointers: prev (starts at None), curr (starts at head), and nxt (saved inside the loop).',
        'Every step: save nxt = curr.next, flip curr.next = prev, then slide prev and curr forward by one.'
      ],
      brute: {
        desc: 'Collect all node values in a list, reverse the list, and construct brand-new ListNode objects.',
        time: 'O(n)',
        space: 'O(n)',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list_brute(head):
    vals = []
    curr = head
    while curr:
        vals.append(curr.val)
        curr = curr.next
    dummy = ListNode(0)
    tail = dummy
    for v in reversed(vals):
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`
      },
      optimal: {
        desc: 'Rewire each node arrow in place to point to the previous node, always saving curr.next first so you never lose the rest of the list.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def reverse_list(head):
    # prev becomes the new head once curr falls off the end
    prev = None
    curr = head

    while curr:
        # 1. Save the rest of the chain before cutting the link
        nxt = curr.next
        # 2. Reverse the current arrow to point backward
        curr.next = prev
        # 3. Slide both pointers one step forward
        prev = curr
        curr = nxt

    return prev`
      },
      dryRun: `1 -> 2 -> 3 -> None
start: prev=None, curr=1
step 1: nxt=2, 1->None, prev=1, curr=2
step 2: nxt=3, 2->1,    prev=2, curr=3
step 3: nxt=None, 3->2, prev=3, curr=None -> return 3`,
      trap: 'Returning curr instead of prev returns None! At the end of the loop curr has walked off the edge, while prev holds the new head.'
    },
    {
      id: 'll-04',
      title: 'Linked List Cycle Detection',
      diff: 'Easy',
      xp: 10,
      statement: 'Return True if a linked list contains a loop (a node whose .next pointer eventually leads back to an earlier node), or False if it ends cleanly at None.',
      example: 'Input: 3 -> 2 -> 0 -> -4 -> (back to 2) -> Output: True.',
      why: 'If two runners run on a circular track at different speeds, the faster runner is guaranteed to lap and meet the slower runner.',
      hints: [
        'Use slow (+1 step) and fast (+2 steps) pointers starting at head.',
        'If fast ever meets slow (slow is fast), there is a cycle. If fast hits None, there is no cycle.'
      ],
      brute: {
        desc: 'Save every visited node object in a set; if you see the same node twice, return True.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def has_cycle_brute(head):
    seen = set()
    curr = head
    while curr:
        if curr in seen:
            return True
        seen.add(curr)
        curr = curr.next
    return False`
      },
      optimal: {
        desc: 'Floyd cycle detection: advance slow by 1 and fast by 2. A loop forces them to collide; a straight list lets fast reach None.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def has_cycle(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

        # Compare node identity (same box in memory), not just values
        if slow is fast:
            return True

    # Fast reached None, so no loop exists
    return False`
      },
      dryRun: `1 -> 2 -> 3 -> (back to 2)
start: slow=1, fast=1
step 1: slow=2, fast=3
step 2: slow=3, fast=2
step 3: slow=2, fast=2 -> slow is fast -> return True`,
      trap: 'Checking "slow == fast" BEFORE moving them inside the loop always returns True on step 0 because both start at head! Move first, then check.'
    },
    {
      id: 'll-05',
      title: 'Merge Two Sorted Linked Lists',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given the heads of two sorted linked lists, weave their existing nodes together into one single sorted linked list and return its head.',
      example: 'Input: 1 -> 2 -> 4 and 1 -> 3 -> 4 -> Output: 1 -> 1 -> 2 -> 3 -> 4 -> 4.',
      why: 'A dummy head lets you always attach whichever front node is smaller without writing messy special cases for the very first node.',
      hints: [
        'Create a dummy placeholder node and a tail pointer starting at dummy.',
        'While both lists have nodes left, attach the smaller front node to tail.next and advance both. At the end attach whichever list still has leftovers.'
      ],
      brute: {
        desc: 'Copy all values from both lists into an array, sort the array, and build a brand-new linked list.',
        time: 'O((n+m) log(n+m))',
        space: 'O(n+m)',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def merge_two_lists_brute(l1, l2):
    vals = []
    for node in (l1, l2):
        while node:
            vals.append(node.val)
            node = node.next
    vals.sort()
    dummy = ListNode(0)
    tail = dummy
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`
      },
      optimal: {
        desc: 'Splice nodes directly using a dummy head and tail pointer, picking the smaller head at each step and attaching any remaining chain once at the end.',
        time: 'O(n + m)',
        space: 'O(1)',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def merge_two_lists(l1, l2):
    # Dummy node removes special-case logic for the first node
    dummy = ListNode(0)
    tail = dummy

    # Keep picking the smaller front node while both lists remain
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        # Move tail forward to the node we just attached
        tail = tail.next

    # Attach whichever list still has leftover sorted nodes
    tail.next = l1 if l1 else l2

    return dummy.next`
      },
      dryRun: `l1: 1->4, l2: 2->3
1 <= 2: attach 1, l1=4, tail=1
4 > 2:  attach 2, l2=3, tail=2
4 > 3:  attach 3, l2=None, tail=3
leftover l1=4 -> attach 4 -> 1->2->3->4`,
      trap: 'Forgetting to return dummy.next (returning dummy instead) adds a fake 0 node to the front of your answer! Always return dummy.next.'
    },
    {
      id: 'll-06',
      title: 'Remove Duplicates from Sorted List',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given the head of a sorted linked list, delete duplicate nodes so every value appears only once, and return the head.',
      example: 'Input: 1 -> 1 -> 2 -> 3 -> 3 -> Output: 1 -> 2 -> 3.',
      why: 'Because the list is sorted, any duplicates sit right next to each other — just bypass curr.next whenever its value equals curr.val.',
      hints: [
        'When curr.val == curr.next.val, skip the duplicate with curr.next = curr.next.next.',
        'Do NOT advance curr after skipping — there might be a third copy right behind it!'
      ],
      brute: {
        desc: 'Track seen values in a set and rebuild the list keeping only first occurrences.',
        time: 'O(n)',
        space: 'O(n)',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def delete_duplicates_brute(head):
    seen = set()
    dummy = ListNode(0)
    tail = dummy
    curr = head
    while curr:
        if curr.val not in seen:
            seen.add(curr.val)
            tail.next = ListNode(curr.val)
            tail = tail.next
        curr = curr.next
    return dummy.next`
      },
      optimal: {
        desc: 'Walk through once with a single pointer. Whenever the next node shares the same value, stitch around it; otherwise advance normally.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def delete_duplicates(head):
    curr = head

    # Stop when curr or curr.next is None
    while curr and curr.next:
        if curr.val == curr.next.val:
            # Skip over the duplicate node (stay on curr to check again)
            curr.next = curr.next.next
        else:
            # Next value is different, safe to move forward
            curr = curr.next

    return head`
      },
      dryRun: `1 -> 1 -> 1 -> 2
curr=1, next=1: match -> 1 -> 1 -> 2 (stay on 1)
curr=1, next=1: match -> 1 -> 2 (stay on 1)
curr=1, next=2: different -> move curr to 2
curr=2, next=None: stop -> return 1 -> 2`,
      trap: 'Advancing curr immediately after skipping a duplicate fails on triples like 1 -> 1 -> 1 (it leaves 1 -> 1 instead of 1).'
    },
    {
      id: 'll-07',
      title: 'Remove All Nodes With a Given Value',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given the head of a linked list and an integer val, delete every node whose value equals val (even if it is the head node!) and return the new head.',
      example: 'Input: 6 -> 1 -> 6 -> 2 -> 6, val = 6 -> Output: 1 -> 2.',
      why: 'A dummy node placed right before head means even the real head node has a predecessor, so every deletion uses the exact same one-line stitch.',
      hints: [
        'Create dummy = ListNode(0, head) and start prev = dummy, curr = head.',
        'If curr.val == val, bypass it with prev.next = curr.next (do NOT move prev!). Otherwise move prev = curr.'
      ],
      brute: {
        desc: 'Copy all non-matching values into a Python list and construct a brand-new linked list.',
        time: 'O(n)',
        space: 'O(n)',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def remove_elements_brute(head, val):
    dummy = ListNode(0)
    tail = dummy
    curr = head
    while curr:
        if curr.val != val:
            tail.next = ListNode(curr.val)
            tail = tail.next
        curr = curr.next
    return dummy.next`
      },
      optimal: {
        desc: 'Walk with prev and curr starting from a dummy head. Bypass matching nodes in place without ever creating special head-deletion code.',
        time: 'O(n)',
        space: 'O(1)',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def remove_elements(head, val):
    # Dummy node protects us when the real head must be deleted
    dummy = ListNode(0, head)
    prev = dummy
    curr = head

    while curr:
        if curr.val == val:
            # Skip curr by pointing prev straight to the node after curr
            prev.next = curr.next
        else:
            # Keep curr, so prev advances to stand on curr
            prev = curr
        curr = curr.next

    return dummy.next`
      },
      dryRun: `6 -> 6 -> 1, val = 6
dummy -> 6 -> 6 -> 1
curr=6: match -> dummy->6->1 (prev stays dummy)
curr=6: match -> dummy->1 (prev stays dummy)
curr=1: keep  -> prev=1, curr=None -> return dummy.next (1)`,
      trap: 'Advancing prev even when you delete curr breaks consecutive deletions like 6 -> 6 -> 1! Only advance prev in the else branch.'
    },
    {
      id: 'll-08',
      title: 'Palindrome Linked List',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Return True if a linked list reads the exact same forward and backward, and False otherwise.',
      example: 'Input: 1 -> 2 -> 2 -> 1 -> Output: True. Input: 1 -> 2 -> Output: False.',
      why: 'Combining two classic tricks — finding the middle and reversing the second half — lets you compare both halves face-to-face in O(1) extra space.',
      hints: [
        'Use fast/slow pointers to locate the middle node.',
        'Reverse the list starting from slow, then compare values walking from head and from the reversed tail.'
      ],
      brute: {
        desc: 'Copy all node values into a Python list and check vals == vals[::-1].',
        time: 'O(n)',
        space: 'O(n)',
        code: `def is_palindrome_brute(head):
    vals = []
    curr = head
    while curr:
        vals.append(curr.val)
        curr = curr.next
    return vals == vals[::-1]`
      },
      optimal: {
        desc: 'Find the midpoint with fast/slow pointers, reverse the second half in place, and walk both halves together to check for any mismatch.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def is_palindrome(head):
    # Step 1: Find the middle using fast and slow pointers
    slow = head
    fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    # Step 2: Reverse the second half starting at slow
    prev = None
    curr = slow
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt

    # Step 3: Compare first half and reversed second half
    left = head
    right = prev
    while right:
        if left.val != right.val:
            return False
        left = left.next
        right = right.next

    return True`
      },
      dryRun: `1 -> 2 -> 3 -> 2 -> 1
Step 1: slow lands on 3
Step 2: reverse from 3 -> right: 1 -> 2 -> 3
Step 3: compare 1==1, 2==2, 3==3 -> return True`,
      trap: 'Checking "while left:" instead of "while right:" can walk past the end of the shorter reversed half on odd lengths. Looping on right stops cleanly at the exact center.'
    },
    {
      id: 'll-09',
      title: 'Remove Nth Node From End of List',
      diff: 'Medium',
      xp: 25,
      statement: 'Given the head of a linked list and an integer n, remove the nth node counted from the end of the list and return the head — in ONE single pass.',
      example: 'Input: 1 -> 2 -> 3 -> 4 -> 5, n = 2 -> Output: 1 -> 2 -> 3 -> 5 (removed 4).',
      why: 'Giving a fast pointer an n-step head start keeps a fixed gap between fast and slow; when fast reaches the end, slow sits right before the node to delete.',
      hints: [
        'Use a dummy head pointing to head so deleting the very first node works smoothly.',
        'Advance fast n steps ahead. Then move both until fast.next is None; slow.next is the target to skip.'
      ],
      brute: {
        desc: 'Pass 1 counts total length L. Pass 2 walks L - n steps from a dummy head and removes the next node.',
        time: 'O(n) two passes',
        space: 'O(1)',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def remove_nth_brute(head, n):
    length = 0
    curr = head
    while curr:
        length += 1
        curr = curr.next
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(length - n):
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next`
      },
      optimal: {
        desc: 'Place both slow and fast at dummy. Walk fast forward n steps to create a gap, then march both together until fast sits on the last node; delete slow.next.',
        time: 'O(n) one pass',
        space: 'O(1)',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def remove_nth_from_end(head, n):
    # Dummy node simplifies removing the very first node
    dummy = ListNode(0, head)
    slow = dummy
    fast = dummy

    # Give fast a head start of exactly n nodes
    for _ in range(n):
        fast = fast.next

    # Move together until fast stands on the final node
    while fast.next:
        slow = slow.next
        fast = fast.next

    # slow now sits just BEFORE the node to remove
    slow.next = slow.next.next

    return dummy.next`
      },
      dryRun: `1 -> 2 -> 3 -> 4 -> 5, n = 2
dummy->1->2->3->4->5
Head start (n=2): slow=dummy, fast=2
March until fast.next is None:
  slow=1, fast=3
  slow=2, fast=4
  slow=3, fast=5 (stop!)
slow.next = slow.next.next (skip 4) -> 1->2->3->5`,
      trap: 'Starting slow/fast at head instead of dummy crashes when n equals the list length (removing the head node). Starting both at dummy handles every case identically.'
    },
    {
      id: 'll-10',
      title: 'Add Two Numbers (Digits in Reverse)',
      diff: 'Medium',
      xp: 25,
      statement: 'Two non-negative integers are stored as linked lists with their digits in reverse order (ones place first). Add them together and return the sum as a linked list in the same reverse order.',
      example: 'Input: (2 -> 4 -> 3) + (5 -> 6 -> 4) -> Output: 7 -> 0 -> 8 (because 342 + 465 = 807).',
      why: 'Because the ones digit is right at the front, you can add column by column just like elementary school math while passing the carry forward.',
      hints: [
        'Loop while l1 or l2 or carry is nonzero (do not forget a final leftover carry like 5 + 5 = 10!).',
        'Each step: digit = total % 10, new carry = total // 10.'
      ],
      brute: {
        desc: 'Convert both lists into full Python integers, add them, and slice the digits back into nodes.',
        time: 'O(n + m)',
        space: 'O(n + m)',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def add_two_numbers_brute(l1, l2):
    def to_int(node):
        num = 0
        place = 1
        while node:
            num += node.val * place
            place *= 10
            node = node.next
        return num
    total = to_int(l1) + to_int(l2)
    dummy = ListNode(0)
    tail = dummy
    if total == 0:
        return ListNode(0)
    while total > 0:
        tail.next = ListNode(total % 10)
        tail = tail.next
        total //= 10
    return dummy.next`
      },
      optimal: {
        desc: 'Add matching digits node by node with a carry variable, building the answer chain with a dummy head in one clean loop.',
        time: 'O(max(n, m))',
        space: 'O(max(n, m))',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def add_two_numbers(l1, l2):
    dummy = ListNode(0)
    tail = dummy
    carry = 0

    # Keep going while either list has digits OR a carry remains
    while l1 or l2 or carry:
        v1 = l1.val if l1 else 0
        v2 = l2.val if l2 else 0

        total = v1 + v2 + carry
        # Carry goes to the next column; remainder is this digit
        carry = total // 10
        tail.next = ListNode(total % 10)
        tail = tail.next

        # Advance whichever list still has nodes
        if l1:
            l1 = l1.next
        if l2:
            l2 = l2.next

    return dummy.next`
      },
      dryRun: `(2 -> 4 -> 3) + (5 -> 6 -> 4)
col 1: 2+5+0=7  -> digit 7, carry 0
col 2: 4+6+0=10 -> digit 0, carry 1
col 3: 3+4+1=8  -> digit 8, carry 0
Result: 7 -> 0 -> 8`,
      trap: 'Forgetting "or carry" in the while condition drops the leading 1 on sums like 99 + 1 (outputting 0 -> 0 instead of 0 -> 0 -> 1)!'
    },
    {
      id: 'll-11',
      title: 'Swap Nodes in Pairs',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a linked list, swap every two adjacent nodes by rewiring pointers (do not just swap the values inside) and return the new head.',
      example: 'Input: 1 -> 2 -> 3 -> 4 -> Output: 2 -> 1 -> 4 -> 3.',
      why: 'Standing one step BEFORE each pair (prev) lets you cleanly rewire three arrows: prev -> second -> first -> next_pair.',
      hints: [
        'Use a dummy head so prev starts right before the first pair.',
        'Loop while prev.next and prev.next.next exist. Name first, second, and next_pair so the rewiring reads like English.'
      ],
      brute: {
        desc: 'Store all node references in a Python list, swap adjacent indices (0<->1, 2<->3, ...), and relink them.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def swap_pairs_brute(head):
    nodes = []
    curr = head
    while curr:
        nodes.append(curr)
        curr = curr.next
    for i in range(0, len(nodes) - 1, 2):
        nodes[i], nodes[i + 1] = nodes[i + 1], nodes[i]
    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i + 1]
    if nodes:
        nodes[-1].next = None
        return nodes[0]
    return None`
      },
      optimal: {
        desc: 'Walk pair by pair using prev before each pair. Save first and second, flip the three arrows, and slide prev to first (now the tail of the swapped pair).',
        time: 'O(n)',
        space: 'O(1)',
        code: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def swap_pairs(head):
    dummy = ListNode(0, head)
    prev = dummy

    # Continue only while a full pair of two nodes exists ahead
    while prev.next and prev.next.next:
        first = prev.next
        second = first.next

        # Rewire: prev -> second -> first -> (rest of list)
        first.next = second.next
        second.next = first
        prev.next = second

        # first is now at the end of this pair, right before the next pair
        prev = first

    return dummy.next`
      },
      dryRun: `dummy -> 1 -> 2 -> 3 -> 4
Pair 1 (prev=dummy, first=1, second=2):
  1->3, 2->1, dummy->2 -> dummy->2->1->3->4, prev=1
Pair 2 (prev=1, first=3, second=4):
  3->None, 4->3, 1->4 -> dummy->2->1->4->3, prev=3`,
      trap: 'Advancing prev = second instead of prev = first lands you at the start of the pair and causes an infinite loop or skips nodes! After swapping, first is the tail of the pair.'
    },
    {
      id: 'll-12',
      title: 'Reorder List (Fold Ends Together)',
      diff: 'Medium',
      xp: 25,
      statement: 'Reorder a linked list from L0 -> L1 -> ... -> Ln-1 -> Ln into L0 -> Ln -> L1 -> Ln-1 -> L2 -> Ln-2 ... by modifying pointers in place.',
      example: 'Input: 1 -> 2 -> 3 -> 4 -> 5 -> Output: 1 -> 5 -> 2 -> 4 -> 3.',
      why: 'It decomposes cleanly into 3 tiny building blocks you already know: (1) find middle, (2) reverse second half, (3) zip the two halves together.',
      hints: [
        'Use fast/slow pointers to find the middle, then cut the chain with slow.next = None.',
        'Reverse the second half, then alternate taking one node from the first half and one from the second.'
      ],
      brute: {
        desc: 'Put all nodes in an array and use left/right index pointers to relink ends inward.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def reorder_list_brute(head):
    if not head:
        return
    nodes = []
    curr = head
    while curr:
        nodes.append(curr)
        curr = curr.next
    i, j = 0, len(nodes) - 1
    while i < j:
        nodes[i].next = nodes[j]
        i += 1
        if i == j:
            break
        nodes[j].next = nodes[i]
        j -= 1
    nodes[i].next = None`
      },
      optimal: {
        desc: 'Three clean steps with O(1) space: split the list at the middle, reverse the back half, and interleave nodes from both halves.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def reorder_list(head):
    if not head or not head.next:
        return

    # Step 1: Find the middle of the list
    slow = head
    fast = head
    while fast.next and fast.next.next:
        slow = slow.next
        fast = fast.next.next

    # Split into two independent halves
    second = slow.next
    slow.next = None

    # Step 2: Reverse the second half
    prev = None
    curr = second
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt

    # Step 3: Zip the first half and reversed second half together
    first = head
    second = prev
    while second:
        tmp1 = first.next
        tmp2 = second.next

        first.next = second
        second.next = tmp1

        first = tmp1
        second = tmp2`
      },
      dryRun: `1 -> 2 -> 3 -> 4 -> 5
Step 1 (split): first=1->2->3, second=4->5
Step 2 (reverse): second=5->4
Step 3 (zip):
  1->5->2, first=2, second=4
  2->4->3, first=3, second=None
Result: 1 -> 5 -> 2 -> 4 -> 3`,
      trap: 'Forgetting "slow.next = None" leaves the two halves connected and creates a cycle! Always cleanly sever the first half from the second before reversing.'
    }
  ]
};
