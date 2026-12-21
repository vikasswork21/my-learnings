window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['hashing'] = {
  slug: 'hashing',
  icon: '🗂️',
  name: 'Hashing & Frequency Maps',
  plain: 'A hash map (Python dictionary) or hash set lets you store and look up items almost instantly by name or value—no scanning from the start every time. Frequency maps just use a dictionary to count how many times each item shows up.',
  analogy: 'Think of a labeled coat check room with numbered hooks instead of one giant pile of jackets. When someone asks "is my coat here?" or "how many red coats do we have?", you check the label straight away instead of digging through every jacket.',
  triggers: 'duplicate, unique, frequency, count occurrences, anagram, pair sums to target, group by, seen before, most common, missing number',
  toolbox: 'seen = set() | x in seen (fast O(1) lookup) | counts = {} | counts[x] = counts.get(x, 0) + 1 | for k, v in counts.items() | tuple(list) as dict key',
  trap: 'Trying to use a Python list as a dictionary key (TypeError: unhashable type: list) because lists can change. Convert lists to a tuple() or string first when you need a key.',
  template: `def count_frequencies(items):
    # Dictionary mapping each item to how many times it appears
    counts = {}

    for item in items:
        # Look up current count (default 0 if unseen), then add 1
        counts[item] = counts.get(item, 0) + 1

    return counts


def has_duplicate(items):
    seen = set()
    for item in items:
        if item in seen:
            return True
        seen.add(item)
    return False`,
  questions: [
    {
      id: 'hash-01',
      title: 'Contains Duplicate',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of numbers, return True if any number appears at least twice, and return False if every number is unique.',
      example: 'Input: [1, 2, 3, 1] -> Output: True (1 appears twice)',
      why: 'A set remembers what you have already walked past and checks membership in instant O(1) average time.',
      hints: [
        'As you read each number from left to right, how can you instantly check if you already saw it?',
        'Keep a set called seen; if value in seen return True, otherwise seen.add(value).'
      ],
      brute: {
        desc: 'Compare every number with every other number using two nested loops.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def contains_duplicate_brute(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False`
      },
      optimal: {
        desc: 'Store visited numbers in a set and stop the moment you see a repeat.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def contains_duplicate(nums):
    # Remember every unique number we have checked so far
    seen = set()

    for value in nums:
        # If it is already in our set, we found a duplicate
        if value in seen:
            return True
        # Otherwise save it for future checks
        seen.add(value)

    # Made it through the whole list with no repeats
    return False`
      },
      dryRun: `nums = [1, 2, 3, 1], seen = {}
value = 1 -> not in seen -> seen = {1}
value = 2 -> not in seen -> seen = {1, 2}
value = 3 -> not in seen -> seen = {1, 2, 3}
value = 1 -> IN seen! -> return True`,
      trap: 'Checking `if value in seen_list:` using a Python list instead of a set! Checking membership in a list scans the whole list every step, quietly making your code O(n^2).'
    },
    {
      id: 'hash-02',
      title: 'Count Word Frequencies',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a list of words, return a dictionary showing how many times each word appears in the list.',
      example: 'Input: ["cat", "dog", "cat", "bird", "cat"] -> Output: {"cat": 3, "dog": 1, "bird": 1}',
      why: 'Building a frequency dictionary is the single most reusable building block in all of hashing.',
      hints: [
        'For each word, either start its count at 1 or add 1 to its existing count.',
        'counts.get(word, 0) + 1 handles both new words and already-seen words in one clean line.'
      ],
      brute: {
        desc: 'For each word, call words.count(word), which re-scans the whole list every time.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def count_words_brute(words):
    counts = {}
    for word in words:
        counts[word] = words.count(word)
    return counts`
      },
      optimal: {
        desc: 'Walk through the list once and increment each word\'s tally inside a dictionary.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def count_words(words):
    # Dictionary to hold word -> number of appearances
    counts = {}

    for word in words:
        # Grab existing count (or 0 if first time seeing this word), then add 1
        counts[word] = counts.get(word, 0) + 1

    return counts`
      },
      dryRun: `words = ["cat", "dog", "cat", "bird", "cat"], counts = {}
"cat"  -> counts["cat"] = 0 + 1 = 1
"dog"  -> counts["dog"] = 0 + 1 = 1
"cat"  -> counts["cat"] = 1 + 1 = 2
"bird" -> counts["bird"] = 0 + 1 = 1
"cat"  -> counts["cat"] = 2 + 1 = 3`,
      trap: 'Writing counts[word] += 1 without first checking if word exists causes a KeyError the very first time a new word appears.'
    },
    {
      id: 'hash-03',
      title: 'Jewels and Stones',
      diff: 'Easy',
      xp: 10,
      statement: 'You have a string jewels listing stone types that are precious (case-sensitive: "a" and "A" are different), and a string stones representing all stones you own. Count how many of your stones are jewels.',
      example: 'Input: jewels = "aA", stones = "aAAbbbb" -> Output: 3 ("a", "A", "A")',
      why: 'Turning the jewels string into a set lets you test every stone in instant time.',
      hints: [
        'Instead of searching the jewels string again for every stone, put jewels into a fast lookup box.',
        'Create jewel_set = set(jewels), then count every stone where stone in jewel_set.'
      ],
      brute: {
        desc: 'For every stone you own, loop through the jewels string to see if it matches.',
        time: 'O(j * s)',
        space: 'O(1)',
        code: `def count_jewels_brute(jewels, stones):
    count = 0
    for stone in stones:
        for jewel in jewels:
            if stone == jewel:
                count += 1
                break
    return count`
      },
      optimal: {
        desc: 'Convert jewels to a set once, then scan stones once counting matches.',
        time: 'O(j + s)',
        space: 'O(j)',
        code: `def count_jewels(jewels, stones):
    # Put all jewel characters in a set for instant O(1) checking
    jewel_set = set(jewels)
    total = 0

    for stone in stones:
        # Check if this stone is a precious jewel
        if stone in jewel_set:
            total += 1

    return total`
      },
      dryRun: `jewels = "aA" -> jewel_set = {"a", "A"}
stones = "aAAbbbb", total = 0
'a' in set -> total = 1
'A' in set -> total = 2
'A' in set -> total = 3
'b','b','b','b' not in set -> return 3`,
      trap: 'Accidentally lowercasing the strings when the problem says uppercase and lowercase letters represent different stones.'
    },
    {
      id: 'hash-04',
      title: 'Find the Single Number',
      diff: 'Easy',
      xp: 10,
      statement: 'Every number in a list appears twice except for one lucky number that appears only once. Find and return that single number.',
      example: 'Input: [4, 1, 2, 1, 2] -> Output: 4',
      why: 'A frequency map immediately reveals which number has a count of 1 (and is much easier to read than clever bit tricks when learning).',
      hints: [
        'Count how many times each number shows up using a dictionary.',
        'Then loop over counts.items() and return the key whose count is 1.'
      ],
      brute: {
        desc: 'For each number, scan the entire list again to count how often it appears.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def single_number_brute(nums):
    for value in nums:
        occurrences = 0
        for other in nums:
            if other == value:
                occurrences += 1
        if occurrences == 1:
            return value
    return None`
      },
      optimal: {
        desc: 'Use a frequency dictionary to count each number in one pass, then return the one with count 1.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def single_number(nums):
    # Count how many times each number appears
    counts = {}
    for value in nums:
        counts[value] = counts.get(value, 0) + 1

    # Return whichever number appeared exactly once
    for value, freq in counts.items():
        if freq == 1:
            return value

    return None`
      },
      dryRun: `nums = [4, 1, 2, 1, 2]
counts = {4: 1, 1: 2, 2: 2}
Check items: (4, 1) -> freq is 1 -> return 4`,
      trap: 'Tip: Once you are comfortable with this hash map solution, you can also explore XOR (a ^ a = 0) to get O(1) space—but never skip understanding the clear frequency map first.'
    },
    {
      id: 'hash-05',
      title: 'Two Sum',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of numbers and a target sum, return the indices [i, j] of two different numbers that add up to the target. You may assume exactly one valid answer exists.',
      example: 'Input: nums = [2, 7, 11, 15], target = 9 -> Output: [0, 1] (2 + 7 = 9)',
      why: 'Instead of searching forward for a partner number, a dictionary lets you ask "have I already seen target - current?" instantly.',
      hints: [
        'If you are looking at number 7 and the target is 9, you only need to know if 2 appeared earlier (and at what index).',
        'Store each number mapped to its index: seen[value] = i, AFTER checking if (target - value) is already in seen.'
      ],
      brute: {
        desc: 'Try every pair of indices (i, j) with nested loops until their sum equals target.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def two_sum_brute(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`
      },
      optimal: {
        desc: 'Keep a dictionary of value -> index as you walk through the list and check for the needed partner.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def two_sum(nums, target):
    # Map each visited number to its index in nums
    seen = {}

    for i, value in enumerate(nums):
        # Compute the partner number needed to hit target
        partner = target - value

        # Check if we already saw that partner earlier
        if partner in seen:
            return [seen[partner], i]

        # Otherwise remember this number and its index
        seen[value] = i

    return []`
      },
      dryRun: `nums = [2, 7, 11, 15], target = 9, seen = {}
i = 0, value = 2 -> partner = 7 (not in seen) -> seen = {2: 0}
i = 1, value = 7 -> partner = 2 (IN seen at index 0!) -> return [0, 1]`,
      trap: 'Storing seen[value] = i BEFORE checking for partner can accidentally reuse the exact same element twice (e.g., nums = [3, 2, 4], target = 6 returning [0, 0]).'
    },
    {
      id: 'hash-06',
      title: 'Valid Anagram',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Two strings are anagrams if they contain the exact same characters with the exact same counts (just rearranged). Given strings s and t, return True if they are anagrams.',
      example: 'Input: s = "listen", t = "silent" -> Output: True',
      why: 'Comparing character frequency maps tells you instantly if both strings have identical letter counts.',
      hints: [
        'First quick check: can two strings of different lengths ever be anagrams?',
        'Build a count dictionary for s (add 1 per letter), then subtract 1 per letter of t—if any count hits negative or stays non-zero, return False.'
      ],
      brute: {
        desc: 'Sort both strings alphabetically and check if the sorted results match.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def is_anagram_brute(s, t):
    return sorted(s) == sorted(t)`
      },
      optimal: {
        desc: 'Use one frequency dictionary: add counts from s, subtract counts from t, and ensure nothing runs below zero.',
        time: 'O(n)',
        space: 'O(k)',
        code: `def is_anagram(s, t):
    # Different lengths can never be anagrams
    if len(s) != len(t):
        return False

    # Count every letter in the first string
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1

    # Cancel out each letter using the second string
    for ch in t:
        if counts.get(ch, 0) == 0:
            # Either ch was missing or t has more copies than s
            return False
        counts[ch] -= 1

    return True`
      },
      dryRun: `s = "listen", t = "silent"
after s: counts = {l:1, i:1, s:1, t:1, e:1, n:1}
t: 's'->0, 'i'->0, 'l'->0, 'e'->0, 'n'->0, 't'->0
all canceled cleanly -> return True`,
      trap: 'Comparing set(s) == set(t) fails on duplicates like "aab" vs "abb" because sets throw away the letter counts!'
    },
    {
      id: 'hash-07',
      title: 'First Unique Character in a String',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a string s, find the index of the first character that appears only once in the entire string. Return -1 if every character repeats.',
      example: 'Input: "loveleetcode" -> Output: 2 ("v" is the first letter with count 1)',
      why: 'Two quick passes (count first, then scan for the first count of 1) beat nested loops easily.',
      hints: [
        'You cannot know if a character is unique until you have seen the rest of the string.',
        'Pass 1: build a frequency dictionary. Pass 2: walk through s with enumerate(s) and return the first index with counts[ch] == 1.'
      ],
      brute: {
        desc: 'For each character, check the whole string to see if it shows up anywhere else.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def first_uniq_char_brute(s):
    for i in range(len(s)):
        if s.count(s[i]) == 1:
            return i
    return -1`
      },
      optimal: {
        desc: 'Count every character in pass 1, then find the earliest character with count 1 in pass 2.',
        time: 'O(n)',
        space: 'O(k)',
        code: `def first_uniq_char(s):
    # Pass 1: count how many times each character appears
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1

    # Pass 2: walk in original order and return the first single
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i

    return -1`
      },
      dryRun: `s = "loveleetcode"
Pass 1: counts = {l:2, o:2, v:1, e:4, t:1, c:1, d:1}
Pass 2:
i=0 'l': count 2
i=1 'o': count 2
i=2 'v': count 1 -> return 2`,
      trap: 'Checking only adjacent characters misses repeats farther down the string (like the second "l" and "o" in "loveleetcode").'
    },
    {
      id: 'hash-08',
      title: 'Intersection of Two Arrays',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given two lists of numbers, return a list of the unique numbers that appear in BOTH lists (in any order).',
      example: 'Input: [1, 2, 2, 1] and [2, 2, 3] -> Output: [2]',
      why: 'Sets both eliminate duplicates and give you instant membership checks across the two lists.',
      hints: [
        'Turn the first list into a set so lookups are instant.',
        'Collect matches in a second set (or use set1 & set2) so duplicates never sneak into the output.'
      ],
      brute: {
        desc: 'Loop through the first list and check if each item is in the second list and not yet added to result.',
        time: 'O(n * m)',
        space: 'O(min(n, m))',
        code: `def intersection_brute(nums1, nums2):
    result = []
    for value in nums1:
        if value in nums2 and value not in result:
            result.append(value)
    return result`
      },
      optimal: {
        desc: 'Convert both lists into sets and collect elements shared by both.',
        time: 'O(n + m)',
        space: 'O(n + m)',
        code: `def intersection(nums1, nums2):
    # Convert the first list to a set for instant O(1) lookups
    set1 = set(nums1)
    # Use a set for shared values so duplicates are automatically skipped
    shared = set()

    for value in nums2:
        if value in set1:
            shared.add(value)

    return list(shared)`
      },
      dryRun: `nums1 = [1, 2, 2, 1] -> set1 = {1, 2}
nums2 = [2, 2, 3], shared = {}
value = 2 -> in set1 -> shared = {2}
value = 2 -> in set1 -> shared = {2}
value = 3 -> not in set1
return [2]`,
      trap: 'Forgetting to deduplicate the answer (e.g., returning [2, 2] instead of [2]). Storing matches in a set keeps every shared item unique.'
    },
    {
      id: 'hash-09',
      title: 'Group Anagrams',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of words, group together all words that are anagrams of each other and return a list of those groups.',
      example: 'Input: ["eat", "tea", "tan", "ate", "nat", "bat"] -> Output: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]',
      why: 'Every group of anagrams shares the exact same "signature" (its sorted letters), which makes a perfect dictionary key.',
      hints: [
        'What do "eat", "tea", and "ate" all turn into when you sort their letters?',
        'Use key = "".join(sorted(word)) in a dictionary that maps signature -> list of words.'
      ],
      brute: {
        desc: 'For each word, compare it against the first word of every existing group by sorting both each time.',
        time: 'O(n * g * k log k)',
        space: 'O(n * k)',
        code: `def group_anagrams_brute(words):
    groups = []
    for word in words:
        placed = False
        for group in groups:
            if sorted(word) == sorted(group[0]):
                group.append(word)
                placed = True
                break
        if not placed:
            groups.append([word])
    return groups`
      },
      optimal: {
        desc: 'Compute a canonical key (sorted letters string) for each word and bucket words by that key in a dictionary.',
        time: 'O(n * k log k)',
        space: 'O(n * k)',
        code: `def group_anagrams(words):
    # Map each sorted-letter signature to its bucket of matching words
    buckets = {}

    for word in words:
        # Anagrams always produce the exact same sorted string
        signature = "".join(sorted(word))

        # Create a new bucket if we have not seen this signature yet
        if signature not in buckets:
            buckets[signature] = []

        # Drop the original word into its matching bucket
        buckets[signature].append(word)

    return list(buckets.values())`
      },
      dryRun: `words = ["eat", "tea", "tan", "ate", "nat", "bat"]
"eat" -> "aet": ["eat"]
"tea" -> "aet": ["eat", "tea"]
"tan" -> "ant": ["tan"]
"ate" -> "aet": ["eat", "tea", "ate"]
"nat" -> "ant": ["tan", "nat"]
"bat" -> "abt": ["bat"]`,
      trap: 'Trying to use sorted(word) directly as a dict key raises TypeError because sorted() returns a list. Join it with "".join(sorted(word)) or wrap it in tuple().'
    },
    {
      id: 'hash-10',
      title: 'Top K Frequent Elements',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of integers and a number k, return the k numbers that appear most frequently (in any order).',
      example: 'Input: nums = [1, 1, 1, 2, 2, 3], k = 2 -> Output: [1, 2] (1 appears 3 times, 2 appears 2 times)',
      why: 'Once you count frequencies with a hash map, bucket sorting by frequency grabs the top k in pure O(n) time.',
      hints: [
        'Can a number appear more than len(nums) times?',
        'Create a list of buckets indexed by frequency (0 to len(nums)), then walk backwards from the highest bucket until you collect k items.'
      ],
      brute: {
        desc: 'Count frequencies in a dictionary, then sort all unique items by their count descending.',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def top_k_frequent_brute(nums, k):
    counts = {}
    for value in nums:
        counts[value] = counts.get(value, 0) + 1
    ranked = sorted(counts.items(), key=lambda pair: pair[1], reverse=True)
    return [pair[0] for pair in ranked[:k]]`
      },
      optimal: {
        desc: 'Count frequencies, drop each number into buckets[freq], and walk from highest frequency down until k items are collected.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def top_k_frequent(nums, k):
    # Step 1: count how many times each number appears
    counts = {}
    for value in nums:
        counts[value] = counts.get(value, 0) + 1

    # Step 2: create buckets indexed by frequency (max possible is len(nums))
    buckets = [[] for _ in range(len(nums) + 1)]
    for value, freq in counts.items():
        buckets[freq].append(value)

    # Step 3: walk from highest frequency down and collect k numbers
    result = []
    for freq in range(len(buckets) - 1, 0, -1):
        for value in buckets[freq]:
            result.append(value)
            if len(result) == k:
                return result

    return result`
      },
      dryRun: `nums = [1, 1, 1, 2, 2, 3], k = 2
counts = {1: 3, 2: 2, 3: 1}
buckets = [[], [3], [2], [1], [], [], []]
Walk backwards: freq 3 -> add 1; freq 2 -> add 2 (len == 2, stop)
return [1, 2]`,
      trap: 'Creating buckets with `[[]] * (len(nums) + 1)` makes every slot share the SAME inner list! Always use `[[] for _ in range(len(nums) + 1)]`.'
    },
    {
      id: 'hash-11',
      title: 'Longest Consecutive Sequence',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an unsorted list of integers, find the length of the longest run of consecutive numbers (like 1, 2, 3, 4). Try to solve it in O(n) time without sorting.',
      example: 'Input: [100, 4, 200, 1, 3, 2] -> Output: 4 (the run 1, 2, 3, 4 has length 4)',
      why: 'Putting all numbers in a set lets you only START counting at the true beginning of each run (when num - 1 is missing).',
      hints: [
        'How do you know if a number is the START of a consecutive streak instead of the middle of one?',
        'Only count forward (num, num+1, num+2, ...) when (num - 1) is NOT in num_set.'
      ],
      brute: {
        desc: 'Sort the array first, then scan through counting adjacent numbers that differ by 1 (skipping duplicates).',
        time: 'O(n log n)',
        space: 'O(n)',
        code: `def longest_consecutive_brute(nums):
    if not nums:
        return 0
    sorted_nums = sorted(set(nums))
    best = 1
    streak = 1
    for i in range(1, len(sorted_nums)):
        if sorted_nums[i] == sorted_nums[i - 1] + 1:
            streak += 1
            best = max(best, streak)
        else:
            streak = 1
    return best`
      },
      optimal: {
        desc: 'Dump numbers into a set, and only start measuring a streak from numbers that have no left neighbor (num - 1 not in set).',
        time: 'O(n)',
        space: 'O(n)',
        code: `def longest_consecutive(nums):
    # Put all unique numbers into a set for instant O(1) lookups
    num_set = set(nums)
    best = 0

    for num in num_set:
        # Only start counting if num is the very start of a streak
        if (num - 1) not in num_set:
            current = num
            streak = 1

            # Walk forward as long as the next consecutive integer exists
            while (current + 1) in num_set:
                current += 1
                streak += 1

            best = max(best, streak)

    return best`
      },
      dryRun: `nums = [100, 4, 200, 1, 3, 2], num_set = {1, 2, 3, 4, 100, 200}
100: 99 missing -> streak = 1
4: 3 exists -> skip
200: 199 missing -> streak = 1
1: 0 missing -> 1, 2, 3, 4 -> streak = 4 (best = 4)
3: 2 exists -> skip
2: 1 exists -> skip`,
      trap: 'Skipping the `if (num - 1) not in num_set:` check causes you to re-walk the same streak from every number inside it, turning O(n) into O(n^2).'
    },
    {
      id: 'hash-12',
      title: 'Sort Characters By Frequency',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a string, rearrange its characters so that the most frequent characters appear first. All copies of the same character should stay grouped together.',
      example: 'Input: "tree" -> Output: "eert" (or "eetr", since "e" appears twice)',
      why: 'Pairing a character frequency map with frequency buckets builds the sorted string linearly without calling sort.',
      hints: [
        'First count how many times each character shows up.',
        'Group characters by their count in buckets, then read from the highest bucket down repeating each character `freq` times.'
      ],
      brute: {
        desc: 'Count characters, then sort the unique characters by descending frequency and rebuild the string.',
        time: 'O(n + k log k)',
        space: 'O(n)',
        code: `def frequency_sort_brute(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    ranked = sorted(counts.items(), key=lambda pair: pair[1], reverse=True)
    parts = [ch * freq for ch, freq in ranked]
    return "".join(parts)`
      },
      optimal: {
        desc: 'Use a frequency dictionary and bucket characters by count so we never need to sort at all.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def frequency_sort(s):
    # Step 1: count each character
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1

    # Step 2: place each character into the bucket matching its frequency
    buckets = [[] for _ in range(len(s) + 1)]
    for ch, freq in counts.items():
        buckets[freq].append(ch)

    # Step 3: build answer parts from highest frequency down
    parts = []
    for freq in range(len(buckets) - 1, 0, -1):
        for ch in buckets[freq]:
            parts.append(ch * freq)

    return "".join(parts)`
      },
      dryRun: `s = "tree"
counts = {'t': 1, 'r': 1, 'e': 2}
buckets = [[], ['t', 'r'], ['e'], [], []]
freq 2: parts = ["ee"]
freq 1: parts = ["ee", "t", "r"]
return "eetr"`,
      trap: 'Building the string with `ans += ch` inside a loop repeatedly copies the whole string in memory. Collecting pieces in a list and calling `"".join(parts)` at the end is much faster and cleaner.'
    }
  ]
};
