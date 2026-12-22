# Quick sort

Partition around a pivot, then sort left and right subarrays.

## Concepts

- Lomuto partitions with pivot at final index; place ≤ pivot to left, greater to right.
- Balanced partitions: Θ(n log n); randomized pivot expected Θ(n log n); highly unbalanced partitions: Θ(n²).
- Fixed last/first pivot on sorted input (or all equal with this version) yields worst case.
- Standard in-place partition uses O(1) extra, but recursive stack expected O(log n) with random pivot on distinct keys and worst O(n).
- Standard swaps are not stable. Hoare partition has different returned boundary; do not mix its recursion ranges.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Best | Θ(n log n) | Balanced |
| Expected | Θ(n log n) | Random pivot, distinct keys |
| Worst | Θ(n²) | Unbalanced |
| Auxiliary | O(log n) balanced; O(n) worst | Call stack |
| Stable | No | Standard |

## Dry run

[4,2,5,1,3] pivot 3 → [2,1,3,4,5], recurse on both sides.

## Exam traps

Pivot's sorted location is fixed after Lomuto partition; exclude it from recursion.

## Python example

```python
def partition(a,lo,hi):
    pivot=a[hi]
    i=lo
    for j in range(lo,hi):
        if a[j] <= pivot:
            a[i],a[j]=a[j],a[i]
            i+=1
    a[i],a[hi]=a[hi],a[i]
    return i
def quick_sort(a,lo=0,hi=None):
    if hi is None: hi=len(a)-1
    if lo < hi:
        p=partition(a,lo,hi)
        quick_sort(a,lo,p-1)
        quick_sort(a,p+1,hi)
    return a
print(quick_sort([4,2,5,1,3]))
```

## Practice

NAT: Lomuto comparison count for sorted length 5, last pivot?

<details><summary>Show answer</summary>

10 = 4+3+2+1.

</details>
