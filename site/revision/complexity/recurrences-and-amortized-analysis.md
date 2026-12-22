# Recurrences and amortized analysis

A recurrence expresses recursive running time through smaller input sizes.

## Concepts

- T(n)=T(n−1)+Θ(1) → Θ(n); T(n)=T(n−1)+Θ(n) → Θ(n²).
- T(n)=T(n/2)+Θ(1) → Θ(log n); T(n)=2T(n/2)+Θ(n) → Θ(n log n).
- Master theorem (a≥1,b>1): compare f(n) with n^(log_b a). Polynomially smaller → Θ(n^log_b a); equal order → Θ(n^log_b a log n); polynomially larger with regularity → Θ(f(n)).
- Recursion tree: sum work at each level and leaves. Stack depth follows longest active chain, not total call count.
- Dynamic array geometric growth: copying 1+2+4+...+n is O(n) across n appends; amortized Θ(1) per append, individual worst Θ(n).

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| 2T(n/2)+1 | Θ(n) | Depth Θ(log n) |
| 2T(n/2)+n | Θ(n log n) | Depth Θ(log n) |
| T(n−1)+n | Θ(n²) | Depth Θ(n) |

## Dry run

For n=8 mergesort does Θ(8) work at each of 3 internal levels.

## Exam traps

Amortized is not average-case probability. Master theorem does not directly cover T(n−1).

## Python example

```python
def binary_rec(n):
    if n <= 1:
        return 1
    return binary_rec(n // 2) + 1

print(binary_rec(16))  # 5 active levels
```

## Practice

MCQ: Solve T(n)=4T(n/2)+n with constant base cost.

<details><summary>Show answer</summary>

Θ(n²), since n^(log₂4)=n² dominates.

</details>
