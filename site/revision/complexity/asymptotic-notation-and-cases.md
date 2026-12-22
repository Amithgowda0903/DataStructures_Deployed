# Asymptotic notation and cases

Analyze growth with input size, not elapsed wall-clock time.

## Concepts

- O(g) is asymptotic upper bound; Ω(g) lower bound; Θ(g) both. A loose O(n²) bound can be true for Θ(n).
- Best, average and worst case describe inputs; O/Ω/Θ describe bounds and are not synonyms for those cases.
- Growth: 1 < log n < n < n log n < n² < n³ < 2ⁿ < n! for sufficiently large n.
- Ignore constant factors and lower-order terms. Sequential blocks add; independent nested blocks multiply; dependent loops require sums.
- Auxiliary space excludes input and usually output; total space includes them. Recursion frames, temporary slices and copies count.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| 3n²+2n+7 | Θ(n²) | Dominant term |
| log₂ n vs log₁₀ n | Θ(log n) | Constant factor |
| n²+2ⁿ | Θ(2ⁿ) | Exponential dominates |

## Dry run

T(n)=5n+3: Θ(n), also O(n²), but not Θ(n²).

## Exam traps

An average-case bound requires an input distribution; do not label every Ω bound best case.

## Python example

```python
def example(n):
    for i in range(n):
        for j in range(n):
            pass
    for i in range(n):
        pass
# Contributions n*n + n = Θ(n²)
```

## Practice

MSQ: If T(n)=7n+2, which hold: O(n), O(n²), Ω(n), Θ(n²)?

<details><summary>Show answer</summary>

First three.

</details>
