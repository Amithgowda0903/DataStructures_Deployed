# Insertion sort

Insert each next element into the already-sorted prefix.

## Concepts

- Invariant: prefix before index i is sorted.
- Save key, shift larger previous values one position right, then place key.
- Best sorted: n−1 key comparisons; reverse sorted: n(n−1)/2 comparisons and shifts.
- Shifts equal inversion count. Performs well on almost sorted/small input.
- Stable when shifting only strictly larger elements; in-place.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Best | Θ(n) | Already sorted |
| Average/worst | Θ(n²) | Reverse worst |
| Auxiliary space | Θ(1) | In-place |
| Stability | Yes | Strict > shifts |

## Dry run

[5,2,4] → [2,5,4] → [2,4,5].

## Exam traps

Do not shift equal keys if stability is required.

## Python example

```python
def insertion_sort(a):
    for i in range(1,len(a)):
        key,j = a[i],i-1
        while j >= 0 and a[j] > key:
            a[j+1] = a[j]
            j -= 1
        a[j+1] = key
    return a
print(insertion_sort([5,2,4]))
```

## Practice

NAT: Shifts for [2,4,1,3]?

<details><summary>Show answer</summary>

3 inversions: (2,1),(4,1),(4,3).

</details>
