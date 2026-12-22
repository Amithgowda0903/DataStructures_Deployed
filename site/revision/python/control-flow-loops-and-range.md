# Control flow, loops and range

Use conditionals, for loops and while loops; range excludes its stop.

## Concepts

- range(start, stop, step) supports negative nonzero steps; range(5) generates 0 through 4.
- break exits the innermost loop; continue skips to its next iteration; pass does nothing.
- Loop else executes if the loop terminates normally, including zero iterations, but not if break occurs.
- enumerate yields index/value; zip stops at the shortest input by default.
- Python indentation determines blocks; a while loop may be infinite if its condition never becomes false.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| range object | Θ(1) space | Iteration Θ(k) |
| Two independent n loops | Θ(n) | Add counts |
| Two nested n loops | Θ(n²) | Multiply counts if independent |

## Dry run

range(8, 1, -2) yields 8, 6, 4, 2 (four values).

## Exam traps

Do not include stop; changing the loop variable inside a for loop does not change the next range value.

## Python example

```python
for i in range(8, 1, -2):
    print(i)
for i in range(4):
    if i == 2:
        break
else:
    print("Completed")
for index, value in enumerate(["a", "b"]):
    print(index, value)
```

## Practice

NAT: How many iterations does range(2, 15, 3) perform?

<details><summary>Show answer</summary>

5: 2, 5, 8, 11, 14.

</details>
