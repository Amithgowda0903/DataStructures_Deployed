# Bubble sort

Repeatedly swap adjacent out-of-order elements; maximum bubbles to end.

## Concepts

- After pass i, largest i+1 items are fixed in suffix.
- Optimized variant stops if a complete pass makes no swaps; best n−1 comparisons.
- Worst comparisons n(n−1)/2. Adjacent swaps equal inversion count (pairs i<j with a[i]>a[j]).
- Stable when swapping strictly greater values, in-place.
- Without early exit best also Θ(n²).

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Best optimized | Θ(n) | Already sorted |
| Average/worst | Θ(n²) | Worst n(n−1)/2 comparisons |
| Auxiliary space | Θ(1) | In-place |
| Stability | Yes | Strict > swap |

## Dry run

[3,1,2] → [1,3,2] → [1,2,3]; next pass no swaps.

## Exam traps

Use range(end), not range(end-i) before i is defined.

## Python example

```python
def bubble_sort(a):
    for end in range(len(a)-1,0,-1):
        swapped = False
        for i in range(end):
            if a[i] > a[i+1]:
                a[i],a[i+1] = a[i+1],a[i]
                swapped = True
        if not swapped: break
    return a
print(bubble_sort([3,1,2]))
```

## Practice

NAT: Adjacent swaps for [4,3,2,1]?

<details><summary>Show answer</summary>

6.

</details>
