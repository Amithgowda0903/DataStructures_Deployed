# Sorting comparison and invariants

Compare algorithms by time, memory, stability, swaps and adaptivity.

## Concepts

- Stable sort preserves original order of equal keys. In-place typically uses O(1) auxiliary storage for iterative methods; recursion stack must be stated separately.
- Adaptive: benefits from presortedness (optimized bubble and insertion). Selection does not.
- Comparison sorting lower bound Ω(n log n) comparisons worst case for distinct keys, from decision tree n! leaves.
- Inversions count pairs i<j with a[i]>a[j]; maximum n(n−1)/2, minimum zero.
- Python sorted/list.sort are stable; built-in Timsort is adaptive.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Selection | Θ(n²) all cases | Unstable; O(1) extra |
| Bubble optimized | Θ(n) / Θ(n²) / Θ(n²) | Stable; O(1) |
| Insertion | Θ(n) / Θ(n²) / Θ(n²) | Stable; O(1) |
| Merge | Θ(n log n) all cases | Stable; Θ(n) extra |
| Quick | Θ(n log n) / expected Θ(n log n) / Θ(n²) | Unstable; stack O(n) worst |

## Dry run

Stable sort of [(2,'a'),(1,'x'),(2,'b')] by key → [(1,'x'),(2,'a'),(2,'b')].

## Exam traps

Average quicksort assumes appropriate input distribution or random pivot; equal keys need special handling.

## Python example

```python
records = [(2,"a"),(1,"x"),(2,"b")]
print(sorted(records,key=lambda x:x[0]))
def inversions(a):
    return sum(a[i]>a[j] for i in range(len(a))
               for j in range(i+1,len(a)))
print(inversions([3,2,1]))
```

## Practice

MSQ: Standard stable sorts: selection, bubble, insertion, merge, quick?

<details><summary>Show answer</summary>

Bubble (strict swaps), insertion, merge (left on ties).

</details>
