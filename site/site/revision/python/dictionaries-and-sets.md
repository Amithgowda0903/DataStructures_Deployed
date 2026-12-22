# Dictionaries and sets

Dictionaries map hashable keys to values; sets store distinct hashable elements.

## Concepts

- dict preserves insertion order in modern Python; set is not an ordered sequence and has no indexing.
- Keys/elements must be hashable: strings, numbers and tuples of hashable elements are valid; lists and dicts are not.
- d[key] raises KeyError if absent; d.get(key, default) returns default. Membership in a dict tests keys.
- Set operations: union |, intersection &, difference -, symmetric difference ^. {} is an empty dict; set() is empty set.
- Equal keys must have equal hashes; hash collisions do not imply equality.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Dict/set lookup, insert, delete | Expected Θ(1), worst Θ(n) | Hash based |
| Iterating n items | Θ(n) |  |
| Set intersection (sizes m,n) | Expected O(min(m,n)) | For ordinary Python sets |

## Dry run

Count ['a','b','a'] → {'a':2,'b':1}.

## Exam traps

Do not assume constant time is a guaranteed worst case or that set iteration sorts values.

## Python example

```python
counts = {}
for x in ["a", "b", "a"]:
    counts[x] = counts.get(x, 0) + 1
print(counts)
a, b = {1, 2, 3}, {2, 4}
print(a & b, a | b, a - b)
```

## Practice

MSQ: Which can be dictionary keys: list, integer, tuple of integers, set?

<details><summary>Show answer</summary>

Integer and tuple of integers.

</details>
