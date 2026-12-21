window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['math'] = {
  slug: 'math',
  icon: '🔢',
  name: 'Math & Number Theory',
  plain: 'Math problems in interviews rarely need fancy calculus — they mostly use everyday arithmetic tricks like remainder (`%`), integer division (`//`), peeling off digits, GCD, primes, and fast squaring.',
  analogy: 'Imagine counting how many zeroes end `100!`: instead of multiplying a 158-digit monster number, you just realize every trailing zero comes from a `2 * 5` pair, so you only count the factors of 5!',
  triggers: 'digits, palindrome number, carry, prime, divisor, GCD/LCM, trailing zeroes, power of x, fast exponentiation, modular arithmetic, rotate matrix in-place.',
  toolbox: 'Peel last digit: d = n % 10; n //= 10 | Euclidean GCD: while b: a, b = b, a % b | Sieve primes up to n: mark multiples starting at p*p | Fast power: square base & halve exponent | Check carry from right to left.',
  trap: 'Using floating-point division (`/`) instead of integer division (`//`) in Python! Large integers lose precision in floats and break exact checks like palindrome reversal or factor counting.',
  template: `def math_toolkit_demo(a, b, n):
    # 1. Euclidean GCD
    x, y = a, b
    while y != 0:
        x, y = y, x % y
    gcd_val = x

    # 2. Extract digits of n from right to left
    digits = []
    temp = abs(n)
    while temp > 0:
        digits.append(temp % 10)
        temp //= 10

    return gcd_val, digits[::-1]`,
  questions: [
    {
      id: 'math-01',
      title: 'Fizz Buzz',
      diff: 'Easy',
      xp: 10,
      statement: 'Return a list of strings for numbers 1 to n. Use "FizzBuzz" if divisible by both 3 and 5, "Fizz" if divisible by 3, "Buzz" if divisible by 5, and the number itself as a string otherwise.',
      example: 'Input: n = 5 -> Output: ["1", "2", "Fizz", "4", "Buzz"].',
      why: 'Modulo (`%`) cleanly tests divisibility, and checking the combined condition (15) first avoids shadowing it.',
      hints: [
        'Test divisibility by BOTH 3 and 5 (i.e. `% 15 == 0`) BEFORE checking 3 or 5 separately.',
        'Remember to convert plain numbers using `str(i)`.'
      ],
      brute: {
        desc: 'Check both conditions with nested if-else blocks for every integer from 1 to n.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def fizz_buzz_brute(n):
    out = []
    for i in range(1, n + 1):
        if i % 3 == 0:
            if i % 5 == 0:
                out.append("FizzBuzz")
            else:
                out.append("Fizz")
        elif i % 5 == 0:
            out.append("Buzz")
        else:
            out.append(str(i))
    return out`
      },
      optimal: {
        desc: 'Check divisibility by 15 first, then 3, then 5 — clean, readable, and easy to extend.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def fizz_buzz(n):
    result = []

    for i in range(1, n + 1):
        # Always check the combined case (both 3 and 5) first
        if i % 15 == 0:
            result.append("FizzBuzz")
        elif i % 3 == 0:
            result.append("Fizz")
        elif i % 5 == 0:
            result.append("Buzz")
        else:
            result.append(str(i))

    return result`
      },
      dryRun: 'n = 15 (showing highlights)\ni=3 -> "Fizz"\ni=5 -> "Buzz"\ni=15: 15 % 15 == 0 -> "FizzBuzz"',
      trap: 'Checking `if i % 3 == 0:` first without handling `i % 5 == 0`, which wrongly outputs `"Fizz"` for 15 instead of `"FizzBuzz"`.'
    },
    {
      id: 'math-02',
      title: 'Palindrome Number',
      diff: 'Easy',
      xp: 10,
      statement: 'Given an integer x, return True if it reads the same forwards and backwards (without converting it to a string). Negative numbers are never palindromes.',
      example: 'Input: x = 121 -> Output: True. Input: x = -121 -> False. Input: x = 10 -> False.',
      why: 'Peeling off digits with `% 10` and `// 10` lets you reverse just the second half of the number mathematically.',
      hints: [
        'Reject negative numbers and non-zero numbers ending in 0 right away.',
        'Keep moving the last digit of `x` onto `reversed_half` until `x <= reversed_half`!'
      ],
      brute: {
        desc: 'Convert x to a string and compare it to its reverse.',
        time: 'O(d)',
        space: 'O(d)',
        code: `def is_palindrome_brute(x):
    s = str(x)
    return s == s[::-1]`
      },
      optimal: {
        desc: 'Reverse only the second half of the digits in O(1) space and compare the two halves (ignoring middle digit for odd lengths).',
        time: 'O(log10 x)',
        space: 'O(1)',
        code: `def is_palindrome(x):
    # Negatives and numbers ending in 0 (except 0 itself) can never be palindromes
    if x < 0 or (x % 10 == 0 and x != 0):
        return False

    reversed_half = 0
    # Stop once we have peeled off at least half of the digits
    while x > reversed_half:
        last_digit = x % 10
        reversed_half = reversed_half * 10 + last_digit
        x //= 10

    # Even digit count: x == reversed_half
    # Odd digit count: drop the middle digit with reversed_half // 10
    return x == reversed_half or x == reversed_half // 10`
      },
      dryRun: 'x = 12321\nstep 1: rev=1, x=1232\nstep 2: rev=12, x=123\nstep 3: rev=123, x=12 (stop: x <= rev)\nCheck x == rev // 10 -> 12 == 12 -> True',
      trap: 'Forgetting the `x % 10 == 0 and x != 0` guard! Without it, `x = 10` peels to `x = 0, rev = 1` and `0 == 1 // 10` wrongly returns True!'
    },
    {
      id: 'math-03',
      title: 'Add Digits (Digital Root)',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a non-negative integer `num`, repeatedly add all its digits until the result has only one digit, and return that digit.',
      example: 'Input: num = 38 -> 3 + 8 = 11 -> 1 + 1 = 2 -> Output: 2.',
      why: 'Because `10 % 9 == 1`, every power of 10 has remainder 1 mod 9 — so the repeated digit sum is simply the remainder when dividing by 9!',
      hints: [
        'Test a few numbers: 9->9, 10->1, 18->9, 19->1, 38->2.',
        'For any `num > 0`, the answer is `1 + (num - 1) % 9`.'
      ],
      brute: {
        desc: 'Keep summing digits in a loop while `num >= 10`.',
        time: 'O(log num)',
        space: 'O(1)',
        code: `def add_digits_brute(num):
    while num >= 10:
        total = 0
        while num > 0:
            total += num % 10
            num //= 10
        num = total
    return num`
      },
      optimal: {
        desc: 'Use the digital root congruence formula mod 9 to compute the answer in a single O(1) expression.',
        time: 'O(1)',
        space: 'O(1)',
        code: `def add_digits(num):
    # Special case: 0 stays 0
    if num == 0:
        return 0

    # Subtract 1 before % 9 and add 1 back so multiples of 9 map to 9 (not 0)
    return 1 + (num - 1) % 9`
      },
      dryRun: 'num = 38: 1 + (37 % 9) = 1 + 1 = 2\nnum = 18: 1 + (17 % 9) = 1 + 8 = 9\nnum = 0: returns 0 directly',
      trap: 'Returning `num % 9` directly, which breaks on multiples of 9 (giving 0 instead of 9 for 9, 18, 27...).'
    },
    {
      id: 'math-04',
      title: 'Plus One',
      diff: 'Easy',
      xp: 10,
      statement: 'A non-negative integer is stored as an array of single digits (most significant digit first). Add 1 to the integer and return the resulting digit array.',
      example: 'Input: [1, 2, 9] -> Output: [1, 3, 0]. Input: [9, 9] -> Output: [1, 0, 0].',
      why: 'Just like adding 1 on paper, walk from right to left turning 9s into 0s until a digit can absorb the +1.',
      hints: [
        'Loop backwards from `len(digits) - 1` down to `0`.',
        'If a digit is less than 9, increment it and return immediately! Only if ALL digits were 9 do you need `[1] + digits`.'
      ],
      brute: {
        desc: 'Join digits into an integer, add 1, then convert back into a list of single digits.',
        time: 'O(n)',
        space: 'O(n)',
        code: `def plus_one_brute(digits):
    num = 0
    for d in digits:
        num = num * 10 + d
    num += 1
    return [int(ch) for ch in str(num)]`
      },
      optimal: {
        desc: 'Propagate the carry right to left in place, returning as soon as any digit is below 9.',
        time: 'O(n)',
        space: 'O(1) (excluding new list when all 9s)',
        code: `def plus_one(digits):
    # Walk from the rightmost (ones) digit back to the front
    for i in range(len(digits) - 1, -1, -1):
        # If digit is 0..8, just add 1 and we are done!
        if digits[i] < 9:
            digits[i] += 1
            return digits
        # Otherwise 9 + 1 becomes 0 and carry continues left
        digits[i] = 0

    # Every single digit was 9 (e.g. [9,9] -> [0,0]), so put a 1 in front
    return [1] + digits`
      },
      dryRun: 'digits = [1, 2, 9]\ni=2: digit is 9 -> set to 0 -> [1,2,0]\ni=1: digit is 2 < 9 -> set to 3 -> return [1,3,0]\nFor [9,9]: becomes [0,0] -> return [1,0,0]',
      trap: 'Forgetting the all-9s overflow case (`[9, 9, 9]`), which requires growing the array by 1 slot at the front.'
    },
    {
      id: 'math-05',
      title: 'Happy Number',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Start with a positive integer n. Repeatedly replace it with the sum of the squares of its digits. Return True if this process reaches 1, or False if it loops endlessly without hitting 1.',
      example: 'Input: n = 19 -> 1+81=82 -> 64+4=68 -> 36+64=100 -> 1 -> Output: True.',
      why: 'Every unhappy number gets trapped in a repeating cycle — detecting that cycle with a `seen` set (or Floyd fast/slow pointers) stops infinite loops.',
      hints: [
        'Write a tiny helper `next_num(x)` that sums `(d * d)` for each digit of x.',
        'Stop when `n == 1` (True) OR when `n` is already in `seen` (False).'
      ],
      brute: {
        desc: 'Run the digit-square sum loop with a `seen` set to detect repeats.',
        time: 'O(log n)',
        space: 'O(log n)',
        code: `def is_happy_set(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        total = 0
        while n > 0:
            digit = n % 10
            total += digit * digit
            n //= 10
        n = total
    return n == 1`
      },
      optimal: {
        desc: 'Use Floyd slow & fast pointers on the digit-square sequence to detect any cycle in O(1) extra space.',
        time: 'O(log n)',
        space: 'O(1)',
        code: `def is_happy(n):
    def sum_of_squares(x):
        total = 0
        while x > 0:
            digit = x % 10
            total += digit * digit
            x //= 10
        return total

    # Slow advances 1 step; fast advances 2 steps (cycle detector)
    slow = n
    fast = sum_of_squares(n)

    while fast != 1 and slow != fast:
        slow = sum_of_squares(slow)
        fast = sum_of_squares(sum_of_squares(fast))

    # If fast reached 1, n is happy; if slow met fast, we found a cycle
    return fast == 1`
      },
      dryRun: 'n = 19\nslow=19, fast=82\nstep 1: slow=82, fast=sum_sq(sum_sq(82))=sum_sq(68)=100\nstep 2: slow=68, fast=sum_sq(sum_sq(100))=1\nfast == 1 -> return True',
      trap: 'Assuming a big number could grow forever! Even 999 drops to 243, so every sequence quickly enters a tiny bounded range.'
    },
    {
      id: 'math-06',
      title: 'Roman to Integer',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a valid Roman numeral string (I=1, V=5, X=10, L=50, C=100, D=500, M=1000), convert it to an integer. Remember subtractive pairs like IV=4 and CM=900.',
      example: 'Input: "MCMXCIV" -> Output: 1994 (1000 + 900 + 90 + 4).',
      why: 'Comparing each symbol with the symbol right after it turns every subtractive pair into a simple subtract-instead-of-add rule.',
      hints: [
        'When is a Roman numeral subtracted instead of added?',
        'Whenever its value is SMALLER than the numeral immediately to its right (like I before V in IV).'
      ],
      brute: {
        desc: 'Explicitly check for all 6 two-character subtractive substrings first, then add remaining single characters.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def roman_to_int_brute(s):
    pairs = {"IV": 4, "IX": 9, "XL": 40, "XC": 90, "CD": 400, "CM": 900}
    singles = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    total = 0
    i = 0
    while i < len(s):
        if i + 1 < len(s) and s[i:i + 2] in pairs:
            total += pairs[s[i:i + 2]]
            i += 2
        else:
            total += singles[s[i]]
            i += 1
    return total`
      },
      optimal: {
        desc: 'One pass left-to-right: subtract a symbol value if the next symbol is larger, otherwise add it.',
        time: 'O(n)',
        space: 'O(1)',
        code: `def roman_to_int(s):
    values = {
        "I": 1, "V": 5, "X": 10, "L": 50,
        "C": 100, "D": 500, "M": 1000,
    }
    total = 0

    for i in range(len(s)):
        curr = values[s[i]]
        # If a bigger numeral stands immediately to the right, subtract curr
        if i + 1 < len(s) and curr < values[s[i + 1]]:
            total -= curr
        else:
            total += curr

    return total`
      },
      dryRun: 's = "XIV"\ni=0 ("X"=10 >= "I"=1): total = +10\ni=1 ("I"=1 < "V"=5): total = 10 - 1 = 9\ni=2 ("V"=5, last): total = 9 + 5 = 14\nreturn 14',
      trap: 'Forgetting to guard `i + 1 < len(s)` when looking ahead, causing an IndexError on the last numeral.'
    },
    {
      id: 'math-07',
      title: 'Greatest Common Divisor (Euclidean Algorithm)',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given two positive integers a and b, return their Greatest Common Divisor (GCD) — the largest positive integer that divides both a and b with no remainder.',
      example: 'Input: a = 48, b = 18 -> Output: 6.',
      why: 'Euclid showed `gcd(a, b) == gcd(b, a % b)`, shrinking the numbers exponentially until the remainder hits 0.',
      hints: [
        'Keep replacing `(a, b)` with `(b, a % b)`.',
        'When `b` becomes 0, `a` is the exact GCD!'
      ],
      brute: {
        desc: 'Test every integer from `min(a, b)` down to 1 until finding one that divides both cleanly.',
        time: 'O(min(a, b))',
        space: 'O(1)',
        code: `def gcd_brute(a, b):
    for d in range(min(a, b), 0, -1):
        if a % d == 0 and b % d == 0:
            return d
    return 1`
      },
      optimal: {
        desc: 'Euclidean algorithm: repeatedly replace `(a, b)` with `(b, a % b)` until `b` reaches 0.',
        time: 'O(log min(a, b))',
        space: 'O(1)',
        code: `def gcd(a, b):
    # Work with non-negative magnitudes
    a, b = abs(a), abs(b)

    # Keep replacing (a, b) with (b, remainder) until remainder is 0
    while b != 0:
        a, b = b, a % b

    # When b hits 0, a holds the greatest common divisor
    return a`
      },
      dryRun: 'a=48, b=18\nstep 1: a=18, b=48%18=12\nstep 2: a=12, b=18%12=6\nstep 3: a=6, b=12%6=0\nb is 0 -> return 6',
      trap: 'Thinking you must swap `a` and `b` if `a < b` first — the first step `a % b` automatically swaps them for you!'
    },
    {
      id: 'math-08',
      title: 'Power of Three',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given an integer n, return True if it is a power of three (1, 3, 9, 27, 81, ...) and False otherwise.',
      example: 'Input: n = 27 -> Output: True. Input: n = 45 -> False.',
      why: 'Unlike powers of two, bit tricks do not apply to base 3 — instead, clean division or checking divisibility into the largest 32-bit power of 3 solves it.',
      hints: [
        'Handle `n <= 0` first (always False).',
        'Either divide by 3 while divisible, OR check whether `n` evenly divides `3**19 = 1162261467` (since 3 is prime!).'
      ],
      brute: {
        desc: 'Keep multiplying `power = 1` by 3 until reaching or passing n.',
        time: 'O(log3 n)',
        space: 'O(1)',
        code: `def is_power_of_three_brute(n):
    if n <= 0:
        return False
    power = 1
    while power < n:
        power *= 3
    return power == n`
      },
      optimal: {
        desc: 'Because 3 is prime, the only positive divisors of `3**19` (largest power of 3 in 32-bit signed int) are powers of 3!',
        time: 'O(1)',
        space: 'O(1)',
        code: `def is_power_of_three(n):
    # Largest power of 3 that fits in a 32-bit signed integer is 3^19
    MAX_POWER_OF_3 = 1162261467

    # n must be positive and divide 3^19 with zero remainder
    return n > 0 and MAX_POWER_OF_3 % n == 0`
      },
      dryRun: 'n = 27: 1162261467 % 27 == 0 -> True\nn = 45: 1162261467 % 45 != 0 -> False (45 contains factor 5)\nn = 0: n > 0 is False -> False',
      trap: 'Using `math.log(n, 3)`! Floating-point rounding gives `math.log(243, 3) == 4.999999999999999`, which fails exact integer checks.'
    },
    {
      id: 'math-09',
      title: 'Count Primes',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an integer n, return the number of prime numbers that are STRICTLY LESS than n.',
      example: 'Input: n = 10 -> Output: 4 (primes are 2, 3, 5, 7).',
      why: 'The Sieve of Eratosthenes crosses out multiples of each prime in bulk instead of testing every single number separately.',
      hints: [
        'Start a boolean list `is_prime = [True] * n`, marking 0 and 1 as False.',
        'For each prime `p` up to `sqrt(n)`, start crossing off multiples at `p * p` (smaller multiples were already crossed off!).'
      ],
      brute: {
        desc: 'Test each number from 2 to n - 1 individually by trial division up to sqrt(num).',
        time: 'O(n * sqrt(n))',
        space: 'O(1)',
        code: `def count_primes_brute(n):
    def is_prime(num):
        d = 2
        while d * d <= num:
            if num % d == 0:
                return False
            d += 1
        return True

    return sum(1 for x in range(2, n) if is_prime(x))`
      },
      optimal: {
        desc: 'Sieve of Eratosthenes: cross out all multiples of every discovered prime starting at `p * p`.',
        time: 'O(n log log n)',
        space: 'O(n)',
        code: `def count_primes(n):
    # No primes are strictly less than 2
    if n <= 2:
        return 0

    # Assume every number from 0 to n - 1 is prime, then eliminate 0 and 1
    is_prime = [True] * n
    is_prime[0] = False
    is_prime[1] = False

    p = 2
    # Only need to sieve with factors up to sqrt(n)
    while p * p < n:
        if is_prime[p]:
            # Cross off multiples starting at p*p (earlier ones already handled)
            for multiple in range(p * p, n, p):
                is_prime[multiple] = False
        p += 1

    # Count remaining True entries
    return sum(is_prime)`
      },
      dryRun: 'n = 10\nis_prime starts [F,F,T,T,T,T,T,T,T,T]\np=2: mark 4, 6, 8 -> False\np=3: mark 9 -> False\np=4: 4*4=16 >= 10 -> stop!\nRemaining True: 2,3,5,7 -> sum = 4',
      trap: 'Counting primes `<= n` instead of strictly `< n` (for n = 2, the answer is 0, NOT 1!).'
    },
    {
      id: 'math-10',
      title: 'Factorial Trailing Zeroes',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an integer n, return the number of trailing zeroes at the end of `n!` (n factorial).',
      example: 'Input: n = 5 -> 5! = 120 -> Output: 1. Input: n = 25 -> Output: 6.',
      why: 'Every trailing zero comes from a factor of `10 = 2 * 5`, and factors of 2 always outnumber factors of 5 — so just count how many times 5 divides `1..n`.',
      hints: [
        'Do NOT forget numbers like 25, 125, and 625 — they contribute EXTRA factors of 5!',
        'Repeatedly divide `n //= 5` and add the result to your counter.'
      ],
      brute: {
        desc: 'Actually multiply out `n!` and count how many times it divides cleanly by 10.',
        time: 'O(n^2) (big integer multiplication)',
        space: 'O(n log n)',
        code: `def trailing_zeroes_brute(n):
    fact = 1
    for i in range(2, n + 1):
        fact *= i
    zeroes = 0
    while fact % 10 == 0:
        zeroes += 1
        fact //= 10
    return zeroes`
      },
      optimal: {
        desc: 'Count factors of 5 across `1..n` by repeatedly dividing `n` by 5 (catches 5, 25, 125, ...).',
        time: 'O(log5 n)',
        space: 'O(1)',
        code: `def trailing_zeroes(n):
    zeroes = 0

    # Each pass counts one extra factor of 5 (5, then 25, then 125, ...)
    while n >= 5:
        n //= 5
        zeroes += n

    return zeroes`
      },
      dryRun: 'n = 30\npass 1: 30 // 5 = 6 (multiples of 5), zeroes=6\npass 2: 6 // 5 = 1 (multiples of 25), zeroes=7\npass 3: 1 < 5 -> stop\nreturn 7',
      trap: 'Just returning `n // 5`! That misses the extra factor of 5 inside 25, 50, 75, 125, etc.'
    },
    {
      id: 'math-11',
      title: 'Pow(x, n) (Fast Power)',
      diff: 'Medium',
      xp: 25,
      statement: 'Implement `my_pow(x, n)` to calculate x raised to the integer power n (where n can be positive, zero, or negative) without calling the built-in `**` operator.',
      example: 'Input: x = 2.0, n = 10 -> Output: 1024.0. Input: x = 2.0, n = -2 -> Output: 0.25.',
      why: 'Binary exponentiation squares the base and halves the exponent every step, computing `x^1000000` in only ~20 multiplications!',
      hints: [
        'If n is negative, flip `x = 1 / x` and make `n = -n`.',
        'Whenever `n` is odd, multiply `result *= x`. Every step square `x *= x` and halve `n //= 2`.'
      ],
      brute: {
        desc: 'Multiply x by itself `|n|` times in a simple loop (times out when n is huge).',
        time: 'O(|n|)',
        space: 'O(1)',
        code: `def my_pow_brute(x, n):
    if n < 0:
        x = 1.0 / x
        n = -n
    result = 1.0
    for _ in range(n):
        result *= x
    return result`
      },
      optimal: {
        desc: 'Binary exponentiation: square the base while halving the exponent, multiplying into `result` whenever the exponent is odd.',
        time: 'O(log |n|)',
        space: 'O(1)',
        code: `def my_pow(x, n):
    # Negative exponent means reciprocal of the positive power
    if n < 0:
        x = 1.0 / x
        n = -n

    result = 1.0
    base = x

    while n > 0:
        # If n is odd, peel off one factor of base into result
        if n % 2 == 1:
            result *= base
        # Square the base and cut the remaining exponent in half
        base *= base
        n //= 2

    return result`
      },
      dryRun: 'x=2.0, n=10\nres=1, base=2, n=10 (even) -> base=4, n=5\nn=5 (odd) -> res=4, base=16, n=2\nn=2 (even) -> base=256, n=1\nn=1 (odd) -> res=4*256=1024, n=0\nreturn 1024.0',
      trap: 'Forgetting negative exponents (`x = 1/x`, `n = -n`), or writing `n -= 1` when odd instead of letting `n //= 2` halve it cleanly every iteration.'
    },
    {
      id: 'math-12',
      title: 'Rotate Image (In-Place Matrix Math)',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an n x n 2D matrix representing an image, rotate the image 90 degrees clockwise IN-PLACE (do not allocate a second matrix).',
      example: 'Input: [[1,2],[3,4]] -> Output: [[3,1],[4,2]].',
      why: 'A 90-degree clockwise rotation is mathematically identical to two super simple steps: TRANSPOSE across the diagonal, then REVERSE every row!',
      hints: [
        'Swap `matrix[r][c]` with `matrix[c][r]` ONLY for `c > r` (upper triangle), otherwise you swap twice and undo it!',
        'After transposing, reverse each row left-to-right.'
      ],
      brute: {
        desc: 'Allocate a brand-new n x n matrix and place each `(r, c)` at `(c, n - 1 - r)`, then copy back.',
        time: 'O(n^2)',
        space: 'O(n^2)',
        code: `def rotate_brute(matrix):
    n = len(matrix)
    copy = [[0] * n for _ in range(n)]
    for r in range(n):
        for c in range(n):
            copy[c][n - 1 - r] = matrix[r][c]
    for r in range(n):
        matrix[r] = copy[r]
    return matrix`
      },
      optimal: {
        desc: 'Rotate in-place with zero extra memory by transposing across the main diagonal and reversing every row.',
        time: 'O(n^2)',
        space: 'O(1)',
        code: `def rotate_image(matrix):
    n = len(matrix)

    # Step 1: Transpose across the main diagonal (rows become columns)
    for r in range(n):
        # Start c at r + 1 so each pair is swapped only once
        for c in range(r + 1, n):
            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]

    # Step 2: Reverse every row to complete the 90-degree clockwise turn
    for r in range(n):
        matrix[r].reverse()

    return matrix`
      },
      dryRun: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]\nTranspose: [[1,4,7],[2,5,8],[3,6,9]]\nReverse each row: [[7,4,1],[8,5,2],[9,6,3]] (90 deg clockwise!)',
      trap: 'Looping `c` from `0` to `n` instead of `r + 1` to `n` during transpose — that swaps every pair twice and leaves the matrix completely unchanged!'
    }
  ]
};
