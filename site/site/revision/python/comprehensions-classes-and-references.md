# Comprehensions, classes and references

Comprehensions construct collections; classes bundle data and operations.

## Concepts

- [f(x) for x in data if p(x)] builds a list; set/dict comprehensions create corresponding collections; generator expression produces values lazily.
- A class defines behavior; __init__ initializes instance attributes; self refers to the instance. Class attributes are shared unless shadowed.
- Inheritance extends behavior; overriding replaces a method for a subclass. _name is convention, __name is name mangling, not strict privacy.
- Exceptions use try/except/finally. finally generally runs on exit even when an exception occurs.
- A shallow copy shares nested references; use independent construction or copy.deepcopy when appropriate.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| List comprehension over n | Θ(n) if body O(1) | Θ(n) output |
| Generator expression | Θ(n) to consume | O(1) streaming state (simple generator) |

## Dry run

[x*x for x in range(5) if x%2==0] → [0,4,16].

## Exam traps

A generator is consumed once; mutable class attributes can be shared unintentionally.

## Python example

```python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None

squares = [x*x for x in range(5) if x % 2 == 0]
print(squares)
g = (x*x for x in range(3))
print(list(g), list(g))
```

## Practice

MCQ: What is list(g) on the second consumption of a finite exhausted generator?

<details><summary>Show answer</summary>

[]

</details>
