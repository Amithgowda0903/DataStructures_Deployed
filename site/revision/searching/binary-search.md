# Binary search

Repeatedly halve a sorted search interval.

## Concepts

- Requires sorted data and efficient random access; invariant target (if present) remains in [lo,hi].
- Compare mid, then discard mid and one half; terminate when lo>hi.
- Worst floor(log₂ n)+1 midpoint checks for n≥1. Recursive uses O(log n) stack; iterative O(1).
- Duplicates: ordinary search returns any occurrence; lower bound finds first position ≥x, upper bound first >x.
- Python bisect_left and bisect_right implement these boundaries. Binary search on linked list lacks efficient indexing.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Best | Θ(1) | Middle match |
| Average/worst | Θ(log n) | Halving |
| Iterative space | Θ(1) | No recursion |
| Recursive space | O(log n) | Frames |

## Dry run

[2,4,6,8,10], x=8; mid=2(6), lo=3, mid=3(8) → 3.

## Exam traps

Wrong bounds can skip targets or cause infinite loops; update mid±1.

## Python example

```python
def binary_search(a,x):
    lo,hi = 0,len(a)-1
    while lo <= hi:
        mid = (lo+hi)//2
        if a[mid] == x: return mid
        if a[mid] < x: lo = mid+1
        else: hi = mid-1
    return -1
def lower_bound(a,x):
    lo,hi = 0,len(a)
    while lo < hi:
        mid = (lo+hi)//2
        if a[mid] < x: lo = mid+1
        else: hi = mid
    return lo
print(binary_search([2,4,6,8,10],8))
print(lower_bound([1,2,2,4],2))
```

## Practice

NAT: Maximum midpoint checks for n=32?

<details><summary>Show answer</summary>

6.

</details>
