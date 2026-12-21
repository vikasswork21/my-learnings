window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['strings'] = {
  slug: 'strings',
  icon: '🔤',
  name: 'Strings & Palindromes',
  plain: 'Strings behave like read-only lists of characters. A palindrome reads the exact same forwards and backwards (like "racecar" or "level"), and most string tricks either compare characters from both ends or expand outward from a center.',
  analogy: 'Imagine holding a word up to a mirror. Checking a palindrome means checking that the first letter matches the last, the second matches the second-to-last, and so on until you meet in the middle.',
  triggers: 'palindrome, reverse words, prefix, vowels, replace characters, expand from center, compression, repeating character, case-insensitive, alphanumeric',
  toolbox: 's.lower() | ch.isalnum() | s.split() | " ".join(parts) | s[::-1] = reversed copy | list(s) = editable copy | ord(ch) - ord("a")',
  trap: 'Python strings are immutable (you cannot write `s[0] = "A"`). Whenever you need to swap or edit characters, convert to a list with `chars = list(s)` or collect pieces in a list and finish with `"".join(parts)`.',
  template: `def is_palindrome_clean(s):
    left = 0
    right = len(s) - 1

    while left < right:
        # Skip non-letters/digits from both sides if needed
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1

        if s[left].lower() != s[right].lower():
            return False

        left += 1
        right -= 1

    return True`,
  questions: [
    {
      id: 'str-01',
      title: 'Reverse a String',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a string s, return a new string with its characters in reverse order without using slice shortcut `s[::-1]`.',
      example: 'Input: "hello" -> Output: "olleh"',
      why: 'Because strings cannot be modified directly in Python, building a list of characters from back to front avoids slow repeated string concatenation.',
      hints: [
        'Loop backwards using range(len(s) - 1, -1, -1).',
        'Append each character to a list called chars, then return "".join(chars).'
      ],
      brute: {
        desc: 'Keep adding each character to the front of a string (copies the whole string every iteration).',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def reverse_string_brute(s):
    result = ""
    for ch in s:
        result = ch + result
    return result`
      },
      optimal: {
        desc: 'Collect characters in reverse order inside a list and join them once at the end.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def reverse_string(s):
    # Collect characters from back to front in a list
    chars = []

    for i in range(len(s) - 1, -1, -1):
        chars.append(s[i])

    # Join once at the end for O(n) total time
    return "".join(chars)`
      },
      dryRun: `s = "hello", chars = []
i=4: 'o' -> ['o']
i=3: 'l' -> ['o', 'l']
i=2: 'l' -> ['o', 'l', 'l']
i=1: 'e' -> ['o', 'l', 'l', 'e']
i=0: 'h' -> ['o', 'l', 'l', 'e', 'h']
return "olleh"`,
      trap: 'Writing `result = ch + result` inside a loop rebuilds a brand-new string every single step. Always collect in a list and finish with `"".join(...)`.'
    },
    {
      id: 'str-02',
      title: 'Count Vowels in a String',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a string s (may contain uppercase, lowercase, spaces, and punctuation), count how many vowels (a, e, i, o, u) it contains.',
      example: 'Input: "Hello World!" -> Output: 3 ("e", "o", "o")',
      why: 'Storing the target vowels in a set and normalizing case with `.lower()` makes string filtering clean and readable.',
      hints: [
        'Don\'t forget uppercase vowels like "A", "E", "I", "O", "U"!',
        'Put vowels = set("aeiou") and check `if ch.lower() in vowels:` for each character.'
      ],
      brute: {
        desc: 'Write a long chain of `or` checks comparing every character against all 10 uppercase and lowercase vowels.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def count_vowels_brute(s):
    count = 0
    for ch in s:
        if ch == 'a' or ch == 'e' or ch == 'i' or ch == 'o' or ch == 'u' or ch == 'A' or ch == 'E' or ch == 'I' or ch == 'O' or ch == 'U':
            count += 1
    return count`
      },
      optimal: {
        desc: 'Lowercase each character and check membership in a tiny vowel set.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def count_vowels(s):
    # Tiny constant-size set of lowercase vowels
    vowels = set("aeiou")
    count = 0

    for ch in s:
        # Lowercase so 'A' matches 'a' cleanly
        if ch.lower() in vowels:
            count += 1

    return count`
      },
      dryRun: `s = "Hello World!", vowels = {'a','e','i','o','u'}
'H'->'h' no | 'e' YES (1) | 'l','l' no | 'o' YES (2)
' ','W' no | 'o' YES (3) | 'r','l','d','!' no
return 3`,
      trap: 'Forgetting uppercase vowels means "Apple" returns 1 instead of 2. Always normalize with `.lower()` when a check is case-insensitive.'
    },
    {
      id: 'str-03',
      title: 'Check Exact Palindrome',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a word s, return True if it reads the exact same forwards and backwards (case-sensitive), and False otherwise.',
      example: 'Input: "racecar" -> Output: True | Input: "hello" -> Output: False',
      why: 'Comparing characters from opposite ends uses zero extra memory and stops immediately on the very first mismatch.',
      hints: [
        'Compare the first and last letters, then step both pointers inward.',
        'If s[left] != s[right] at any moment, return False right away.'
      ],
      brute: {
        desc: 'Create a reversed copy of the whole string and compare it to the original.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def is_exact_palindrome_brute(s):
    return s == s[::-1]`
      },
      optimal: {
        desc: 'Walk left and right pointers toward the middle with O(1) extra space and early exit.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def is_exact_palindrome(s):
    left = 0
    right = len(s) - 1

    # Compare mirror-image letters heading toward the middle
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1

    return True`
      },
      dryRun: `s = "racecar"
l=0 ('r'), r=6 ('r') -> match
l=1 ('a'), r=5 ('a') -> match
l=2 ('c'), r=4 ('c') -> match
l=3, r=3 -> loop ends, return True`,
      trap: 'Notice `s == s[::-1]` works in Python, too, but allocates a brand-new string of length n—the two-pointer check stops immediately on mismatch (e.g. "a" vs "z") and uses O(1) space.'
    },
    {
      id: 'str-04',
      title: 'Defanging an IP Address',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a valid IP address string (like "1.1.1.1"), replace every dot "." with "[.]" and return the resulting string.',
      example: 'Input: "255.100.50.0" -> Output: "255[.]100[.]50[.]0"',
      why: 'Scanning character-by-character and appending replacements to a list teaches the universal string-builder pattern.',
      hints: [
        'Since strings are immutable, build the answer pieces in a list.',
        'For each character, append "[.]" if it is ".", otherwise append the character itself; finally return "".join(parts).'
      ],
      brute: {
        desc: 'Concatenate onto a result string inside the loop (creates many temporary string copies).',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def defang_ip_brute(address):
    result = ""
    for ch in address:
        if ch == ".":
            result += "[.]"
        else:
            result += ch
    return result`
      },
      optimal: {
        desc: 'Build output pieces in a list and join them once at the end.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def defang_ip(address):
    # Hold pieces of the new string
    parts = []

    for ch in address:
        if ch == ".":
            parts.append("[.]")
        else:
            parts.append(ch)

    # Combine all pieces in a single pass
    return "".join(parts)`
      },
      dryRun: `address = "1.1.1.1"
parts = ["1", "[.]", "1", "[.]", "1", "[.]", "1"]
return "1[.]1[.]1[.]1"`,
      trap: 'In interviews, `address.replace(".", "[.]")` is nice in real life, so mention you know it—then be ready to write the clean list + `"".join()` version if asked not to use built-in replace.'
    },
    {
      id: 'str-05',
      title: 'Valid Palindrome (Ignore Punctuation)',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a string, return True if it is a palindrome after ignoring uppercase/lowercase differences and skipping all spaces and punctuation (keep only letters and digits).',
      example: 'Input: "A man, a plan, a canal: Panama" -> Output: True',
      why: 'Two pointers can skip punctuation directly on the fly without wasting memory on a cleaned copy of the string.',
      hints: [
        'Python\'s `ch.isalnum()` returns True for letters and digits, and False for spaces/punctuation.',
        'Inside `while left < right:`, keep nudging left forward until it hits a letter/digit, and right backward until it hits a letter/digit.'
      ],
      brute: {
        desc: 'Build a cleaned lowercase string with only letters and digits, then compare it with its reverse.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def is_palindrome_brute(s):
    cleaned = [ch.lower() for ch in s if ch.isalnum()]
    return cleaned == cleaned[::-1]`
      },
      optimal: {
        desc: 'Skip non-alphanumeric characters in-place with two pointers and compare lowercase characters.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def is_palindrome(s):
    left = 0
    right = len(s) - 1

    while left < right:
        # Advance left past spaces and punctuation
        while left < right and not s[left].isalnum():
            left += 1
        # Move right past spaces and punctuation
        while left < right and not s[right].isalnum():
            right -= 1

        # Compare both valid characters ignoring case
        if s[left].lower() != s[right].lower():
            return False

        left += 1
        right -= 1

    return True`
      },
      dryRun: `s = "No 'x' in Nixon"
'N' vs 'n' -> match
'o' vs 'o' -> match
skip space and quote -> 'x' vs 'x' -> match
skip space -> 'i' vs 'i' -> match
'n' meets middle -> return True`,
      trap: 'Forgetting `left < right` inside the inner skipping `while` loops can make pointers run past the end of the string on inputs like "   !!!" (IndexError).'
    },
    {
      id: 'str-06',
      title: 'Reverse Words in a Sentence',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a sentence that may have extra spaces at the start, end, or between words, return a string with the words in reverse order separated by a single space.',
      example: 'Input: "  the sky   is blue  " -> Output: "blue is sky the"',
      why: 'Splitting into clean word tokens turns a tricky space-handling problem into a simple list reversal.',
      hints: [
        'In Python, `s.split()` (with no arguments!) automatically removes extra spaces at the ends and between words.',
        'Reverse the list of words and join them back with `" ".join(words)`.'
      ],
      brute: {
        desc: 'Manually trim spaces and split with a character check, then build the reversed string with concatenation.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def reverse_words_brute(s):
    words = s.split()
    result = ""
    for i in range(len(words) - 1, -1, -1):
        result += words[i]
        if i > 0:
            result += " "
    return result`
      },
      optimal: {
        desc: 'Use s.split() to collapse all whitespace into clean word tokens, reverse the list in-place, and join with a single space.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def reverse_words(s):
    # split() with no arguments ignores leading, trailing, and repeated spaces
    words = s.split()

    # Reverse the word list in-place with two pointers
    left = 0
    right = len(words) - 1
    while left < right:
        words[left], words[right] = words[right], words[left]
        left += 1
        right -= 1

    # Join words with exactly one space between each pair
    return " ".join(words)`
      },
      dryRun: `s = "  the sky   is blue  "
words = ["the", "sky", "is", "blue"]
reverse -> ["blue", "is", "sky", "the"]
join -> "blue is sky the"`,
      trap: 'Calling `s.split(" ")` (with an explicit space) keeps empty "" strings whenever there are double or trailing spaces! Always use `s.split()` with no argument.'
    },
    {
      id: 'str-07',
      title: 'Longest Common Prefix',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a list of words, find the longest starting prefix shared by every single word. Return "" if there is no common prefix.',
      example: 'Input: ["flower", "flow", "flight"] -> Output: "fl"',
      why: 'Comparing column by column (vertical scan) lets you stop the instant ANY word disagrees or runs out of letters.',
      hints: [
        'Use the first word as your ruler: check index 0 of all words, then index 1, and so on.',
        'The moment any other word is too short OR has a different letter at index i, return first[:i].'
      ],
      brute: {
        desc: 'Start with prefix = first word and keep chopping off its last letter until every other word starts with it.',
        time: 'O(S)',
        space: 'O(1)',
        code: `def longest_common_prefix_brute(words):
    if not words:
        return ""
    prefix = words[0]
    for word in words[1:]:
        while not word.startswith(prefix):
            prefix = prefix[:-1]
            if not prefix:
                return ""
    return prefix`
      },
      optimal: {
        desc: 'Scan character positions vertically across all words and return immediately on the first mismatch.',
        time: 'O(S)',
        space: 'O(1)',
        code: `def longest_common_prefix(words):
    if not words:
        return ""

    # Use the first word as our reference
    first = words[0]

    for i in range(len(first)):
        ch = first[i]
        # Check that every other word has the exact same letter at index i
        for word in words[1:]:
            if i == len(word) or word[i] != ch:
                return first[:i]

    # The entire first word matched every other word
    return first`
      },
      dryRun: `words = ["flower", "flow", "flight"], first = "flower"
i=0 'f': "flow"[0]=='f', "flight"[0]=='f' (ok)
i=1 'l': "flow"[1]=='l', "flight"[1]=='l' (ok)
i=2 'o': "flow"[2]=='o', "flight"[2]=='i' (MISMATCH!) -> return "fl"`,
      trap: 'Forgetting to check `if i == len(word):` before `word[i]` crashes with IndexError when a shorter word appears after a longer one (e.g., ["flower", "fl"]).'
    },
    {
      id: 'str-08',
      title: 'Valid Palindrome II (Delete at Most 1)',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a string s, return True if you can make it a palindrome by deleting AT MOST one character (0 or 1 deletion).',
      example: 'Input: "abca" -> Output: True (delete "b" to get "aca", or delete "c" to get "aba")',
      why: 'Walk two pointers inward as usual; the first time they disagree, you only have two choices to try: skip left OR skip right.',
      hints: [
        'As long as s[left] == s[right], keep moving inward—you never need to waste your deletion on matching letters.',
        'At the FIRST mismatch, check if s[left+1 .. right] is a palindrome OR s[left .. right-1] is a palindrome.'
      ],
      brute: {
        desc: 'Try deleting every single index one by one and check if any resulting string is a palindrome.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def valid_palindrome_ii_brute(s):
    if s == s[::-1]:
        return True
    for i in range(len(s)):
        candidate = s[:i] + s[i + 1:]
        if candidate == candidate[::-1]:
            return True
    return False`
      },
      optimal: {
        desc: 'Match from both ends until the first mismatch, then test skipping either the left char or the right char.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def valid_palindrome_ii(s):
    # Helper checks whether s[lo..hi] is a plain palindrome
    def is_pal(lo, hi):
        while lo < hi:
            if s[lo] != s[hi]:
                return False
            lo += 1
            hi -= 1
        return True

    left = 0
    right = len(s) - 1

    while left < right:
        if s[left] != s[right]:
            # Our single deletion must remove either s[left] or s[right]
            return is_pal(left + 1, right) or is_pal(left, right - 1)
        left += 1
        right -= 1

    # Zero deletions needed
    return True`
      },
      dryRun: `s = "abca"
l=0 ('a'), r=3 ('a') -> match
l=1 ('b'), r=2 ('c') -> mismatch!
Try skipping left:  is_pal(2, 2) "c" -> True!
return True`,
      trap: 'Always guessing to delete the left character fails on cases like "eeccccbebaeeabebccceea" where only deleting the right character works. Always test BOTH options!'
    },
    {
      id: 'str-09',
      title: 'Longest Palindromic Substring',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a string s, find and return the longest contiguous substring inside s that is a palindrome.',
      example: 'Input: "babad" -> Output: "bab" (or "aba")',
      why: 'Every palindrome mirrors symmetrically around its center—expanding outward from each possible center avoids re-checking slices.',
      hints: [
        'A palindrome can have an ODD length (center is 1 letter, like "aba") or an EVEN length (center is between 2 letters, like "abba").',
        'Write a helper expand(left, right) that pushes outward while characters match, and call it for both (i, i) and (i, i + 1).'
      ],
      brute: {
        desc: 'Check every possible substring slice to see if it equals its reverse.',
        time: 'O(n^3)',
        space: 'O(n)',
        code: `def longest_palindrome_brute(s):
    best = ""
    for start in range(len(s)):
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1] and len(piece) > len(best):
                best = piece
    return best`
      },
      optimal: {
        desc: 'Treat every index as both an odd center (i, i) and an even center (i, i+1), expanding outward while letters match.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def longest_palindrome(s):
    if not s:
        return ""

    # Track the start and length of the best palindrome found
    best_start = 0
    best_len = 1

    def expand(left, right):
        # Push both pointers outward as long as letters match
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        # Step back 1 on each side because the last check broke the loop
        return left + 1, right - left - 1

    for i in range(len(s)):
        # Odd-length palindromes centered at index i (like "aba")
        start1, len1 = expand(i, i)
        if len1 > best_len:
            best_start, best_len = start1, len1

        # Even-length palindromes centered between i and i+1 (like "abba")
        start2, len2 = expand(i, i + 1)
        if len2 > best_len:
            best_start, best_len = start2, len2

    return s[best_start:best_start + best_len]`
      },
      dryRun: `s = "babad"
i=0 'b': odd "b"(1), even ""(0)
i=1 'a': odd "bab"(3) -> best = "bab"
i=2 'b': odd "aba"(3) -> tie, keep "bab"
i=3 'a': odd "a"(1)
i=4 'd': odd "d"(1)
return "bab"`,
      trap: 'Forgetting to test even centers `(i, i + 1)` misses every even-length palindrome like "abba" or "cbbd"!'
    },
    {
      id: 'str-10',
      title: 'String Compression (Run-Length Encoding)',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a list of characters, compress consecutive repeats in-place: replace each group with the character followed by its count (skip the count if it is only 1). Return the new length.',
      example: 'Input: ["a","a","b","b","c","c","c"] -> Output: 6 (first 6 items become ["a","2","b","2","c","3"])',
      why: 'A read pointer measures each run of identical letters while a write pointer writes the compressed output right into the same list.',
      hints: [
        'Handle multi-digit counts carefully! A count of 12 must be written as two characters: "1" and "2".',
        'Use `for digit in str(count): chars[write] = digit; write += 1`.'
      ],
      brute: {
        desc: 'Build a separate compressed string, then copy every character back into chars.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def compress_brute(chars):
    if not chars:
        return 0
    out = []
    i = 0
    while i < len(chars):
        ch = chars[i]
        count = 0
        while i < len(chars) and chars[i] == ch:
            i += 1
            count += 1
        out.append(ch)
        if count > 1:
            out.extend(list(str(count)))
    for j in range(len(out)):
        chars[j] = out[j]
    return len(out)`
      },
      optimal: {
        desc: 'Use read and write pointers to compress runs directly in-place using O(1) extra space.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def compress(chars):
    read = 0
    write = 0
    n = len(chars)

    while read < n:
        current = chars[read]
        count = 0

        # Count how many copies of current sit in a row
        while read < n and chars[read] == current:
            read += 1
            count += 1

        # Always write the character itself
        chars[write] = current
        write += 1

        # Only write the count digits if the letter repeated
        if count > 1:
            for digit in str(count):
                chars[write] = digit
                write += 1

    return write`
      },
      dryRun: `chars = ['a','a','b','b','c','c','c']
run 1: 'a' x 2 -> write 'a','2' (write=2)
run 2: 'b' x 2 -> write 'b','2' (write=4)
run 3: 'c' x 3 -> write 'c','3' (write=6)
return 6`,
      trap: 'Writing `chars[write] = str(count)` puts `"12"` into a single slot instead of `"1"` and `"2"` in separate slots. Loop over `str(count)`!'
    },
    {
      id: 'str-11',
      title: 'Count Palindromic Substrings',
      diff: 'Medium',
      xp: 25,
      statement: 'Given a string s, count how many contiguous substrings inside s are palindromes. Even single letters count, and duplicate substrings at different positions are each counted.',
      example: 'Input: "aaa" -> Output: 6 ("a", "a", "a", "aa", "aa", "aaa")',
      why: 'Expanding around every odd and even center naturally counts every palindrome once without duplicate work.',
      hints: [
        'Reuse the exact same center-expansion helper from Longest Palindromic Substring.',
        'Instead of tracking the longest match, just add 1 to your counter every time s[left] == s[right].'
      ],
      brute: {
        desc: 'Generate every substring slice and test whether it equals its reverse.',
        time: 'O(n^3)',
        space: 'O(n)',
        code: `def count_palindromes_brute(s):
    total = 0
    for start in range(len(s)):
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:
                total += 1
    return total`
      },
      optimal: {
        desc: 'Expand outward around every single-letter center and every gap between adjacent letters, adding 1 for each matching pair.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def count_palindromes(s):
    def count_from_center(left, right):
        found = 0
        # Each matching outward step discovers one more palindrome
        while left >= 0 and right < len(s) and s[left] == s[right]:
            found += 1
            left -= 1
            right += 1
        return found

    total = 0
    for i in range(len(s)):
        # Count odd-length palindromes centered on s[i]
        total += count_from_center(i, i)
        # Count even-length palindromes centered between s[i] and s[i+1]
        total += count_from_center(i, i + 1)

    return total`
      },
      dryRun: `s = "aaa"
i=0: odd(0,0)->"a"(1), even(0,1)->"aa"(1)
i=1: odd(1,1)->"a","aaa"(2), even(1,2)->"aa"(1)
i=2: odd(2,2)->"a"(1), even(2,3)->0
total = 1 + 1 + 2 + 1 + 1 = 6`,
      trap: 'Putting the palindromes in a set undercounts inputs like "aaa" because the three separate "a"s at indices 0, 1, and 2 must ALL be counted.'
    },
    {
      id: 'str-12',
      title: 'Longest Repeating Character Replacement',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an uppercase string s and an integer k, you may change at most k characters to any other letter. Return the length of the longest substring that can be turned into all the same letter.',
      example: 'Input: s = "AABABBA", k = 1 -> Output: 4 (change the "B" in "AABA" -> "AAAA", or "A" in "ABBA" -> "BBBB")',
      why: 'Combine a sliding window with a frequency map: a window is valid whenever (window length - count of most frequent letter) <= k.',
      hints: [
        'In any window, which letter should you keep unchanged to minimize replacements?',
        'Always keep the most frequent letter in the window; you need `(right - left + 1) - max_freq` replacements to unify the rest.'
      ],
      brute: {
        desc: 'Check every substring, find its most frequent letter, and see if the remaining letters are <= k.',
        time: 'O(n^2)',
        space: 'O(k)',
        code: `def character_replacement_brute(s, k):
    best = 0
    for start in range(len(s)):
        counts = {}
        max_freq = 0
        for end in range(start, len(s)):
            ch = s[end]
            counts[ch] = counts.get(ch, 0) + 1
            max_freq = max(max_freq, counts[ch])
            length = end - start + 1
            if length - max_freq <= k:
                best = max(best, length)
    return best`
      },
      optimal: {
        desc: 'Slide a window across s tracking letter counts and the highest frequency seen; shrink from the left whenever too many replacements would be needed.',
        time: 'O(n)',
        space: 'O(k)',
        code: `def character_replacement(s, k):
    counts = {}
    left = 0
    max_freq = 0
    best = 0

    for right in range(len(s)):
        # Add the new character on the right edge
        ch = s[right]
        counts[ch] = counts.get(ch, 0) + 1
        # Track the highest single-letter count seen so far
        max_freq = max(max_freq, counts[ch])

        # Replacements needed = window size minus the most common letter
        while (right - left + 1) - max_freq > k:
            left_ch = s[left]
            counts[left_ch] -= 1
            left += 1

        best = max(best, right - left + 1)

    return best`
      },
      dryRun: `s = "AABABBA", k = 1
r=0 'A': [A], max_f=1, need=0, best=1
r=1 'A': [AA], max_f=2, need=0, best=2
r=2 'B': [AAB], max_f=2, need=1, best=3
r=3 'A': [AABA], max_f=3, need=1, best=4
r=4 'B': [AABAB], need=2 > 1 -> drop 'A' -> [ABAB], best=4`,
      trap: 'You do not even need to recompute max_freq downward when shrinking left—because a smaller max_freq can never help you beat a larger window length you already achieved!'
    }
  ]
};
