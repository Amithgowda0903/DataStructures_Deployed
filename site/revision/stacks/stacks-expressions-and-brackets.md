# Stacks: expressions and brackets

Stacks support expression conversion, evaluation and nested matching.

## Concepts

- Infix A+B, prefix +AB, postfix AB+.
- Postfix: push operands; operator pops right then left operand, applies operation and pushes result.
- Infix to postfix: output operands, push opening parentheses, pop operators through matching opening parenthesis on closing.
- For incoming operator pop higher precedence and equal precedence if incoming operator is left-associative. Exponentiation is right-associative.
- Bracket matching pushes opens, checks matching top for closing, requires empty stack at end.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Postfix evaluation | Θ(n) | O(n) stack |
| Matching brackets | Θ(n) | O(n) stack |

## Dry run

8 3 - 2 * → [8,3] → [5] → [5,2] → [10].

## Exam traps

Subtraction/division require correct operand order.

## Python example

```python
import operator
def postfix(tokens):
    ops = {"+":operator.add,"-":operator.sub,
           "*":operator.mul,"/":operator.truediv}
    s = []
    for t in tokens:
        if t in ops:
            b, a = s.pop(), s.pop()
            s.append(ops[t](a,b))
        else: s.append(int(t))
    if len(s) != 1: raise ValueError("invalid")
    return s[0]
def balanced(text):
    s = []
    pairs = {")":"(", "]":"[", "}":"{"}
    for c in text:
        if c in "([{": s.append(c)
        elif c in pairs:
            if not s or s.pop() != pairs[c]: return False
    return not s
print(postfix("8 3 - 2 *".split()), balanced("([])"))
```

## Practice

MCQ: AB+C* is which infix?

<details><summary>Show answer</summary>

(A+B)*C.

</details>
