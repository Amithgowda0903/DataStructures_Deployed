# Divide and conquer

Divide into subproblems, solve recursively, combine answers.

## Concepts

- Base case prevents infinite recursion. Divide splits inputs; conquer solves subproblems; combine merges answers.
- Merge sort divides into balanced halves and combines by merging.
- Quick sort partitions around pivot, then recursively sorts both sides; combine is implicit.
- Binary search halves but only solves one subproblem; commonly classified decrease-and-conquer.
- Recurrence T(n)=aT(n/b)+f(n). Stack depth is longest active recursive chain.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Binary search | T(n)=T(n/2)+Θ(1) | Θ(log n) |
| Merge sort | T(n)=2T(n/2)+Θ(n) | Θ(n log n) |
| Quicksort worst | T(n)=T(n−1)+Θ(n) | Θ(n²) |

## Dry run

n=8 merge recursion levels: 8 → 4+4 → 2+2+2+2 → singletons.

## Exam traps

Recursion alone does not guarantee divide and conquer or logarithmic time.

## Python example

```python
def divide_sum(a,lo,hi):
    if lo >= hi: return 0
    if hi-lo == 1: return a[lo]
    mid = (lo+hi)//2
    return divide_sum(a,lo,mid)+divide_sum(a,mid,hi)
print(divide_sum([1,2,3,4],0,4))
```

## Practice

MCQ: Recurrence of divide_sum?

<details><summary>Show answer</summary>

2T(n/2)+Θ(1), hence Θ(n).

</details>
