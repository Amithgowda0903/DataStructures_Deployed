window.DATA_STRUCTURE_NOTES = [
  {
    "title": "Python types and operators",
    "category": "Python",
    "summary": "Python variables reference objects; types belong to objects, not variable names.",
    "concepts": [
      "int, float, bool, str, tuple are immutable; list, dict and set are mutable. None represents absence of a value.",
      "/ is true division; // floors toward negative infinity; % satisfies a = (a//b)*b + a%b. ** is exponentiation.",
      "Precedence: parentheses, exponentiation (right-associative), unary signs, *, /, //, %, +, -, comparisons, not, and, or. -2**2 = -4.",
      "== compares values; is compares identity. and/or short-circuit and return an operand, not necessarily a bool.",
      "Falsy values: None, False, numeric zero and empty containers. int('12') converts a string; input() returns str."
    ],
    "complexity": [
      [
        "Fixed-size arithmetic",
        "Θ(1) under unit-cost model",
        "Large Python integers have size-dependent costs"
      ],
      [
        "String concatenation",
        "Θ(m+n)",
        "New immutable string"
      ]
    ],
    "trace": "−7//3 = −3; −7%3 = 2; 2**3**2 = 512.",
    "traps": "Do not confuse floor division with truncation; True == 1 but identity is separate.",
    "code": "print(-7 // 3, -7 % 3)\nprint(2 ** 3 ** 2)\nprint([] or 5, 0 and 7)\nprint(3 < 4 < 5)\nx = [1, 2]\ny = x\nprint(x == y, x is y)",
    "question": "NAT: What is -9 % 4?",
    "answer": "3, since -9 = (-3)*4 + 3.",
    "path": "revision/python/python-types-and-operators.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/python/python-types-and-operators.md"
  },
  {
    "title": "Control flow, loops and range",
    "category": "Python",
    "summary": "Use conditionals, for loops and while loops; range excludes its stop.",
    "concepts": [
      "range(start, stop, step) supports negative nonzero steps; range(5) generates 0 through 4.",
      "break exits the innermost loop; continue skips to its next iteration; pass does nothing.",
      "Loop else executes if the loop terminates normally, including zero iterations, but not if break occurs.",
      "enumerate yields index/value; zip stops at the shortest input by default.",
      "Python indentation determines blocks; a while loop may be infinite if its condition never becomes false."
    ],
    "complexity": [
      [
        "range object",
        "Θ(1) space",
        "Iteration Θ(k)"
      ],
      [
        "Two independent n loops",
        "Θ(n)",
        "Add counts"
      ],
      [
        "Two nested n loops",
        "Θ(n²)",
        "Multiply counts if independent"
      ]
    ],
    "trace": "range(8, 1, -2) yields 8, 6, 4, 2 (four values).",
    "traps": "Do not include stop; changing the loop variable inside a for loop does not change the next range value.",
    "code": "for i in range(8, 1, -2):\n    print(i)\nfor i in range(4):\n    if i == 2:\n        break\nelse:\n    print(\"Completed\")\nfor index, value in enumerate([\"a\", \"b\"]):\n    print(index, value)",
    "question": "NAT: How many iterations does range(2, 15, 3) perform?",
    "answer": "5: 2, 5, 8, 11, 14.",
    "path": "revision/python/control-flow-loops-and-range.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/python/control-flow-loops-and-range.md"
  },
  {
    "title": "Lists, tuples, strings, slicing",
    "category": "Python",
    "summary": "Sequences support indexing and slicing; lists are mutable dynamic arrays.",
    "concepts": [
      "Negative index -1 means last element. Slice a[start:stop:step] excludes stop; a[::-1] creates a reversed copy.",
      "append adds one object; extend iterates over its argument; insert shifts subsequent elements; pop removes and returns; remove deletes first matching value.",
      "Tuple immutability does not make objects contained inside it immutable. Single-element tuple requires comma: (1,).",
      "Strings are immutable; join combines strings; split returns list. list.sort modifies the list and returns None; sorted returns a new list.",
      "A slice or list.copy is shallow. Assignment aliases the same object; nested objects may still be shared."
    ],
    "complexity": [
      [
        "Index / length",
        "Θ(1)",
        "Θ(1) extra"
      ],
      [
        "List append / end pop",
        "Amortized Θ(1)",
        "Occasional resize"
      ],
      [
        "Insert/delete at position i",
        "Θ(n-i) worst",
        "Shifts elements"
      ],
      [
        "Slice of k elements",
        "Θ(k)",
        "Θ(k) space"
      ],
      [
        "Membership in list",
        "Θ(n) worst",
        "Linear scan"
      ]
    ],
    "trace": "a=[0,1,2,3,4]; a[1:4:2] → [1,3]; a[-2:] → [3,4].",
    "traps": "Never use [[0]*m]*n for independent rows: all rows alias one list.",
    "code": "a = [0, 1, 2, 3, 4]\nprint(a[1:4:2], a[::-1])\nb = a[:]\nb.append(9)\nprint(a, b)\nmatrix = [[0] * 3 for _ in range(2)]\nmatrix[0][0] = 1\nprint(matrix)",
    "question": "MCQ: Does b=a[:] deep-copy nested lists?",
    "answer": "No; it copies only the outer list.",
    "path": "revision/python/lists-tuples-strings-slicing.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/python/lists-tuples-strings-slicing.md"
  },
  {
    "title": "Dictionaries and sets",
    "category": "Python",
    "summary": "Dictionaries map hashable keys to values; sets store distinct hashable elements.",
    "concepts": [
      "dict preserves insertion order in modern Python; set is not an ordered sequence and has no indexing.",
      "Keys/elements must be hashable: strings, numbers and tuples of hashable elements are valid; lists and dicts are not.",
      "d[key] raises KeyError if absent; d.get(key, default) returns default. Membership in a dict tests keys.",
      "Set operations: union |, intersection &, difference -, symmetric difference ^. {} is an empty dict; set() is empty set.",
      "Equal keys must have equal hashes; hash collisions do not imply equality."
    ],
    "complexity": [
      [
        "Dict/set lookup, insert, delete",
        "Expected Θ(1), worst Θ(n)",
        "Hash based"
      ],
      [
        "Iterating n items",
        "Θ(n)",
        ""
      ],
      [
        "Set intersection (sizes m,n)",
        "Expected O(min(m,n))",
        "For ordinary Python sets"
      ]
    ],
    "trace": "Count ['a','b','a'] → {'a':2,'b':1}.",
    "traps": "Do not assume constant time is a guaranteed worst case or that set iteration sorts values.",
    "code": "counts = {}\nfor x in [\"a\", \"b\", \"a\"]:\n    counts[x] = counts.get(x, 0) + 1\nprint(counts)\na, b = {1, 2, 3}, {2, 4}\nprint(a & b, a | b, a - b)",
    "question": "MSQ: Which can be dictionary keys: list, integer, tuple of integers, set?",
    "answer": "Integer and tuple of integers.",
    "path": "revision/python/dictionaries-and-sets.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/python/dictionaries-and-sets.md"
  },
  {
    "title": "Functions, scope and recursion",
    "category": "Python",
    "summary": "Functions bind arguments to local names; recursion solves a smaller instance until a base case.",
    "concepts": [
      "Python passes object references by assignment: mutating a list can affect the caller; rebinding a parameter does not.",
      "LEGB lookup: Local, Enclosing, Global, Built-in. Assignments inside a function normally create local names; global and nonlocal change binding scope.",
      "Default arguments are evaluated once at definition time; avoid mutable defaults such as [].",
      "*args collects positional arguments into tuple; **kwargs collects keyword arguments into dict.",
      "Recursive calls require progress toward a base case; stack depth determines auxiliary space. Python does not optimize tail recursion."
    ],
    "complexity": [
      [
        "Factorial recursion",
        "Θ(n) calls",
        "Θ(n) stack"
      ],
      [
        "Iterative factorial",
        "Θ(n) operations",
        "Θ(1) auxiliary (unit-cost arithmetic)"
      ]
    ],
    "trace": "fact(3) → 3*fact(2) → 3*2*fact(1) → 6.",
    "traps": "Return is not print. A missing return yields None; recursion can exceed Python's recursion limit.",
    "code": "def factorial(n):\n    if n < 0:\n        raise ValueError(\"n must be nonnegative\")\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\ndef append_value(value, items=None):\n    if items is None:\n        items = []\n    items.append(value)\n    return items\n\nprint(factorial(5), append_value(3))",
    "question": "NAT: Maximum active factorial frames for factorial(4) with base n<=1?",
    "answer": "4: calls for 4,3,2,1.",
    "path": "revision/python/functions-scope-and-recursion.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/python/functions-scope-and-recursion.md"
  },
  {
    "title": "Comprehensions, classes and references",
    "category": "Python",
    "summary": "Comprehensions construct collections; classes bundle data and operations.",
    "concepts": [
      "[f(x) for x in data if p(x)] builds a list; set/dict comprehensions create corresponding collections; generator expression produces values lazily.",
      "A class defines behavior; __init__ initializes instance attributes; self refers to the instance. Class attributes are shared unless shadowed.",
      "Inheritance extends behavior; overriding replaces a method for a subclass. _name is convention, __name is name mangling, not strict privacy.",
      "Exceptions use try/except/finally. finally generally runs on exit even when an exception occurs.",
      "A shallow copy shares nested references; use independent construction or copy.deepcopy when appropriate."
    ],
    "complexity": [
      [
        "List comprehension over n",
        "Θ(n) if body O(1)",
        "Θ(n) output"
      ],
      [
        "Generator expression",
        "Θ(n) to consume",
        "O(1) streaming state (simple generator)"
      ]
    ],
    "trace": "[x*x for x in range(5) if x%2==0] → [0,4,16].",
    "traps": "A generator is consumed once; mutable class attributes can be shared unintentionally.",
    "code": "class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\nsquares = [x*x for x in range(5) if x % 2 == 0]\nprint(squares)\ng = (x*x for x in range(3))\nprint(list(g), list(g))",
    "question": "MCQ: What is list(g) on the second consumption of a finite exhausted generator?",
    "answer": "[]",
    "path": "revision/python/comprehensions-classes-and-references.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/python/comprehensions-classes-and-references.md"
  },
  {
    "title": "Asymptotic notation and cases",
    "category": "Complexity",
    "summary": "Analyze growth with input size, not elapsed wall-clock time.",
    "concepts": [
      "O(g) is asymptotic upper bound; Ω(g) lower bound; Θ(g) both. A loose O(n²) bound can be true for Θ(n).",
      "Best, average and worst case describe inputs; O/Ω/Θ describe bounds and are not synonyms for those cases.",
      "Growth: 1 < log n < n < n log n < n² < n³ < 2ⁿ < n! for sufficiently large n.",
      "Ignore constant factors and lower-order terms. Sequential blocks add; independent nested blocks multiply; dependent loops require sums.",
      "Auxiliary space excludes input and usually output; total space includes them. Recursion frames, temporary slices and copies count."
    ],
    "complexity": [
      [
        "3n²+2n+7",
        "Θ(n²)",
        "Dominant term"
      ],
      [
        "log₂ n vs log₁₀ n",
        "Θ(log n)",
        "Constant factor"
      ],
      [
        "n²+2ⁿ",
        "Θ(2ⁿ)",
        "Exponential dominates"
      ]
    ],
    "trace": "T(n)=5n+3: Θ(n), also O(n²), but not Θ(n²).",
    "traps": "An average-case bound requires an input distribution; do not label every Ω bound best case.",
    "code": "def example(n):\n    for i in range(n):\n        for j in range(n):\n            pass\n    for i in range(n):\n        pass\n# Contributions n*n + n = Θ(n²)",
    "question": "MSQ: If T(n)=7n+2, which hold: O(n), O(n²), Ω(n), Θ(n²)?",
    "answer": "First three.",
    "path": "revision/complexity/asymptotic-notation-and-cases.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/complexity/asymptotic-notation-and-cases.md"
  },
  {
    "title": "Loop counts and dependent sums",
    "category": "Complexity",
    "summary": "Count exact executions before simplifying asymptotically.",
    "concepts": [
      "for i in range(n): runs n times; a loop condition in a normal terminating while is checked iterations+1 times.",
      "Triangular loop j in range(i) contributes Σ i = n(n−1)/2. j in range(i+1) gives n(n+1)/2.",
      "Doubling i from 1 while i<n gives ceil(log₂ n) iterations for n≥1. Halving n with integer division until zero gives floor(log₂ n)+1 for n≥1.",
      "If inner work doubles with i (1,2,4,...), geometric total is Θ(n), not Θ(n log n).",
      "Harmonic loop: for i=1..n, j= i,2i,...≤n → Σ floor(n/i)=Θ(n log n)."
    ],
    "complexity": [
      [
        "Σ i, i=0..n−1",
        "n(n−1)/2",
        "Θ(n²)"
      ],
      [
        "Σ 2^i, i=0..k",
        "2^(k+1)−1",
        "Θ(2^k)"
      ],
      [
        "Σ 1/i, i=1..n",
        "Hₙ",
        "Θ(log n)"
      ]
    ],
    "trace": "n=5: triangular inner counts 0+1+2+3+4=10. Doubling n=9: 1,2,4,8 → 4.",
    "traps": "Nested loops are not automatically quadratic. Account for updates, bounds and condition checks separately.",
    "code": "def count(n):\n    c = 0\n    for i in range(n):\n        for j in range(i):\n            c += 1\n    return c\n\ndef geometric(n):\n    i, c = 1, 0\n    while i <= n:\n        for j in range(i):\n            c += 1\n        i *= 2\n    return c\n\nprint(count(5), geometric(8))",
    "question": "NAT: For n=16, how many iterations in geometric(16)?",
    "answer": "31 = 1+2+4+8+16.",
    "path": "revision/complexity/loop-counts-and-dependent-sums.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/complexity/loop-counts-and-dependent-sums.md"
  },
  {
    "title": "Recurrences and amortized analysis",
    "category": "Complexity",
    "summary": "A recurrence expresses recursive running time through smaller input sizes.",
    "concepts": [
      "T(n)=T(n−1)+Θ(1) → Θ(n); T(n)=T(n−1)+Θ(n) → Θ(n²).",
      "T(n)=T(n/2)+Θ(1) → Θ(log n); T(n)=2T(n/2)+Θ(n) → Θ(n log n).",
      "Master theorem (a≥1,b>1): compare f(n) with n^(log_b a). Polynomially smaller → Θ(n^log_b a); equal order → Θ(n^log_b a log n); polynomially larger with regularity → Θ(f(n)).",
      "Recursion tree: sum work at each level and leaves. Stack depth follows longest active chain, not total call count.",
      "Dynamic array geometric growth: copying 1+2+4+...+n is O(n) across n appends; amortized Θ(1) per append, individual worst Θ(n)."
    ],
    "complexity": [
      [
        "2T(n/2)+1",
        "Θ(n)",
        "Depth Θ(log n)"
      ],
      [
        "2T(n/2)+n",
        "Θ(n log n)",
        "Depth Θ(log n)"
      ],
      [
        "T(n−1)+n",
        "Θ(n²)",
        "Depth Θ(n)"
      ]
    ],
    "trace": "For n=8 mergesort does Θ(8) work at each of 3 internal levels.",
    "traps": "Amortized is not average-case probability. Master theorem does not directly cover T(n−1).",
    "code": "def binary_rec(n):\n    if n <= 1:\n        return 1\n    return binary_rec(n // 2) + 1\n\nprint(binary_rec(16))  # 5 active levels",
    "question": "MCQ: Solve T(n)=4T(n/2)+n with constant base cost.",
    "answer": "Θ(n²), since n^(log₂4)=n² dominates.",
    "path": "revision/complexity/recurrences-and-amortized-analysis.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/complexity/recurrences-and-amortized-analysis.md"
  },
  {
    "title": "Array insertion loop",
    "category": "Python",
    "summary": "Insert a value by moving existing elements to the right.",
    "concepts": [
      "Dynamic arrays provide random access; Python lists store references.",
      "Insert at index i shifts n−i items; delete shifts n−i−1.",
      "Fixed arrays need spare capacity. Insert shifts backwards to avoid overwriting values.",
      "Nested lists need independent rows: [[0]*cols for _ in range(rows)]."
    ],
    "complexity": [
      [
        "Access",
        "Θ(1)",
        "Direct index"
      ],
      [
        "Insert at i",
        "Θ(n−i+1)",
        "Θ(1) auxiliary, excluding resizing"
      ],
      [
        "Unsorted search",
        "Θ(n) worst",
        "Linear scan"
      ]
    ],
    "trace": "[4,8,9], insert 6 at index 1 → [4,6,8,9].",
    "traps": "Do not shift forward for insertion.",
    "code": "def insert(a, i, x):\n    if not 0 <= i <= len(a): raise IndexError(i)\n    a.append(None)\n    for j in range(len(a)-1, i, -1):\n        a[j] = a[j-1]\n    a[i] = x\na = [4,8,9]\ninsert(a, 1, 6)\nprint(a)",
    "question": "NAT: Length 10, insert at index 3: how many shifts?",
    "answer": "7.",
    "path": "revision/python/array-insertion-loop.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/python/array-insertion-loop.md"
  },
  {
    "title": "Stack: LIFO and operations",
    "category": "Stacks",
    "summary": "A stack removes the newest item first.",
    "concepts": [
      "push inserts at top; pop removes top; peek reads top; is_empty checks size.",
      "Underflow: pop on empty stack. Overflow: insertion into a full fixed-capacity stack.",
      "Array stack uses list append/pop at end; linked stack uses head insertion/deletion.",
      "Applications: recursion, undo, expression evaluation, bracket matching and DFS."
    ],
    "complexity": [
      [
        "Push",
        "Amortized Θ(1)",
        "Resize worst Θ(n)"
      ],
      [
        "Pop/peek",
        "Θ(1) usual",
        "Occasional shrink"
      ],
      [
        "Search",
        "Θ(n) worst",
        "Scan"
      ],
      [
        "Storage",
        "Θ(n)",
        "n items"
      ]
    ],
    "trace": "Push 4,7; pop→7; push 2; peek→2.",
    "traps": "pop(0) shifts all remaining elements.",
    "code": "class Stack:\n    def __init__(self): self.items = []\n    def push(self, x): self.items.append(x)\n    def pop(self): return self.items.pop()\n    def peek(self): return self.items[-1]\n    def is_empty(self): return not self.items\ns = Stack()\ns.push(4)\ns.push(7)\nprint(s.pop(), s.peek())",
    "question": "NAT: Push 1,2,3; pop; push 4; pop; pop. Last popped?",
    "answer": "2.",
    "path": "revision/stacks/stack-lifo-and-operations.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/stacks/stack-lifo-and-operations.md"
  },
  {
    "title": "Stacks: expressions and brackets",
    "category": "Stacks",
    "summary": "Stacks support expression conversion, evaluation and nested matching.",
    "concepts": [
      "Infix A+B, prefix +AB, postfix AB+.",
      "Postfix: push operands; operator pops right then left operand, applies operation and pushes result.",
      "Infix to postfix: output operands, push opening parentheses, pop operators through matching opening parenthesis on closing.",
      "For incoming operator pop higher precedence and equal precedence if incoming operator is left-associative. Exponentiation is right-associative.",
      "Bracket matching pushes opens, checks matching top for closing, requires empty stack at end."
    ],
    "complexity": [
      [
        "Postfix evaluation",
        "Θ(n)",
        "O(n) stack"
      ],
      [
        "Matching brackets",
        "Θ(n)",
        "O(n) stack"
      ]
    ],
    "trace": "8 3 - 2 * → [8,3] → [5] → [5,2] → [10].",
    "traps": "Subtraction/division require correct operand order.",
    "code": "import operator\ndef postfix(tokens):\n    ops = {\"+\":operator.add,\"-\":operator.sub,\n           \"*\":operator.mul,\"/\":operator.truediv}\n    s = []\n    for t in tokens:\n        if t in ops:\n            b, a = s.pop(), s.pop()\n            s.append(ops[t](a,b))\n        else: s.append(int(t))\n    if len(s) != 1: raise ValueError(\"invalid\")\n    return s[0]\ndef balanced(text):\n    s = []\n    pairs = {\")\":\"(\", \"]\":\"[\", \"}\":\"{\"}\n    for c in text:\n        if c in \"([{\": s.append(c)\n        elif c in pairs:\n            if not s or s.pop() != pairs[c]: return False\n    return not s\nprint(postfix(\"8 3 - 2 *\".split()), balanced(\"([])\"))",
    "question": "MCQ: AB+C* is which infix?",
    "answer": "(A+B)*C.",
    "path": "revision/stacks/stacks-expressions-and-brackets.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/stacks/stacks-expressions-and-brackets.md"
  },
  {
    "title": "Queue, deque and circular queue",
    "category": "Queues",
    "summary": "FIFO removes oldest first; a deque allows both ends.",
    "concepts": [
      "Enqueue at rear; dequeue at front. collections.deque avoids shifting.",
      "Circular array wraps indices modulo capacity. With explicit size: empty size=0, full size=capacity; tail=(head+size)%capacity.",
      "One-empty-slot convention: empty front=rear, full (rear+1)%capacity=front; usable capacity is capacity−1.",
      "Priority queue removes by priority, not FIFO; use min-heap for minimum priority."
    ],
    "complexity": [
      [
        "Deque append/popleft",
        "Θ(1)",
        "Both ends"
      ],
      [
        "List pop(0)",
        "Θ(n)",
        "Shifts"
      ],
      [
        "Circular enqueue/dequeue",
        "Θ(1)",
        "Θ(capacity) storage"
      ]
    ],
    "trace": "Capacity 4: enqueue A,B,C; dequeue A,B; enqueue D,E → C,D,E, wrapped.",
    "traps": "Do not mix full/empty conventions.",
    "code": "from collections import deque\nq = deque([\"A\",\"B\"])\nprint(q.popleft())\nclass CircularQueue:\n    def __init__(self, capacity):\n        if capacity <= 0: raise ValueError(\"capacity\")\n        self.a = [None]*capacity\n        self.head = self.size = 0\n    def enqueue(self, x):\n        if self.size == len(self.a): raise OverflowError(\"full\")\n        self.a[(self.head+self.size)%len(self.a)] = x\n        self.size += 1\n    def dequeue(self):\n        if not self.size: raise IndexError(\"empty\")\n        x = self.a[self.head]\n        self.a[self.head] = None\n        self.head = (self.head+1)%len(self.a)\n        self.size -= 1\n        return x",
    "question": "NAT: Array capacity 7 with one-empty-slot convention?",
    "answer": "6 usable entries.",
    "path": "revision/queues/queue-deque-and-circular-queue.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/queues/queue-deque-and-circular-queue.md"
  },
  {
    "title": "Singly linked lists",
    "category": "Linked Lists",
    "summary": "Each node holds data and the next reference.",
    "concepts": [
      "Head identifies first node; final node points to None.",
      "Insert/delete at head is constant; inserting after known node is constant.",
      "Search and indexed access require traversal. Append is constant only with tail pointer.",
      "Reverse using prev, current, next; save next before rewriting current.next.",
      "Floyd cycle detection: slow moves one and fast two; meeting means cycle."
    ],
    "complexity": [
      [
        "Index/search",
        "Θ(n) worst",
        "Traversal"
      ],
      [
        "Head insert/delete",
        "Θ(1)",
        "Pointer updates"
      ],
      [
        "Insert after known node",
        "Θ(1)",
        "Pointer updates"
      ],
      [
        "Reverse/cycle detection",
        "Θ(n)",
        "Θ(1) auxiliary"
      ]
    ],
    "trace": "A→B→C→None reverses to C→B→A→None.",
    "traps": "Tail deletion still needs predecessor in singly linked list.",
    "code": "class Node:\n    def __init__(self, value, next=None):\n        self.value, self.next = value, next\ndef push(head, x): return Node(x, head)\ndef insert_after(node, x): node.next = Node(x, node.next)\ndef delete_after(node):\n    if node.next: node.next = node.next.next\ndef reverse(head):\n    prev, cur = None, head\n    while cur:\n        nxt = cur.next\n        cur.next = prev\n        prev, cur = cur, nxt\n    return prev\ndef has_cycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow is fast: return True\n    return False\nhead = reverse(Node(1, Node(2, Node(3))))\nprint(head.value, has_cycle(head))",
    "question": "MCQ: Delete last node with head and tail pointers: worst time?",
    "answer": "Θ(n), locate predecessor.",
    "path": "revision/linked-lists/singly-linked-lists.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/linked-lists/singly-linked-lists.md"
  },
  {
    "title": "Doubly and circular linked lists",
    "category": "Linked Lists",
    "summary": "Doubly linked nodes have two links; circular lists wrap tail to head.",
    "concepts": [
      "Doubly list supports forward and backward traversal and deletion of a known node in constant time.",
      "Head/tail allow both endpoint operations in constant time; extra prev reference per node.",
      "Circular singly list: tail.next=head. With tail pointer, head is immediately available.",
      "Stop traversal when returning to head, not None. Empty list is separate.",
      "Sentinels simplify boundary handling without changing complexity."
    ],
    "complexity": [
      [
        "Doubly delete known node",
        "Θ(1)",
        "Update both neighbors"
      ],
      [
        "Index/search",
        "Θ(n) worst",
        "Traversal"
      ],
      [
        "Circular traversal",
        "Θ(n)",
        "Θ(1) auxiliary"
      ]
    ],
    "trace": "A↔B↔C; delete B: A.next=C, C.prev=A.",
    "traps": "Remember to update head/tail for endpoints.",
    "code": "class DNode:\n    def __init__(self, x):\n        self.value = x\n        self.prev = self.next = None\ndef unlink(head, tail, node):\n    if node.prev: node.prev.next = node.next\n    else: head = node.next\n    if node.next: node.next.prev = node.prev\n    else: tail = node.prev\n    node.prev = node.next = None\n    return head, tail\na,b = DNode(1),DNode(2)\na.next,b.prev = b,a\nhead,tail = unlink(a,b,a)\nprint(head.value,tail.value)",
    "question": "MCQ: Delete a known node without finding predecessor?",
    "answer": "Doubly linked list.",
    "path": "revision/linked-lists/doubly-and-circular-linked-lists.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/linked-lists/doubly-and-circular-linked-lists.md"
  },
  {
    "title": "Tree terminology and binary tree types",
    "category": "Trees",
    "summary": "A rooted tree organizes vertices into parent-child relationships.",
    "concepts": [
      "Root has no parent, leaf no children, depth is root-to-node edge count; height is longest downward path in edges (leaf 0).",
      "A nonempty tree with n vertices has n−1 edges and unique simple paths.",
      "Binary: at most two children. Full: each node 0 or 2. Complete: all levels filled except last, left to right. Perfect: full with equal leaf depths.",
      "Depth d has at most 2^d nodes; height h max 2^(h+1)−1 and min h+1 nodes. Complete height floor(log₂ n).",
      "Any nonempty binary tree: count(leaves)=count(two-child nodes)+1. Full tree with I internal nodes has 2I+1 total."
    ],
    "complexity": [
      [
        "Count nodes",
        "Θ(n)",
        "DFS stack O(h+1)"
      ],
      [
        "Complete tree height",
        "Θ(log n)",
        "Edge convention"
      ],
      [
        "Skewed tree height",
        "n−1",
        "Worst height"
      ]
    ],
    "trace": "Perfect height 3: 1+2+4+8=15 nodes, 8 leaves.",
    "traps": "Full ≠ complete ≠ perfect.",
    "code": "class TreeNode:\n    def __init__(self, key, left=None, right=None):\n        self.key,self.left,self.right = key,left,right\ndef height(r):\n    if r is None: return -1\n    return 1+max(height(r.left),height(r.right))\nroot = TreeNode(1,TreeNode(2),TreeNode(3))\nprint(height(root))",
    "question": "NAT: Full binary tree has 11 internal nodes; leaves?",
    "answer": "12.",
    "path": "revision/trees/tree-terminology-and-binary-tree-types.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/trees/tree-terminology-and-binary-tree-types.md"
  },
  {
    "title": "Binary tree traversals",
    "category": "Trees",
    "summary": "DFS orders are pre/in/postorder; level order uses BFS.",
    "concepts": [
      "Preorder root,left,right; inorder left,root,right; postorder left,right,root.",
      "Level order visits each depth from left to right using queue.",
      "Inorder is sorted only for a BST. Postorder processes children before parent.",
      "Distinct keys: inorder+preorder or inorder+postorder uniquely reconstruct tree. Preorder+postorder generally insufficient.",
      "DFS recursion uses stack proportional to height; BFS queue proportional to maximum width."
    ],
    "complexity": [
      [
        "Pre/in/postorder",
        "Θ(n)",
        "O(h+1) auxiliary"
      ],
      [
        "Level order",
        "Θ(n)",
        "O(w) auxiliary"
      ]
    ],
    "trace": "Root A with left B (left D) and right C: pre A B D C; in D B A C; post D B C A; level A B C D.",
    "traps": "Inorder is not sorted for arbitrary binary tree.",
    "code": "from collections import deque\ndef preorder(r):\n    if r:\n        yield r.key\n        yield from preorder(r.left)\n        yield from preorder(r.right)\ndef inorder(r):\n    if r:\n        yield from inorder(r.left)\n        yield r.key\n        yield from inorder(r.right)\ndef postorder(r):\n    if r:\n        yield from postorder(r.left)\n        yield from postorder(r.right)\n        yield r.key\ndef levelorder(r):\n    q = deque([r]) if r else deque()\n    while q:\n        u = q.popleft()\n        yield u.key\n        if u.left: q.append(u.left)\n        if u.right: q.append(u.right)",
    "question": "MCQ: Which traversal visits children before parent?",
    "answer": "Postorder.",
    "path": "revision/trees/binary-tree-traversals.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/trees/binary-tree-traversals.md"
  },
  {
    "title": "Binary search tree (BST)",
    "category": "Trees",
    "summary": "Distinct-key BST: all left keys < node < all right keys.",
    "concepts": [
      "Search chooses one subtree; insert at missing child.",
      "Delete leaf by removing, one-child node by replacing with child; two-child node by replacing with successor (min right subtree) or predecessor then deleting replacement.",
      "Minimum follows left links, maximum right; inorder is sorted.",
      "Balanced BST height Θ(log n); sorted insertion into ordinary BST yields n−1 height.",
      "AVL maintains absolute subtree height difference ≤1 using rotations."
    ],
    "complexity": [
      [
        "Search/insert/delete",
        "O(h+1)",
        "Recursive stack O(h+1)"
      ],
      [
        "Balanced BST",
        "O(log n)",
        "Height bound"
      ],
      [
        "Skewed BST",
        "Θ(n) worst",
        "Linear height"
      ],
      [
        "Inorder",
        "Θ(n)",
        "O(h+1) stack"
      ]
    ],
    "trace": "Insert 8,3,10,6: root 8, left 3 with right 6, right 10; inorder 3,6,8,10.",
    "traps": "Local child comparisons alone do not validate whole BST.",
    "code": "class Node:\n    def __init__(self,k):\n        self.key = k\n        self.left = self.right = None\ndef insert(r,k):\n    if r is None: return Node(k)\n    if k < r.key: r.left = insert(r.left,k)\n    elif k > r.key: r.right = insert(r.right,k)\n    return r\ndef search(r,k):\n    while r and r.key != k:\n        r = r.left if k < r.key else r.right\n    return r\ndef delete(r,k):\n    if r is None: return None\n    if k < r.key: r.left = delete(r.left,k)\n    elif k > r.key: r.right = delete(r.right,k)\n    else:\n        if not r.left: return r.right\n        if not r.right: return r.left\n        s = r.right\n        while s.left: s = s.left\n        r.key = s.key\n        r.right = delete(r.right,s.key)\n    return r",
    "question": "NAT: Insert 1 through 8 in increasing order, ordinary BST height?",
    "answer": "7 edges.",
    "path": "revision/trees/binary-search-tree-bst.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/trees/binary-search-tree-bst.md"
  },
  {
    "title": "Binary heaps and priority queues",
    "category": "Trees",
    "summary": "A heap is a complete binary tree with parent-child ordering.",
    "concepts": [
      "Min-heap parent ≤ children; max-heap parent ≥ children.",
      "Zero-indexed parent=(i−1)//2 for i>0; children 2i+1 and 2i+2.",
      "Insert at end and sift up; remove root by replacing with last element and sift down.",
      "Bottom-up heapify is Θ(n); repeated insertion O(n log n).",
      "Python heapq implements min-heap."
    ],
    "complexity": [
      [
        "Peek",
        "Θ(1)",
        "Root"
      ],
      [
        "Insert/extract",
        "O(log n)",
        "Sift"
      ],
      [
        "Heapify",
        "Θ(n)",
        "Bottom-up"
      ],
      [
        "Arbitrary search",
        "Θ(n) worst",
        "Not a BST"
      ]
    ],
    "trace": "Min-heap [2,4,7,9], insert 1 → [1,2,7,9,4].",
    "traps": "Heap array is not fully sorted.",
    "code": "import heapq\nh = [7,2,9,4]\nheapq.heapify(h)\nheapq.heappush(h,1)\nprint(heapq.heappop(h),h[0])",
    "question": "NAT: Children of index 4?",
    "answer": "9 and 10 if present.",
    "path": "revision/trees/binary-heaps-and-priority-queues.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/trees/binary-heaps-and-priority-queues.md"
  },
  {
    "title": "Hash tables and separate chaining",
    "category": "Hash Tables",
    "summary": "Hashing maps keys to bucket indices, avoiding linear scanning on average.",
    "concepts": [
      "Hash function h(k) converts a key to index (e.g., k mod m). Collision: distinct keys map to same bucket.",
      "Separate chaining stores a collection per bucket. Load factor α=n/m can exceed 1.",
      "Under simple uniform hashing, expected search/insert-with-duplicate-check/delete O(1+α); worst Θ(n) if all collide.",
      "Resize and rehash to keep load bounded; keys must be rehashed for new bucket count.",
      "Good hash distributes inputs; equal keys must have equal hashes but same hash does not imply equality."
    ],
    "complexity": [
      [
        "Search",
        "Expected Θ(1) bounded α; worst Θ(n)",
        "Chaining"
      ],
      [
        "Insert/update",
        "Expected Θ(1) bounded α",
        "Resize amortized if implemented"
      ],
      [
        "Space",
        "Θ(m+n)",
        "Buckets and entries"
      ]
    ],
    "trace": "m=5, keys 12,7,22 all hash to bucket 2; search compares within chain.",
    "traps": "Hash collisions are unavoidable when more distinct possible keys than buckets.",
    "code": "class HashTable:\n    def __init__(self,m=11):\n        if m <= 0: raise ValueError(\"bucket count\")\n        self.buckets = [[] for _ in range(m)]\n    def put(self,k,v):\n        b = self.buckets[hash(k)%len(self.buckets)]\n        for i,(key,_) in enumerate(b):\n            if key == k:\n                b[i] = (k,v)\n                return\n        b.append((k,v))\n    def get(self,k):\n        for key,v in self.buckets[hash(k)%len(self.buckets)]:\n            if key == k: return v\n        raise KeyError(k)\n    def delete(self,k):\n        b = self.buckets[hash(k)%len(self.buckets)]\n        for i,(key,_) in enumerate(b):\n            if key == k:\n                b.pop(i)\n                return\n        raise KeyError(k)",
    "question": "NAT: 20 keys, 8 buckets. Load factor?",
    "answer": "2.5.",
    "path": "revision/hash-tables/hash-tables-and-separate-chaining.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/hash-tables/hash-tables-and-separate-chaining.md"
  },
  {
    "title": "Open addressing and collision resolution",
    "category": "Hash Tables",
    "summary": "Open addressing stores each key in a table slot and probes on collision.",
    "concepts": [
      "Linear probing: (h(k)+i) mod m, causes primary clustering.",
      "Quadratic probing: (h(k)+c₁i+c₂i²) mod m; can have secondary clustering; may not cover all slots.",
      "Double hashing: (h₁(k)+i h₂(k)) mod m; step must be relatively prime to m for full cycle.",
      "Load α=n/m ≤1; practical tables resize before full. Search checks probe sequence; stop on never-used slot, not tombstone.",
      "Deletion marks tombstones to preserve probe chains; insertion may reuse tombstone after checking duplicate.",
      "Uniform hashing expected unsuccessful probes ≤1/(1−α) for α<1; linear probing clustering has different bounds."
    ],
    "complexity": [
      [
        "Search/insert/delete",
        "Expected O(1) at bounded α under suitable hashing",
        "Worst Θ(m)"
      ],
      [
        "Space",
        "Θ(m)",
        "All items inside table"
      ]
    ],
    "trace": "m=7, insert 10,17,24 (h=k mod 7): slots 3,4,5 with linear probing.",
    "traps": "Deleting slot 4 to empty would incorrectly hide key 24 from a search.",
    "code": "EMPTY = object()\nDELETED = object()\nclass LinearHash:\n    def __init__(self,m):\n        if m <= 0: raise ValueError(\"capacity\")\n        self.a = [EMPTY]*m\n    def put(self,k,v):\n        first = None\n        for i in range(len(self.a)):\n            j = (hash(k)+i)%len(self.a)\n            x = self.a[j]\n            if x is DELETED:\n                if first is None: first = j\n            elif x is EMPTY:\n                self.a[j if first is None else first] = (k,v)\n                return\n            elif x[0] == k:\n                self.a[j] = (k,v)\n                return\n        if first is not None: self.a[first] = (k,v)\n        else: raise OverflowError(\"full\")\n    def find(self,k):\n        for i in range(len(self.a)):\n            j = (hash(k)+i)%len(self.a)\n            x = self.a[j]\n            if x is EMPTY: break\n            if x is not DELETED and x[0] == k: return j\n        raise KeyError(k)\n    def get(self,k): return self.a[self.find(k)][1]\n    def delete(self,k): self.a[self.find(k)] = DELETED",
    "question": "NAT: m=10, linear probing h=k%10; insert 18,28,38. Slot of 38?",
    "answer": "0.",
    "path": "revision/hash-tables/open-addressing-and-collision-resolution.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/hash-tables/open-addressing-and-collision-resolution.md"
  },
  {
    "title": "Linear search",
    "category": "Searching",
    "summary": "Scan each element until the target is found; no sorting requirement.",
    "concepts": [
      "Return index of first match, or −1 if absent.",
      "Best one comparison; worst n comparisons (last or absent).",
      "For uniformly distributed successful positions, average comparisons (n+1)/2.",
      "Works on arrays and linked lists; duplicates are handled by first-match convention."
    ],
    "complexity": [
      [
        "Best",
        "Θ(1)",
        "First position"
      ],
      [
        "Average successful",
        "Θ(n)",
        "(n+1)/2 comparisons"
      ],
      [
        "Worst",
        "Θ(n)",
        "n comparisons"
      ],
      [
        "Auxiliary space",
        "Θ(1)",
        "Iterative"
      ]
    ],
    "trace": "[8,3,9,1], target 9: 8≠9,3≠9,9=9 → index 2.",
    "traps": "range(len(a)-1) skips the last item; use enumerate(a).",
    "code": "def linear_search(a,x):\n    for i,v in enumerate(a):\n        if v == x: return i\n    return -1\nprint(linear_search([8,3,9,1],1))",
    "question": "NAT: n=11, uniform successful position, expected comparisons?",
    "answer": "6.",
    "path": "revision/searching/linear-search.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/searching/linear-search.md"
  },
  {
    "title": "Binary search",
    "category": "Searching",
    "summary": "Repeatedly halve a sorted search interval.",
    "concepts": [
      "Requires sorted data and efficient random access; invariant target (if present) remains in [lo,hi].",
      "Compare mid, then discard mid and one half; terminate when lo>hi.",
      "Worst floor(log₂ n)+1 midpoint checks for n≥1. Recursive uses O(log n) stack; iterative O(1).",
      "Duplicates: ordinary search returns any occurrence; lower bound finds first position ≥x, upper bound first >x.",
      "Python bisect_left and bisect_right implement these boundaries. Binary search on linked list lacks efficient indexing."
    ],
    "complexity": [
      [
        "Best",
        "Θ(1)",
        "Middle match"
      ],
      [
        "Average/worst",
        "Θ(log n)",
        "Halving"
      ],
      [
        "Iterative space",
        "Θ(1)",
        "No recursion"
      ],
      [
        "Recursive space",
        "O(log n)",
        "Frames"
      ]
    ],
    "trace": "[2,4,6,8,10], x=8; mid=2(6), lo=3, mid=3(8) → 3.",
    "traps": "Wrong bounds can skip targets or cause infinite loops; update mid±1.",
    "code": "def binary_search(a,x):\n    lo,hi = 0,len(a)-1\n    while lo <= hi:\n        mid = (lo+hi)//2\n        if a[mid] == x: return mid\n        if a[mid] < x: lo = mid+1\n        else: hi = mid-1\n    return -1\ndef lower_bound(a,x):\n    lo,hi = 0,len(a)\n    while lo < hi:\n        mid = (lo+hi)//2\n        if a[mid] < x: lo = mid+1\n        else: hi = mid\n    return lo\nprint(binary_search([2,4,6,8,10],8))\nprint(lower_bound([1,2,2,4],2))",
    "question": "NAT: Maximum midpoint checks for n=32?",
    "answer": "6.",
    "path": "revision/searching/binary-search.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/searching/binary-search.md"
  },
  {
    "title": "Selection sort",
    "category": "Sorting",
    "summary": "Select the minimum unsorted element and swap into next position.",
    "concepts": [
      "Invariant: first i elements are sorted and are the i smallest.",
      "n−1 passes, exact comparisons n(n−1)/2 irrespective of input order.",
      "At most n−1 swaps (if skipping self-swaps); useful when writes are expensive.",
      "Standard swapping implementation is in-place and not stable: [2a,2b,1] → [1,2b,2a]."
    ],
    "complexity": [
      [
        "Best/average/worst",
        "Θ(n²)",
        "Same comparisons"
      ],
      [
        "Swaps",
        "O(n)",
        "At most n−1"
      ],
      [
        "Auxiliary space",
        "Θ(1)",
        "In-place"
      ],
      [
        "Stability",
        "No",
        "Standard swap version"
      ]
    ],
    "trace": "[4,2,3,1] → [1,2,3,4] after first swap, remaining passes still compare.",
    "traps": "Sorted input does not reduce number of comparisons.",
    "code": "def selection_sort(a):\n    for i in range(len(a)-1):\n        m = i\n        for j in range(i+1,len(a)):\n            if a[j] < a[m]: m = j\n        if m != i: a[i],a[m] = a[m],a[i]\n    return a\nprint(selection_sort([4,2,3,1]))",
    "question": "NAT: Comparisons for n=9?",
    "answer": "36.",
    "path": "revision/sorting/selection-sort.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/sorting/selection-sort.md"
  },
  {
    "title": "Bubble sort",
    "category": "Sorting",
    "summary": "Repeatedly swap adjacent out-of-order elements; maximum bubbles to end.",
    "concepts": [
      "After pass i, largest i+1 items are fixed in suffix.",
      "Optimized variant stops if a complete pass makes no swaps; best n−1 comparisons.",
      "Worst comparisons n(n−1)/2. Adjacent swaps equal inversion count (pairs i<j with a[i]>a[j]).",
      "Stable when swapping strictly greater values, in-place.",
      "Without early exit best also Θ(n²)."
    ],
    "complexity": [
      [
        "Best optimized",
        "Θ(n)",
        "Already sorted"
      ],
      [
        "Average/worst",
        "Θ(n²)",
        "Worst n(n−1)/2 comparisons"
      ],
      [
        "Auxiliary space",
        "Θ(1)",
        "In-place"
      ],
      [
        "Stability",
        "Yes",
        "Strict > swap"
      ]
    ],
    "trace": "[3,1,2] → [1,3,2] → [1,2,3]; next pass no swaps.",
    "traps": "Use range(end), not range(end-i) before i is defined.",
    "code": "def bubble_sort(a):\n    for end in range(len(a)-1,0,-1):\n        swapped = False\n        for i in range(end):\n            if a[i] > a[i+1]:\n                a[i],a[i+1] = a[i+1],a[i]\n                swapped = True\n        if not swapped: break\n    return a\nprint(bubble_sort([3,1,2]))",
    "question": "NAT: Adjacent swaps for [4,3,2,1]?",
    "answer": "6.",
    "path": "revision/sorting/bubble-sort.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/sorting/bubble-sort.md"
  },
  {
    "title": "Insertion sort",
    "category": "Sorting",
    "summary": "Insert each next element into the already-sorted prefix.",
    "concepts": [
      "Invariant: prefix before index i is sorted.",
      "Save key, shift larger previous values one position right, then place key.",
      "Best sorted: n−1 key comparisons; reverse sorted: n(n−1)/2 comparisons and shifts.",
      "Shifts equal inversion count. Performs well on almost sorted/small input.",
      "Stable when shifting only strictly larger elements; in-place."
    ],
    "complexity": [
      [
        "Best",
        "Θ(n)",
        "Already sorted"
      ],
      [
        "Average/worst",
        "Θ(n²)",
        "Reverse worst"
      ],
      [
        "Auxiliary space",
        "Θ(1)",
        "In-place"
      ],
      [
        "Stability",
        "Yes",
        "Strict > shifts"
      ]
    ],
    "trace": "[5,2,4] → [2,5,4] → [2,4,5].",
    "traps": "Do not shift equal keys if stability is required.",
    "code": "def insertion_sort(a):\n    for i in range(1,len(a)):\n        key,j = a[i],i-1\n        while j >= 0 and a[j] > key:\n            a[j+1] = a[j]\n            j -= 1\n        a[j+1] = key\n    return a\nprint(insertion_sort([5,2,4]))",
    "question": "NAT: Shifts for [2,4,1,3]?",
    "answer": "3 inversions: (2,1),(4,1),(4,3).",
    "path": "revision/sorting/insertion-sort.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/sorting/insertion-sort.md"
  },
  {
    "title": "Divide and conquer",
    "category": "Divide and Conquer",
    "summary": "Divide into subproblems, solve recursively, combine answers.",
    "concepts": [
      "Base case prevents infinite recursion. Divide splits inputs; conquer solves subproblems; combine merges answers.",
      "Merge sort divides into balanced halves and combines by merging.",
      "Quick sort partitions around pivot, then recursively sorts both sides; combine is implicit.",
      "Binary search halves but only solves one subproblem; commonly classified decrease-and-conquer.",
      "Recurrence T(n)=aT(n/b)+f(n). Stack depth is longest active recursive chain."
    ],
    "complexity": [
      [
        "Binary search",
        "T(n)=T(n/2)+Θ(1)",
        "Θ(log n)"
      ],
      [
        "Merge sort",
        "T(n)=2T(n/2)+Θ(n)",
        "Θ(n log n)"
      ],
      [
        "Quicksort worst",
        "T(n)=T(n−1)+Θ(n)",
        "Θ(n²)"
      ]
    ],
    "trace": "n=8 merge recursion levels: 8 → 4+4 → 2+2+2+2 → singletons.",
    "traps": "Recursion alone does not guarantee divide and conquer or logarithmic time.",
    "code": "def divide_sum(a,lo,hi):\n    if lo >= hi: return 0\n    if hi-lo == 1: return a[lo]\n    mid = (lo+hi)//2\n    return divide_sum(a,lo,mid)+divide_sum(a,mid,hi)\nprint(divide_sum([1,2,3,4],0,4))",
    "question": "MCQ: Recurrence of divide_sum?",
    "answer": "2T(n/2)+Θ(1), hence Θ(n).",
    "path": "revision/divide-and-conquer/divide-and-conquer.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/divide-and-conquer/divide-and-conquer.md"
  },
  {
    "title": "Merge sort",
    "category": "Divide and Conquer",
    "summary": "Sort halves recursively and merge sorted sequences.",
    "concepts": [
      "Merge compares heads of two sorted lists; consumes smaller; append remainder.",
      "Choose left on ties for stability. Standard array version needs Θ(n) auxiliary space.",
      "Time Θ(n log n) for all input orders in conventional implementation.",
      "Merge of lengths m,n uses at most m+n−1 comparisons for positive lengths.",
      "For power-of-two n, worst total comparisons n log₂ n−n+1."
    ],
    "complexity": [
      [
        "Best/average/worst",
        "Θ(n log n)",
        "Conventional"
      ],
      [
        "Auxiliary space",
        "Θ(n)",
        "Temporary arrays; O(log n) recursion"
      ],
      [
        "Stable",
        "Yes",
        "Left on ties"
      ],
      [
        "In-place",
        "No",
        "Standard array implementation"
      ]
    ],
    "trace": "[4,1,3,2]→[4,1],[3,2]→[1,4],[2,3]→[1,2,3,4].",
    "traps": "Use indices rather than repeated pop(0) which would shift list elements.",
    "code": "def merge_sort(a):\n    if len(a) <= 1: return a[:]\n    mid = len(a)//2\n    l,r = merge_sort(a[:mid]),merge_sort(a[mid:])\n    i=j=0\n    out=[]\n    while i<len(l) and j<len(r):\n        if l[i] <= r[j]:\n            out.append(l[i]); i+=1\n        else:\n            out.append(r[j]); j+=1\n    out.extend(l[i:])\n    out.extend(r[j:])\n    return out\nprint(merge_sort([4,1,3,2]))",
    "question": "NAT: Worst comparisons merging lists of sizes 5 and 8?",
    "answer": "12.",
    "path": "revision/divide-and-conquer/merge-sort.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/divide-and-conquer/merge-sort.md"
  },
  {
    "title": "Quick sort",
    "category": "Divide and Conquer",
    "summary": "Partition around a pivot, then sort left and right subarrays.",
    "concepts": [
      "Lomuto partitions with pivot at final index; place ≤ pivot to left, greater to right.",
      "Balanced partitions: Θ(n log n); randomized pivot expected Θ(n log n); highly unbalanced partitions: Θ(n²).",
      "Fixed last/first pivot on sorted input (or all equal with this version) yields worst case.",
      "Standard in-place partition uses O(1) extra, but recursive stack expected O(log n) with random pivot on distinct keys and worst O(n).",
      "Standard swaps are not stable. Hoare partition has different returned boundary; do not mix its recursion ranges."
    ],
    "complexity": [
      [
        "Best",
        "Θ(n log n)",
        "Balanced"
      ],
      [
        "Expected",
        "Θ(n log n)",
        "Random pivot, distinct keys"
      ],
      [
        "Worst",
        "Θ(n²)",
        "Unbalanced"
      ],
      [
        "Auxiliary",
        "O(log n) balanced; O(n) worst",
        "Call stack"
      ],
      [
        "Stable",
        "No",
        "Standard"
      ]
    ],
    "trace": "[4,2,5,1,3] pivot 3 → [2,1,3,4,5], recurse on both sides.",
    "traps": "Pivot's sorted location is fixed after Lomuto partition; exclude it from recursion.",
    "code": "def partition(a,lo,hi):\n    pivot=a[hi]\n    i=lo\n    for j in range(lo,hi):\n        if a[j] <= pivot:\n            a[i],a[j]=a[j],a[i]\n            i+=1\n    a[i],a[hi]=a[hi],a[i]\n    return i\ndef quick_sort(a,lo=0,hi=None):\n    if hi is None: hi=len(a)-1\n    if lo < hi:\n        p=partition(a,lo,hi)\n        quick_sort(a,lo,p-1)\n        quick_sort(a,p+1,hi)\n    return a\nprint(quick_sort([4,2,5,1,3]))",
    "question": "NAT: Lomuto comparison count for sorted length 5, last pivot?",
    "answer": "10 = 4+3+2+1.",
    "path": "revision/divide-and-conquer/quick-sort.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/divide-and-conquer/quick-sort.md"
  },
  {
    "title": "Sorting comparison and invariants",
    "category": "Sorting",
    "summary": "Compare algorithms by time, memory, stability, swaps and adaptivity.",
    "concepts": [
      "Stable sort preserves original order of equal keys. In-place typically uses O(1) auxiliary storage for iterative methods; recursion stack must be stated separately.",
      "Adaptive: benefits from presortedness (optimized bubble and insertion). Selection does not.",
      "Comparison sorting lower bound Ω(n log n) comparisons worst case for distinct keys, from decision tree n! leaves.",
      "Inversions count pairs i<j with a[i]>a[j]; maximum n(n−1)/2, minimum zero.",
      "Python sorted/list.sort are stable; built-in Timsort is adaptive."
    ],
    "complexity": [
      [
        "Selection",
        "Θ(n²) all cases",
        "Unstable; O(1) extra"
      ],
      [
        "Bubble optimized",
        "Θ(n) / Θ(n²) / Θ(n²)",
        "Stable; O(1)"
      ],
      [
        "Insertion",
        "Θ(n) / Θ(n²) / Θ(n²)",
        "Stable; O(1)"
      ],
      [
        "Merge",
        "Θ(n log n) all cases",
        "Stable; Θ(n) extra"
      ],
      [
        "Quick",
        "Θ(n log n) / expected Θ(n log n) / Θ(n²)",
        "Unstable; stack O(n) worst"
      ]
    ],
    "trace": "Stable sort of [(2,'a'),(1,'x'),(2,'b')] by key → [(1,'x'),(2,'a'),(2,'b')].",
    "traps": "Average quicksort assumes appropriate input distribution or random pivot; equal keys need special handling.",
    "code": "records = [(2,\"a\"),(1,\"x\"),(2,\"b\")]\nprint(sorted(records,key=lambda x:x[0]))\ndef inversions(a):\n    return sum(a[i]>a[j] for i in range(len(a))\n               for j in range(i+1,len(a)))\nprint(inversions([3,2,1]))",
    "question": "MSQ: Standard stable sorts: selection, bubble, insertion, merge, quick?",
    "answer": "Bubble (strict swaps), insertion, merge (left on ties).",
    "path": "revision/sorting/sorting-comparison-and-invariants.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/sorting/sorting-comparison-and-invariants.md"
  },
  {
    "title": "Graph theory fundamentals",
    "category": "Graph Theory",
    "summary": "A graph G=(V,E) has vertices and edges representing connections.",
    "concepts": [
      "Undirected edges have no orientation; directed edges are ordered. Weighted edges carry costs. Simple graphs have no self-loops or parallel edges.",
      "Degree in undirected graph counts incident edges; sum of degrees = 2E. Directed sum indegrees = sum outdegrees = E.",
      "Walk may repeat vertices/edges; trail repeats no edge; simple path repeats no vertex; cycle closes without other repeated vertices.",
      "Connected means every pair has path. Directed strongly connected means mutually reachable; weakly connected ignores direction.",
      "Complete simple undirected graph: E=V(V−1)/2. Simple directed graph without loops max V(V−1). Bipartite iff no odd cycle (undirected).",
      "Tree is connected acyclic, E=V−1; forest with c components E=V−c. DAG is directed acyclic; may have multiple topological orders."
    ],
    "complexity": [
      [
        "Complete graph edges",
        "V(V−1)/2",
        "Undirected simple"
      ],
      [
        "Sum of degrees",
        "2E",
        "Undirected"
      ],
      [
        "Tree edges",
        "V−1",
        "Nonempty"
      ],
      [
        "Forest edges",
        "V−c",
        "c components"
      ]
    ],
    "trace": "V={A,B,C}, E={AB,BC}: degrees 1,2,1; sum=4=2E; connected tree.",
    "traps": "A graph with V−1 edges is not automatically a tree unless connected (or acyclic).",
    "code": "def degrees(g):\n    return {u:len(neighbors) for u,neighbors in g.items()}\ng={\"A\":[\"B\"],\"B\":[\"A\",\"C\"],\"C\":[\"B\"]}\nprint(degrees(g))\nprint(sum(degrees(g).values())//2)",
    "question": "NAT: Maximum edges of simple undirected graph with 8 vertices?",
    "answer": "28.",
    "path": "revision/graph-theory/graph-theory-fundamentals.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/graph-theory/graph-theory-fundamentals.md"
  },
  {
    "title": "Graph representations",
    "category": "Graph Theory",
    "summary": "Choose adjacency matrix, adjacency list or edge list based on density and operations.",
    "concepts": [
      "Adjacency matrix V×V stores edge presence/weight; undirected matrices are symmetric.",
      "Adjacency list stores neighbors; undirected edges appear twice; directed edges once.",
      "Edge list stores (u,v) or (u,v,w), useful for Bellman-Ford.",
      "Sparse graph favors lists; dense graph may favor matrix. Matrix gives O(1) edge lookup; lists O(deg(u)) unless using sets/maps.",
      "Weighted zero-cost edge must be distinguished from absent edge (e.g., None or infinity)."
    ],
    "complexity": [
      [
        "Matrix storage",
        "Θ(V²)",
        "Edge test Θ(1)"
      ],
      [
        "List storage",
        "Θ(V+E)",
        "Neighbor iteration Θ(deg(u))"
      ],
      [
        "Edge list storage",
        "Θ(E)",
        "Edge scan Θ(E)"
      ],
      [
        "Matrix traversal all vertices",
        "Θ(V²)",
        "Scan rows"
      ]
    ],
    "trace": "Undirected A−B, A−C: lists A:[B,C], B:[A], C:[A]. Matrix rows [0,1,1],[1,0,0],[1,0,0].",
    "traps": "Do not count duplicated undirected list entries as two graph edges.",
    "code": "def adjacency_list(n,edges,directed=False):\n    g=[[] for _ in range(n)]\n    for u,v in edges:\n        g[u].append(v)\n        if not directed: g[v].append(u)\n    return g\ndef adjacency_matrix(n,edges,directed=False):\n    m=[[0]*n for _ in range(n)]\n    for u,v in edges:\n        m[u][v]=1\n        if not directed: m[v][u]=1\n    return m\nprint(adjacency_list(3,[(0,1),(0,2)]))",
    "question": "NAT: Undirected graph has 15 edges; number of adjacency-list neighbor entries?",
    "answer": "30 (simple graph).",
    "path": "revision/graph-theory/graph-representations.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/graph-theory/graph-representations.md"
  },
  {
    "title": "Breadth-first search (BFS)",
    "category": "Graph Algorithms",
    "summary": "Explore vertices layer by layer using a FIFO queue.",
    "concepts": [
      "Mark visited when enqueued, not when dequeued, to prevent duplicates.",
      "BFS finds shortest number of edges from source in unweighted/equal nonnegative-weight graphs.",
      "Store distance and parent on first discovery; reconstruct shortest path by following parents backward.",
      "Disconnected graph: one run visits reachable component; start BFS from each unvisited vertex for full traversal.",
      "Traversal order depends on neighbor order; distances do not."
    ],
    "complexity": [
      [
        "Adjacency list full traversal",
        "Θ(V+E)",
        "O(V) auxiliary"
      ],
      [
        "Adjacency matrix full traversal",
        "Θ(V²)",
        "O(V) auxiliary"
      ]
    ],
    "trace": "A:[B,C], B:[D], C:[D], D:[] → A,B,C,D with distances 0,1,1,2.",
    "traps": "BFS is not shortest weighted path for unequal costs.",
    "code": "from collections import deque\ndef bfs(g,s):\n    dist={s:0}\n    parent={s:None}\n    q=deque([s])\n    order=[]\n    while q:\n        u=q.popleft()\n        order.append(u)\n        for v in g[u]:\n            if v not in dist:\n                dist[v]=dist[u]+1\n                parent[v]=u\n                q.append(v)\n    return order,dist,parent\ng={\"A\":[\"B\",\"C\"],\"B\":[\"D\"],\"C\":[\"D\"],\"D\":[]}\nprint(bfs(g,\"A\"))",
    "question": "MCQ: Which structure ensures BFS layer order?",
    "answer": "FIFO queue.",
    "path": "revision/graph-algorithms/breadth-first-search-bfs.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/graph-algorithms/breadth-first-search-bfs.md"
  },
  {
    "title": "Depth-first search (DFS)",
    "category": "Graph Algorithms",
    "summary": "Explore one branch deeply before backtracking.",
    "concepts": [
      "Recursive DFS uses call stack; iterative version uses explicit LIFO stack.",
      "Mark visited immediately on entry; for full traversal restart from unvisited vertices.",
      "Applications: reachability, connected components, detecting cycles, topological ordering.",
      "Undirected cycle: visited neighbor other than parent indicates cycle in simple graph. Directed cycle: edge to active (gray) vertex indicates cycle.",
      "DFS order depends on neighbor order and is not generally shortest path."
    ],
    "complexity": [
      [
        "Adjacency list full traversal",
        "Θ(V+E)",
        "O(V) auxiliary"
      ],
      [
        "Adjacency matrix full traversal",
        "Θ(V²)",
        "O(V) auxiliary"
      ],
      [
        "Recursion depth",
        "O(V)",
        "Worst path graph"
      ]
    ],
    "trace": "A:[B,C], B:[D], C:[D] → A,B,D,C with listed neighbor order.",
    "traps": "A visited neighbor is not automatically a directed cycle; check active recursion stack.",
    "code": "def dfs(g,s):\n    seen=set()\n    order=[]\n    def visit(u):\n        seen.add(u)\n        order.append(u)\n        for v in g[u]:\n            if v not in seen: visit(v)\n    visit(s)\n    return order\ndef components(g):\n    seen=set()\n    groups=[]\n    for u in g:\n        if u not in seen:\n            group=[]\n            stack=[u]\n            seen.add(u)\n            while stack:\n                v=stack.pop()\n                group.append(v)\n                for w in g[v]:\n                    if w not in seen:\n                        seen.add(w)\n                        stack.append(w)\n            groups.append(group)\n    return groups\nprint(dfs({\"A\":[\"B\",\"C\"],\"B\":[\"D\"],\"C\":[\"D\"],\"D\":[]},\"A\"))",
    "question": "MSQ: DFS can determine reachability, detect cycles, guarantee minimum-edge paths?",
    "answer": "Reachability and cycle detection; not shortest paths in general.",
    "path": "revision/graph-algorithms/depth-first-search-dfs.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/graph-algorithms/depth-first-search-dfs.md"
  },
  {
    "title": "Topological ordering and DAGs",
    "category": "Graph Algorithms",
    "summary": "Topological order places every directed edge u→v with u before v.",
    "concepts": [
      "A topological order exists exactly when graph is a DAG.",
      "Kahn's algorithm counts indegrees, queues zero-indegree vertices, removes them and reduces their neighbors' indegrees.",
      "If fewer than V vertices processed, a directed cycle exists.",
      "DFS reverse finishing order also works for DAG, with cycle detection.",
      "DAG shortest paths can relax outgoing edges in topological order even with negative weights."
    ],
    "complexity": [
      [
        "Kahn algorithm",
        "Θ(V+E)",
        "O(V) auxiliary"
      ],
      [
        "DAG shortest paths",
        "Θ(V+E)",
        "Topological order"
      ]
    ],
    "trace": "A→C, B→C: A,B,C or B,A,C are valid.",
    "traps": "Not every DAG has a unique ordering; more than one zero-indegree choice implies alternatives.",
    "code": "from collections import deque\ndef topo(g):\n    indeg={u:0 for u in g}\n    for u in g:\n        for v in g[u]: indeg[v]+=1\n    q=deque(u for u in g if indeg[u]==0)\n    out=[]\n    while q:\n        u=q.popleft()\n        out.append(u)\n        for v in g[u]:\n            indeg[v]-=1\n            if indeg[v]==0: q.append(v)\n    if len(out)!=len(g): raise ValueError(\"cycle\")\n    return out\nprint(topo({\"A\":[\"C\"],\"B\":[\"C\"],\"C\":[]}))",
    "question": "NAT: How many topological orders for A→C and B→C only?",
    "answer": "2.",
    "path": "revision/graph-algorithms/topological-ordering-and-dags.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/graph-algorithms/topological-ordering-and-dags.md"
  },
  {
    "title": "Dijkstra shortest path",
    "category": "Graph Algorithms",
    "summary": "Single-source shortest path for nonnegative edge weights.",
    "concepts": [
      "Initialize source distance 0, others infinity. Extract minimum tentative distance; relax d[v] if d[u]+w(u,v)<d[v].",
      "With nonnegative edges, extracted minimum is final. Lazy heap can contain stale entries; skip when popped distance differs from current.",
      "Store parent on successful relaxation; unreachable vertices remain infinity.",
      "Negative edges invalidate greedy guarantee even without negative cycle. Zero weights are allowed.",
      "BFS is simpler for unweighted graphs; use Dijkstra for varying nonnegative weights."
    ],
    "complexity": [
      [
        "Matrix/min scan",
        "O(V²)",
        "O(V) auxiliary"
      ],
      [
        "Binary heap (decrease-key)",
        "O((V+E) log V)",
        "O(V) heap"
      ],
      [
        "Lazy Python heap",
        "O((V+E) log(V+E))",
        "O(V+E) auxiliary"
      ]
    ],
    "trace": "A→B 4, A→C 1, C→B 2: initially B=4,C=1; pop C, improve B=3; final B=3.",
    "traps": "Never mark final at first discovery; only extraction with minimum current distance.",
    "code": "import heapq\ndef dijkstra(g,s):\n    if any(w<0 for edges in g.values() for _,w in edges):\n        raise ValueError(\"negative weight\")\n    d={u:float(\"inf\") for u in g}\n    parent={u:None for u in g}\n    d[s]=0\n    h=[(0,s)]\n    while h:\n        du,u=heapq.heappop(h)\n        if du!=d[u]: continue\n        for v,w in g[u]:\n            if du+w<d[v]:\n                d[v]=du+w\n                parent[v]=u\n                heapq.heappush(h,(d[v],v))\n    return d,parent\ng={\"A\":[(\"B\",4),(\"C\",1)],\"B\":[],\"C\":[(\"B\",2)]}\nprint(dijkstra(g,\"A\"))",
    "question": "NAT: A→B=8, A→C=2, C→B=3: shortest A→B?",
    "answer": "5.",
    "path": "revision/graph-algorithms/dijkstra-shortest-path.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/graph-algorithms/dijkstra-shortest-path.md"
  },
  {
    "title": "Bellman-Ford shortest path",
    "category": "Graph Algorithms",
    "summary": "Single-source algorithm supports negative edges and detects reachable negative cycles.",
    "concepts": [
      "Initialize d[source]=0 and others infinity. Relax all edges up to V−1 passes; shortest simple path has at most V−1 edges.",
      "Stop early if no update. Another pass with possible relaxation from reachable vertex indicates reachable negative cycle.",
      "Negative edge is allowed; a reachable negative cycle makes shortest costs unbounded for vertices reachable from it.",
      "Directed graph representation uses edge list. An undirected negative edge creates a negative closed walk if traversable both ways."
    ],
    "complexity": [
      [
        "Worst time",
        "O(VE)",
        "V−1 passes + detection"
      ],
      [
        "Best early exit",
        "O(V+E)",
        "Initialization + one pass"
      ],
      [
        "Auxiliary",
        "Θ(V)",
        "Distances and parents"
      ]
    ],
    "trace": "A→B=5, A→C=2, C→B=−4 → d[B]=−2.",
    "traps": "Do not report a cycle unreachable from source as source-reachable.",
    "code": "def bellman_ford(n,edges,s):\n    d=[float(\"inf\")]*n\n    d[s]=0\n    for _ in range(n-1):\n        changed=False\n        for u,v,w in edges:\n            if d[u]!=float(\"inf\") and d[u]+w<d[v]:\n                d[v]=d[u]+w\n                changed=True\n        if not changed: break\n    if any(d[u]!=float(\"inf\") and d[u]+w<d[v]\n           for u,v,w in edges):\n        raise ValueError(\"reachable negative cycle\")\n    return d\nprint(bellman_ford(3,[(0,1,5),(0,2,2),(2,1,-4)],0))",
    "question": "MCQ: Which supports negative weights: Dijkstra or Bellman–Ford?",
    "answer": "Bellman–Ford, assuming finite paths for the queried vertices.",
    "path": "revision/graph-algorithms/bellman-ford-shortest-path.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/graph-algorithms/bellman-ford-shortest-path.md"
  },
  {
    "title": "Floyd-Warshall and shortest-path comparison",
    "category": "Graph Algorithms",
    "summary": "All-pairs shortest paths via dynamic programming over allowed intermediate vertices.",
    "concepts": [
      "Initialize d[i][i]=0, direct edge weights (minimum for parallel edges), infinity for missing edges.",
      "Recurrence Dᵏ[i,j]=min(Dᵏ⁻¹[i,j], Dᵏ⁻¹[i,k]+Dᵏ⁻¹[k,j]); k is outermost loop.",
      "Negative edges allowed; negative diagonal after completion indicates negative cycle. Pairs that can reach and leave such cycle have unbounded costs.",
      "BFS unweighted single source; Dijkstra nonnegative weighted single source; Bellman-Ford negative weighted single source; Floyd-Warshall all pairs.",
      "DAG shortest path via topological relaxation allows negative edges with no cycles."
    ],
    "complexity": [
      [
        "BFS",
        "Θ(V+E)",
        "Unweighted"
      ],
      [
        "Dijkstra heap",
        "O((V+E) log V)",
        "Indexed heap; nonnegative"
      ],
      [
        "Bellman-Ford",
        "O(VE)",
        "Negative edges"
      ],
      [
        "Floyd-Warshall",
        "Θ(V³)",
        "Θ(V²) distance matrix"
      ],
      [
        "DAG relaxation",
        "Θ(V+E)",
        "Acyclic"
      ]
    ],
    "trace": "d[A,B]=9, d[A,C]=2, d[C,B]=3; using C improves d[A,B] to 5.",
    "traps": "k must be outer loop for standard in-place DP; infinity distinguishes missing edge from zero.",
    "code": "def floyd_warshall(n,edges):\n    d=[[float(\"inf\")]*n for _ in range(n)]\n    for i in range(n): d[i][i]=0\n    for u,v,w in edges: d[u][v]=min(d[u][v],w)\n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                d[i][j]=min(d[i][j],d[i][k]+d[k][j])\n    if any(d[i][i]<0 for i in range(n)):\n        raise ValueError(\"negative cycle\")\n    return d\nprint(floyd_warshall(3,[(0,1,9),(0,2,2),(2,1,3)]))",
    "question": "MCQ: Which algorithm computes all-pairs paths in Θ(V³)?",
    "answer": "Floyd-Warshall.",
    "path": "revision/graph-algorithms/floyd-warshall-and-shortest-path-comparison.md",
    "githubUrl": "https://github.com/Amithgowda0903/DataStructures_Deployed/blob/main/site/revision/graph-algorithms/floyd-warshall-and-shortest-path-comparison.md"
  }
];
