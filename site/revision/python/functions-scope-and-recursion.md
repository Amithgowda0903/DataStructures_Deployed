# Functions, scope and recursion

Functions bind arguments to local names; recursion solves a smaller instance until a base case.

## Concepts

- Python passes object references by assignment: mutating a list can affect the caller; rebinding a parameter does not.
- LEGB lookup: Local, Enclosing, Global, Built-in. Assignments inside a function normally create local names; global and nonlocal change binding scope.
- Default arguments are evaluated once at definition time; avoid mutable defaults such as [].
- *args collects positional arguments into tuple; **kwargs collects keyword arguments into dict.
- Recursive calls require progress toward a base case; stack depth determines auxiliary space. Python does not optimize tail recursion.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Factorial recursion | Θ(n) calls | Θ(n) stack |
| Iterative factorial | Θ(n) operations | Θ(1) auxiliary (unit-cost arithmetic) |

## Dry run

fact(3) → 3*fact(2) → 3*2*fact(1) → 6.

## Exam traps

Return is not print. A missing return yields None; recursion can exceed Python's recursion limit.

## Python example

```python
def factorial(n):
    if n < 0:
        raise ValueError("n must be nonnegative")
    if n <= 1:
        return 1
    return n * factorial(n - 1)

def append_value(value, items=None):
    if items is None:
        items = []
    items.append(value)
    return items

print(factorial(5), append_value(3))
```

## Practice

NAT: Maximum active factorial frames for factorial(4) with base n<=1?

<details><summary>Show answer</summary>

4: calls for 4,3,2,1.

</details>
