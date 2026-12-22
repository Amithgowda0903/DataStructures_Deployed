# Selection sort

Select the minimum unsorted element and swap into next position.

## Concepts

- Invariant: first i elements are sorted and are the i smallest.
- n−1 passes, exact comparisons n(n−1)/2 irrespective of input order.
- At most n−1 swaps (if skipping self-swaps); useful when writes are expensive.
- Standard swapping implementation is in-place and not stable: [2a,2b,1] → [1,2b,2a].

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Best/average/worst | Θ(n²) | Same comparisons |
| Swaps | O(n) | At most n−1 |
| Auxiliary space | Θ(1) | In-place |
| Stability | No | Standard swap version |

## Dry run

[4,2,3,1] → [1,2,3,4] after first swap, remaining passes still compare.

## Exam traps

Sorted input does not reduce number of comparisons.

## Python example

```python
def selection_sort(a):
    for i in range(len(a)-1):
        m = i
        for j in range(i+1,len(a)):
            if a[j] < a[m]: m = j
        if m != i: a[i],a[m] = a[m],a[i]
    return a
print(selection_sort([4,2,3,1]))
```

## Practice

NAT: Comparisons for n=9?

<details><summary>Show answer</summary>

36.

</details>
