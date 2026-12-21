window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['tries'] = {
  slug: 'tries',
  icon: '🌿',
  name: 'Tries (Prefix Trees)',
  plain: 'A Trie (pronounced "try") is a tree where each step down a branch adds one letter to a word. Words that share a starting prefix share the same path from the root, making prefix lookups super fast.',
  analogy: 'Think of your phone autocomplete or a paper dictionary index: you do not check every word from A to Z to find words starting with "CA" — you jump straight to the C branch, then the A branch, and only look beneath it.',
  triggers: 'prefix, startsWith, autocomplete, dictionary, word search, shortest root word, replace words, wildcard matching in words, lexicographical word suggestions.',
  toolbox: 'TrieNode has: self.children = {} (char -> TrieNode) and self.is_end = False | Insert: loop chars, create node if missing, set is_end = True | Search: walk chars, return node.is_end | Prefix: walk chars, return True | Optional: pass_count for fast prefix counting.',
  trap: 'Forgetting `node.is_end = True` when inserting — or returning `True` in `search(word)` just because the path exists! If you insert "apple", searching "app" walks valid nodes, yet "app" is NOT a stored word unless `is_end` is True.',
  template: `class TrieNode:
    def __init__(self):
        self.children = {}   # maps character -> child TrieNode
        self.is_end = False  # True if a full word finishes here


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            # Create the branch only if this letter is not there yet
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                return False
            node = node.children[ch]
        # Must check is_end so prefixes alone do not return True
        return node.is_end

    def starts_with(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return False
            node = node.children[ch]
        return True`,
  questions: [
    {
      id: 'trie-01',
      title: 'Longest Common Prefix',
      diff: 'Easy',
      xp: 10,
      statement: 'Given an array of strings, find the longest starting prefix shared by every string in the list. If there is no common prefix, return "".',
      example: 'Input: strs = ["flower", "flow", "flight"] -> Output: "fl".',
      why: 'In a Trie containing all words, the longest common prefix is simply the single unbranched path from the root before any split or word end.',
      hints: [
        'Compare characters at position 0, then position 1, then position 2 across all strings.',
        'Stop immediately the first time any string runs out of letters or disagrees with the first string.'
      ],
      brute: {
        desc: 'Start with the entire first word as a candidate prefix and chop off its last letter until every other string starts with it.',
        time: 'O(N * M^2)',
        space: 'O(1)',
        code: `def lcp_brute(strs):
    if not strs:
        return ""
    prefix = strs[0]
    for word in strs[1:]:
        while not word.startswith(prefix):
            prefix = prefix[:-1]
            if not prefix:
                return ""
    return prefix`
      },
      optimal: {
        desc: 'Scan column by column (vertical scanning) from index 0, stopping at the first mismatch or shortest word length — zero extra tree overhead.',
        time: 'O(N * M)',
        space: 'O(1)',
        code: `def longest_common_prefix(strs):
    if not strs:
        return ""

    # Use the first word as our character-by-character reference
    first = strs[0]
    for i in range(len(first)):
        ch = first[i]
        # Check whether every other word matches this exact letter at index i
        for word in strs[1:]:
            if i == len(word) or word[i] != ch:
                # First mismatch ends the shared prefix
                return first[:i]

    # All characters of the first word matched every other word
    return first`
      },
      dryRun: 'strs = ["flower", "flow", "flight"]\ni=0 ("f"): all match\ni=1 ("l"): all match\ni=2 ("o"): "flight"[2] is "i" != "o"\nreturn "flower"[:2] -> "fl"',
      trap: 'Forgetting to check `i == len(word)` before `word[i]`, which causes an IndexError when a later word is shorter than the first word.'
    },
    {
      id: 'trie-02',
      title: 'Implement Trie (Insert & Search)',
      diff: 'Easy',
      xp: 10,
      statement: 'Design a basic dictionary data structure that supports `insert(word)` to add a word and `search(word)` to return True only if that exact word was inserted.',
      example: 'insert("cat"), search("cat") -> True, search("ca") -> False, insert("ca"), search("ca") -> True.',
      why: 'This is the core building block of every Trie problem: turning characters into tree edges with an `is_end` flag.',
      hints: [
        'Each TrieNode only needs two fields: a `children` dictionary and an `is_end` boolean.',
        'Start every operation at `self.root` and walk one character at a time.'
      ],
      brute: {
        desc: 'Store inserted words in a plain list and scan the list on every search call.',
        time: 'O(N * M) search',
        space: 'O(total chars)',
        code: `class WordList:
    def __init__(self):
        self.words = []

    def insert(self, word):
        self.words.append(word)

    def search(self, word):
        return word in self.words`
      },
      optimal: {
        desc: 'Insert and search along character-keyed child dictionaries so lookup takes time proportional ONLY to word length, not total words stored.',
        time: 'O(L) per operation',
        space: 'O(total chars)',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}   # char -> next TrieNode
        self.is_end = False  # marks the final letter of a complete word


class BasicTrie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            # Create missing path nodes one letter at a time
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        # Mark that a valid word ends right here
        node.is_end = True

    def search(self, word):
        node = self.root
        for ch in word:
            # Missing letter means the word was never inserted
            if ch not in node.children:
                return False
            node = node.children[ch]
        # Return True only if a complete word ended here
        return node.is_end`
      },
      dryRun: 'insert("cat"): root -> c -> a -> t(end=True)\nsearch("ca"): walks c -> a, is_end is False -> returns False\nsearch("cat"): walks c -> a -> t, is_end is True -> returns True',
      trap: 'Returning `True` at the end of `search` instead of `node.is_end`, which wrongly reports partial prefixes as full words.'
    },
    {
      id: 'trie-03',
      title: 'Trie Prefix Check (startsWith)',
      diff: 'Easy',
      xp: 10,
      statement: 'Extend your Trie with `starts_with(prefix)`, which returns True if there is ANY previously inserted word that begins with the given prefix.',
      example: 'insert("apple"), starts_with("app") -> True, starts_with("apl") -> False.',
      why: 'Checking whether a prefix exists simply walks down the Trie — if you never hit a missing letter, at least one word continues from there.',
      hints: [
        'Write a tiny private helper `_walk(text)` that returns the ending node (or None if missing).',
        '`starts_with` returns True whenever `_walk(prefix)` is not None — no need to inspect `is_end`!'
      ],
      brute: {
        desc: 'Scan every stored word in a list and call `word.startswith(prefix)`.',
        time: 'O(N * L)',
        space: 'O(total chars)',
        code: `class PrefixList:
    def __init__(self):
        self.words = []

    def insert(self, word):
        self.words.append(word)

    def starts_with(self, prefix):
        for w in self.words:
            if w.startswith(prefix):
                return True
        return False`
      },
      optimal: {
        desc: 'Reuse a shared `_walk` helper so `search` checks `is_end` while `starts_with` only checks that the path exists.',
        time: 'O(L) per operation',
        space: 'O(total chars)',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class PrefixTrie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def _walk(self, text):
        # Follow characters down the tree; return None if the path breaks
        node = self.root
        for ch in text:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node

    def search(self, word):
        # Exact match requires a valid path AND is_end == True
        node = self._walk(word)
        return node is not None and node.is_end

    def starts_with(self, prefix):
        # Prefix match only requires the path to exist
        return self._walk(prefix) is not None`
      },
      dryRun: 'insert("apple")\nstarts_with("app"): _walk("app") stops at p node (not None) -> True\nsearch("app"): p node has is_end=False -> False\nstarts_with("apz"): "z" missing -> None -> False',
      trap: 'Accidentally checking `node.is_end` in `starts_with` — that breaks prefix queries whenever the prefix itself was not inserted as a standalone word.'
    },
    {
      id: 'trie-04',
      title: 'Count Words With a Given Prefix',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of words and a prefix string `pref`, return how many words in the list start with `pref`. When answering many prefix queries on the same dictionary, a Trie makes each query instant.',
      example: 'Input: words = ["pay", "attention", "practice", "attend"], pref = "at" -> Output: 2 ("attention" and "attend").',
      why: 'Storing a `pass_count` counter on every Trie node lets you answer ANY prefix count query in O(len(pref)) time without scanning the dictionary.',
      hints: [
        'Add `self.pass_count = 0` inside `TrieNode`.',
        'Every time `insert(word)` steps onto a child node, increment `node.pass_count += 1`.'
      ],
      brute: {
        desc: 'Loop through every word and increment a counter whenever `word.startswith(pref)` is True.',
        time: 'O(Q * N * L)',
        space: 'O(1)',
        code: `def count_prefix_brute(words, queries):
    answers = []
    for pref in queries:
        count = 0
        for w in words:
            if w.startswith(pref):
                count += 1
        answers.append(count)
    return answers`
      },
      optimal: {
        desc: 'Build a Trie once tracking how many inserted words passed through each node. Each query walks `pref` and returns `node.pass_count`.',
        time: 'O(total chars + sum(len(q)))',
        space: 'O(total chars)',
        code: `class CountNode:
    def __init__(self):
        self.children = {}
        self.pass_count = 0  # how many words pass through this prefix


def count_prefix_queries(words, queries):
    root = CountNode()

    # Step 1: Insert every word and bump pass_count along its path
    for word in words:
        node = root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = CountNode()
            node = node.children[ch]
            node.pass_count += 1

    # Step 2: Answer each query in O(len(prefix)) time
    answers = []
    for pref in queries:
        node = root
        for ch in pref:
            if ch not in node.children:
                node = None
                break
            node = node.children[ch]
        answers.append(0 if node is None else node.pass_count)

    return answers`
      },
      dryRun: 'words=["pay","attention","attend"], queries=["at","pa","z"]\npath a->t has pass_count=2\npath p->a has pass_count=1\n"z" not found -> 0\nreturn [2, 1, 0]',
      trap: 'Incrementing `pass_count` on `self.root` or forgetting to bump it when a node ALREADY existed (you must bump it on every visit, not just on creation!).'
    },
    {
      id: 'trie-05',
      title: 'Longest Word in Dictionary',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of words, find the longest word that can be built one letter at a time by other words in the list (meaning EVERY prefix of length 1..k-1 is also in the list). Break ties by choosing the lexicographically smallest word.',
      example: 'Input: words = ["w","wo","wor","worl","world"] -> Output: "world".',
      why: 'In a Trie, a word can be built one letter at a time if and only if EVERY single node on its path from the root has `is_end == True`.',
      hints: [
        'Insert all words into a Trie first.',
        'Start DFS from root, and ONLY step into a child node if `child.is_end` is True!'
      ],
      brute: {
        desc: 'Put all words in a set; for every word, slice and check all of its prefixes from length 1 up to len - 1.',
        time: 'O(N * L^2)',
        space: 'O(N * L)',
        code: `def longest_word_brute(words):
    word_set = set(words)
    best = ""
    for w in words:
        if len(w) > len(best) or (len(w) == len(best) and w < best):
            if all(w[:k] in word_set for k in range(1, len(w))):
                best = w
    return best`
      },
      optimal: {
        desc: 'Build a Trie and run DFS visiting children in alphabetical order, only descending through nodes marked `is_end == True`.',
        time: 'O(total chars)',
        space: 'O(total chars)',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


def longest_word(words):
    # Step 1: Insert every word into the Trie
    root = TrieNode()
    for word in words:
        node = root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    best = [""]

    # Step 2: Only walk down branches where every prefix is a real word
    def dfs(node, path):
        # Update best if longer (ties favor alphabetically smaller because we sort keys)
        if len(path) > len(best[0]):
            best[0] = "".join(path)

        for ch in sorted(node.children.keys()):
            child = node.children[ch]
            if child.is_end:
                path.append(ch)
                dfs(child, path)
                path.pop()  # backtrack

    dfs(root, [])
    return best[0]`
      },
      dryRun: 'words=["a","ap","app","banana"]\nDFS from root checks "a"(end=True) -> "p"(end=True) -> "p"(end=True), best="app"\nNext checks "b"(end=False) -> skipped immediately!\nreturn "app"',
      trap: 'Forgetting to handle ties alphabetically! Sorting child keys before recursing guarantees the first word of a given length we reach is the smallest.'
    },
    {
      id: 'trie-06',
      title: 'Delete Word From Trie',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Implement `delete(word)` on a Trie so the word is no longer found by `search(word)`, while keeping any other words that share prefixes intact and cleaning up unused branches.',
      example: 'insert("car"), insert("cart"), delete("cart") -> search("cart") is False, search("car") is still True.',
      why: 'Deleting cleanly requires unmarking `is_end` at the target word and pruning child nodes on the way back up ONLY if they have no children and do not end another word.',
      hints: [
        'Use a recursive helper that returns True if the current node can safely be deleted by its parent.',
        'At the end of the word, set `node.is_end = False` and return `len(node.children) == 0`.'
      ],
      brute: {
        desc: 'Remove the word from a plain list of words and rebuild the entire Trie from scratch.',
        time: 'O(total chars)',
        space: 'O(total chars)',
        code: `class RebuildTrie:
    def __init__(self):
        self.words = set()

    def insert(self, word):
        self.words.add(word)

    def delete(self, word):
        self.words.discard(word)

    def search(self, word):
        return word in self.words`
      },
      optimal: {
        desc: 'Walk down recursively to unmark `is_end`, then prune dead leaf branches bottom-up while preserving shared prefixes.',
        time: 'O(L)',
        space: 'O(L) recursion stack',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class DeletableTrie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                return False
            node = node.children[ch]
        return node.is_end

    def delete(self, word):
        def _remove(node, index):
            # Base case: reached the end of the word
            if index == len(word):
                if not node.is_end:
                    return False  # word was not in the Trie
                node.is_end = False
                # Tell parent to remove this node only if no longer words use it
                return len(node.children) == 0

            ch = word[index]
            if ch not in node.children:
                return False

            should_prune = _remove(node.children[ch], index + 1)
            if should_prune:
                del node.children[ch]
                # Keep pruning upward only if this node ends no word and has no children
                return not node.is_end and len(node.children) == 0

            return False

        _remove(self.root, 0)`
      },
      dryRun: 'insert("car"), insert("cart")\ndelete("cart"):\n  at t: is_end=False, children={} -> prune t\n  at r: delete "t", is_end is True -> STOP pruning!\nsearch("cart")->False, search("car")->True',
      trap: 'Deleting the whole branch from the root upward without checking `node.is_end`, which accidentally wipes out shorter words like "car" when deleting "cart"!'
    },
    {
      id: 'trie-07',
      title: 'Lexicographical Word Listing',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of words stored in a Trie, return all words sorted in alphabetical (lexicographical) order using the Trie structure itself.',
      example: 'Input: ["dog", "cat", "apple", "app"] -> Output: ["app", "apple", "cat", "dog"].',
      why: 'A pre-order DFS that visits Trie child edges in sorted character order naturally outputs every stored word in exact alphabetical order.',
      hints: [
        'At each node, if `node.is_end` is True, record the current path BEFORE exploring children (so "app" comes before "apple").',
        'Loop through `sorted(node.children.keys())`, append char, recurse, then pop char.'
      ],
      brute: {
        desc: 'Run Python `sorted()` directly on the input list (works fine for small one-off lists, though a Trie maintains order dynamically across inserts).',
        time: 'O(N * L log N)',
        space: 'O(N * L)',
        code: `def sort_words_brute(words):
    return sorted(words)`
      },
      optimal: {
        desc: 'Insert words into a Trie, then run a pre-order DFS sorting child keys at each node to emit every word in alphabetical order.',
        time: 'O(total chars)',
        space: 'O(total chars)',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


def list_words_sorted(words):
    # Step 1: Build the Trie
    root = TrieNode()
    for word in words:
        node = root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    result = []

    # Step 2: Pre-order DFS visits shorter prefixes first and sorted letters left-to-right
    def dfs(node, path):
        if node.is_end:
            result.append("".join(path))
        for ch in sorted(node.children.keys()):
            path.append(ch)
            dfs(node.children[ch], path)
            path.pop()

    dfs(root, [])
    return result`
      },
      dryRun: 'words=["dog","app","apple"]\nroot children sorted: ["a","d"]\na -> p -> p (end! add "app") -> l -> e (end! add "apple")\nd -> o -> g (end! add "dog")\nreturn ["app","apple","dog"]',
      trap: 'Recording `result.append(...)` AFTER recursing into children instead of before — that puts "apple" ahead of "app", violating alphabetical order.'
    },
    {
      id: 'trie-08',
      title: 'Autocomplete Top Suggestions',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a dictionary of words and a typed prefix, return all words starting with that prefix in alphabetical order (capped at k suggestions).',
      example: 'Input: words = ["car","cart","care","cat","dog"], prefix = "car", k = 2 -> Output: ["car", "care"].',
      why: 'A Trie jumps directly to the node for `prefix` in O(len(prefix)) time and only explores matching words below it, stopping early once k matches are found.',
      hints: [
        'First walk down the Trie to the node matching `prefix`. If missing, return `[]`.',
        'Run alphabetical DFS from that node and return early as soon as `len(results) == k`.'
      ],
      brute: {
        desc: 'Filter the whole word list with `startswith`, sort every match, and slice the first k.',
        time: 'O(N * L + M log M)',
        space: 'O(N)',
        code: `def autocomplete_brute(words, prefix, k):
    matches = [w for w in words if w.startswith(prefix)]
    matches.sort()
    return matches[:k]`
      },
      optimal: {
        desc: 'Walk straight to the prefix node in the Trie and run an early-stopping sorted DFS collecting at most k words.',
        time: 'O(len(prefix) + k * L)',
        space: 'O(total chars)',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


def autocomplete(words, prefix, k):
    # Step 1: Build Trie from dictionary
    root = TrieNode()
    for word in words:
        node = root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    # Step 2: Walk directly to the end of the prefix
    node = root
    for ch in prefix:
        if ch not in node.children:
            return []
        node = node.children[ch]

    # Step 3: Gather up to k words in alphabetical order below this node
    results = []

    def dfs(curr, path):
        if len(results) == k:
            return
        if curr.is_end:
            results.append("".join(path))
        for ch in sorted(curr.children.keys()):
            path.append(ch)
            dfs(curr.children[ch], path)
            path.pop()

    dfs(node, list(prefix))
    return results`
      },
      dryRun: 'prefix="car", k=2\nwalk c->a->r\ndfs at r with path=["c","a","r"]: is_end -> add "car"\nsorted child "e": is_end -> add "care"\nlen(results)==2 -> stop early! return ["car","care"]',
      trap: 'Starting `path` as `[]` instead of `list(prefix)` after walking to the prefix node, which drops the prefix from every suggestion!'
    },
    {
      id: 'trie-09',
      title: 'Replace Words',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of root words (dictionary) and a space-separated sentence, replace every word in the sentence that starts with a dictionary root by the SHORTEST matching root.',
      example: 'Input: dictionary = ["cat","bat","rat"], sentence = "the cattle was rattled by the battery" -> Output: "the cat was rat by the bat".',
      why: 'Walking a word through a Trie of roots stops at the VERY FIRST `is_end == True` node, automatically finding the shortest matching prefix!',
      hints: [
        'Insert all dictionary roots into a Trie.',
        'For each word in the sentence, walk character by character: return the prefix as soon as `node.is_end` is True; if a letter is missing, keep the original word.'
      ],
      brute: {
        desc: 'For each word in the sentence, test every single root in the dictionary and keep the shortest one that matches as a prefix.',
        time: 'O(W * D * L)',
        space: 'O(sentence)',
        code: `def replace_words_brute(dictionary, sentence):
    result = []
    for word in sentence.split():
        best = word
        for root in dictionary:
            if word.startswith(root) and len(root) < len(best):
                best = root
        result.append(best)
    return " ".join(result)`
      },
      optimal: {
        desc: 'Store roots in a Trie; walking each word stops immediately at the first `is_end` marker, guaranteeing the shortest root.',
        time: 'O(total chars in dictionary + sentence)',
        space: 'O(total chars in dictionary)',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


def replace_words(dictionary, sentence):
    # Step 1: Insert every root word into the Trie
    root_node = TrieNode()
    for root in dictionary:
        node = root_node
        for ch in root:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def find_shortest_root(word):
        node = root_node
        for i, ch in enumerate(word):
            # If the path breaks, no root matches this word
            if ch not in node.children:
                return word
            node = node.children[ch]
            # First end marker encountered is guaranteed to be the shortest root
            if node.is_end:
                return word[:i + 1]
        return word

    # Step 2: Replace every word in the sentence and join with spaces
    return " ".join(find_shortest_root(w) for w in sentence.split())`
      },
      dryRun: 'dict=["a","ab"], word="abc"\ni=0 ("a"): node.is_end is True -> immediately return "a"!\nword="xyz": "x" not in root -> return "xyz"',
      trap: 'Walking past the first `is_end == True` node — the problem explicitly asks for the SHORTEST root, so stop immediately on the first match.'
    },
    {
      id: 'trie-10',
      title: 'Design Add and Search Words',
      diff: 'Medium',
      xp: 25,
      statement: 'Design a word dictionary with `add_word(word)` and `search(pattern)`. The search pattern may contain dots `"."`, where each dot can match ANY single letter.',
      example: 'add_word("bad"), add_word("dad"), search(".ad") -> True, search("b..") -> True, search("b.x") -> False.',
      why: 'Normal letters walk a single edge in the Trie, while a wildcard `"."` simply branches DFS across all children at that node.',
      hints: [
        'Write a recursive DFS helper `dfs(index, node)`.',
        'If `pattern[index] == "."`, try every child in `node.children.values()` and return True if any branch succeeds.'
      ],
      brute: {
        desc: 'Store words in a list and compare the query pattern character-by-character against every word of the same length.',
        time: 'O(N * L) per search',
        space: 'O(total chars)',
        code: `class WildcardList:
    def __init__(self):
        self.words = []

    def add_word(self, word):
        self.words.append(word)

    def search(self, pattern):
        for w in self.words:
            if len(w) != len(pattern):
                continue
            if all(p == "." or p == c for p, c in zip(pattern, w)):
                return True
        return False`
      },
      optimal: {
        desc: 'Use a Trie where regular characters jump directly to one child and `"."` explores all child branches recursively.',
        time: 'O(L) without dots; up to O(26^d * L) with d dots',
        space: 'O(total chars)',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class WordDictionary:
    def __init__(self):
        self.root = TrieNode()

    def add_word(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, pattern):
        def dfs(index, node):
            # Reached end of pattern: succeed only if a word ends at this node
            if index == len(pattern):
                return node.is_end

            ch = pattern[index]
            if ch == ".":
                # Wildcard matches any existing child letter
                for child in node.children.values():
                    if dfs(index + 1, child):
                        return True
                return False

            # Regular letter must exist directly in children
            if ch not in node.children:
                return False
            return dfs(index + 1, node.children[ch])

        return dfs(0, self.root)`
      },
      dryRun: 'dict has "bad", search(".ad")\nindex=0 ("."): tries child "b"\nindex=1 ("a"): matches "a"\nindex=2 ("d"): matches "d"\nindex=3 == len: is_end is True -> return True',
      trap: 'Returning `False` too early inside the `"."` loop on the first child that fails instead of checking ALL remaining children first!'
    },
    {
      id: 'trie-11',
      title: 'Map Sum Pairs',
      diff: 'Medium',
      xp: 25,
      statement: 'Design a MapSum structure with two operations: `insert(key, val)` (which inserts or OVERWRITES the value of `key`), and `sum(prefix)` which returns the sum of values of all keys starting with `prefix`.',
      example: 'insert("apple", 3), sum("ap") -> 3, insert("app", 2), sum("ap") -> 5, insert("apple", 2), sum("ap") -> 4.',
      why: 'By remembering each key previous value in a hash map, we compute the `delta = val - old_val` and add `delta` to every Trie node along that key path.',
      hints: [
        'Be careful with overwrites! If `"apple"` changes from 3 to 2, the prefix `"ap"` should decrease by 1 (delta = 2 - 3 = -1).',
        'Store `self.scores = {}` alongside the Trie root to look up each key old value in O(1).'
      ],
      brute: {
        desc: 'Store keys and values in a plain dict; on each `sum(prefix)`, loop over all keys and add up matching ones.',
        time: 'O(N * L) per sum',
        space: 'O(total chars)',
        code: `class MapSumBrute:
    def __init__(self):
        self.data = {}

    def insert(self, key, val):
        self.data[key] = val

    def sum(self, prefix):
        return sum(v for k, v in self.data.items() if k.startswith(prefix))`
      },
      optimal: {
        desc: 'Keep a hash map for overwrite deltas and store a running `total` at every Trie node so `sum(prefix)` is O(len(prefix)).',
        time: 'O(L) for both insert and sum',
        space: 'O(total chars)',
        code: `class SumNode:
    def __init__(self):
        self.children = {}
        self.total = 0  # running sum of all keys passing through this node


class MapSum:
    def __init__(self):
        self.root = SumNode()
        self.scores = {}  # remembers each key's latest value for overwrites

    def insert(self, key, val):
        # Compute how much the value changed from its previous value
        delta = val - self.scores.get(key, 0)
        self.scores[key] = val

        # Update every prefix node along the key's path by delta
        node = self.root
        for ch in key:
            if ch not in node.children:
                node.children[ch] = SumNode()
            node = node.children[ch]
            node.total += delta

    def sum(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return 0
            node = node.children[ch]
        return node.total`
      },
      dryRun: 'insert("apple", 3): delta=3, nodes a..e all += 3\ninsert("apple", 2): delta=2-3=-1, nodes a..e all += -1 (now 2)\nsum("ap"): returns node("p").total -> 2',
      trap: 'Adding `val` blindly on overwrite instead of `delta = val - old_val`, which double-counts old values!'
    },
    {
      id: 'trie-12',
      title: 'Search Suggestions System',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of product names and a `searchWord`, after each character of `searchWord` is typed, return up to 3 lexicographically smallest product names that start with the prefix typed so far.',
      example: 'products=["mobile","mouse","moneypot","monitor","mousepad"], searchWord="mo" -> [["mobile","moneypot","monitor"], ["mobile","moneypot","monitor"]].',
      why: 'Sorting products once and attaching up to 3 suggestions at each Trie node makes every keystroke return its top 3 matches in O(1)!',
      hints: [
        'Sort `products` alphabetically FIRST before inserting into the Trie.',
        'At every Trie node visited during insertion, append the word to `node.top` only if `len(node.top) < 3`.'
      ],
      brute: {
        desc: 'For every prefix of `searchWord`, scan all products, filter matching ones, sort them, and take the first 3.',
        time: 'O(len(search) * N * L log N)',
        space: 'O(N)',
        code: `def suggested_products_brute(products, search_word):
    result = []
    prefix = ""
    for ch in search_word:
        prefix += ch
        matches = sorted(p for p in products if p.startswith(prefix))
        result.append(matches[:3])
    return result`
      },
      optimal: {
        desc: 'Sort products once, insert them into a Trie storing at most 3 names per node, then walk `searchWord` collecting each node `top` list.',
        time: 'O(N log N * L + len(search_word))',
        space: 'O(total chars)',
        code: `class SuggestNode:
    def __init__(self):
        self.children = {}
        self.top = []  # stores up to 3 smallest words passing through here


def suggested_products(products, search_word):
    # Step 1: Sorting first guarantees words arrive at each node in alphabetical order
    products.sort()
    root = SuggestNode()

    # Step 2: Insert products and cache up to 3 suggestions per node
    for word in products:
        node = root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = SuggestNode()
            node = node.children[ch]
            if len(node.top) < 3:
                node.top.append(word)

    # Step 3: Walk the typed searchWord one keystroke at a time
    result = []
    node = root
    for ch in search_word:
        if node is not None and ch in node.children:
            node = node.children[ch]
            result.append(node.top)
        else:
            # Once a prefix misses, every longer prefix also returns []
            node = None
            result.append([])

    return result`
      },
      dryRun: 'sorted=["mobile","moneypot","monitor","mouse"]\nnode "m".top = ["mobile","moneypot","monitor"] (capped at 3!)\nnode "o".top = ["mobile","moneypot","monitor"]\nsearch "mo" -> returns both lists directly',
      trap: 'Forgetting to set `node = None` after a missing character — otherwise the next letter in `searchWord` could wrongly resume matching from the previous node!'
    }
  ]
};
