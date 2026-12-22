# Linear search

Scan each element until the target is found; no sorting requirement.

## Concepts

- Return index of first match, or −1 if absent.
- Best one comparison; worst n comparisons (last or absent).
- For uniformly distributed successful positions, average comparisons (n+1)/2.
- Works on arrays and linked lists; duplicates are handled by first-match convention.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Best | Θ(1) | First position |
| Average successful | Θ(n) | (n+1)/2 comparisons |
| Worst | Θ(n) | n comparisons |
| Auxiliary space | Θ(1) | Iterative |

## Dry run

[8,3,9,1], target 9: 8≠9,3≠9,9=9 → index 2.

## Exam traps

range(len(a)-1) skips the last item; use enumerate(a).

## Python example

```python
def linear_search(a,x):
    for i,v in enumerate(a):
        if v == x: return i
    return -1
print(linear_search([8,3,9,1],1))
```

## Practice

NAT: n=11, uniform successful position, expected comparisons?

<details><summary>Show answer</summary>

6.

</details>
