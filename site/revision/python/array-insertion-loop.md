# Array insertion loop

Insert a value by moving existing elements to the right.

## Concepts

- Dynamic arrays provide random access; Python lists store references.
- Insert at index i shifts n−i items; delete shifts n−i−1.
- Fixed arrays need spare capacity. Insert shifts backwards to avoid overwriting values.
- Nested lists need independent rows: [[0]*cols for _ in range(rows)].

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Access | Θ(1) | Direct index |
| Insert at i | Θ(n−i+1) | Θ(1) auxiliary, excluding resizing |
| Unsorted search | Θ(n) worst | Linear scan |

## Dry run

[4,8,9], insert 6 at index 1 → [4,6,8,9].

## Exam traps

Do not shift forward for insertion.

## Python example

```python
def insert(a, i, x):
    if not 0 <= i <= len(a): raise IndexError(i)
    a.append(None)
    for j in range(len(a)-1, i, -1):
        a[j] = a[j-1]
    a[i] = x
a = [4,8,9]
insert(a, 1, 6)
print(a)
```

## Practice

NAT: Length 10, insert at index 3: how many shifts?

<details><summary>Show answer</summary>

7.

</details>
