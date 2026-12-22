# Lists, tuples, strings, slicing

Sequences support indexing and slicing; lists are mutable dynamic arrays.

## Concepts

- Negative index -1 means last element. Slice a[start:stop:step] excludes stop; a[::-1] creates a reversed copy.
- append adds one object; extend iterates over its argument; insert shifts subsequent elements; pop removes and returns; remove deletes first matching value.
- Tuple immutability does not make objects contained inside it immutable. Single-element tuple requires comma: (1,).
- Strings are immutable; join combines strings; split returns list. list.sort modifies the list and returns None; sorted returns a new list.
- A slice or list.copy is shallow. Assignment aliases the same object; nested objects may still be shared.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Index / length | Θ(1) | Θ(1) extra |
| List append / end pop | Amortized Θ(1) | Occasional resize |
| Insert/delete at position i | Θ(n-i) worst | Shifts elements |
| Slice of k elements | Θ(k) | Θ(k) space |
| Membership in list | Θ(n) worst | Linear scan |

## Dry run

a=[0,1,2,3,4]; a[1:4:2] → [1,3]; a[-2:] → [3,4].

## Exam traps

Never use [[0]*m]*n for independent rows: all rows alias one list.

## Python example

```python
a = [0, 1, 2, 3, 4]
print(a[1:4:2], a[::-1])
b = a[:]
b.append(9)
print(a, b)
matrix = [[0] * 3 for _ in range(2)]
matrix[0][0] = 1
print(matrix)
```

## Practice

MCQ: Does b=a[:] deep-copy nested lists?

<details><summary>Show answer</summary>

No; it copies only the outer list.

</details>
