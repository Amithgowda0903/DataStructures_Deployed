# Merge sort

Sort halves recursively and merge sorted sequences.

## Concepts

- Merge compares heads of two sorted lists; consumes smaller; append remainder.
- Choose left on ties for stability. Standard array version needs Θ(n) auxiliary space.
- Time Θ(n log n) for all input orders in conventional implementation.
- Merge of lengths m,n uses at most m+n−1 comparisons for positive lengths.
- For power-of-two n, worst total comparisons n log₂ n−n+1.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Best/average/worst | Θ(n log n) | Conventional |
| Auxiliary space | Θ(n) | Temporary arrays; O(log n) recursion |
| Stable | Yes | Left on ties |
| In-place | No | Standard array implementation |

## Dry run

[4,1,3,2]→[4,1],[3,2]→[1,4],[2,3]→[1,2,3,4].

## Exam traps

Use indices rather than repeated pop(0) which would shift list elements.

## Python example

```python
def merge_sort(a):
    if len(a) <= 1: return a[:]
    mid = len(a)//2
    l,r = merge_sort(a[:mid]),merge_sort(a[mid:])
    i=j=0
    out=[]
    while i<len(l) and j<len(r):
        if l[i] <= r[j]:
            out.append(l[i]); i+=1
        else:
            out.append(r[j]); j+=1
    out.extend(l[i:])
    out.extend(r[j:])
    return out
print(merge_sort([4,1,3,2]))
```

## Practice

NAT: Worst comparisons merging lists of sizes 5 and 8?

<details><summary>Show answer</summary>

12.

</details>
