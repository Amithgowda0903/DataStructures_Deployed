# Stack: LIFO and operations

A stack removes the newest item first.

## Concepts

- push inserts at top; pop removes top; peek reads top; is_empty checks size.
- Underflow: pop on empty stack. Overflow: insertion into a full fixed-capacity stack.
- Array stack uses list append/pop at end; linked stack uses head insertion/deletion.
- Applications: recursion, undo, expression evaluation, bracket matching and DFS.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Push | Amortized Θ(1) | Resize worst Θ(n) |
| Pop/peek | Θ(1) usual | Occasional shrink |
| Search | Θ(n) worst | Scan |
| Storage | Θ(n) | n items |

## Dry run

Push 4,7; pop→7; push 2; peek→2.

## Exam traps

pop(0) shifts all remaining elements.

## Python example

```python
class Stack:
    def __init__(self): self.items = []
    def push(self, x): self.items.append(x)
    def pop(self): return self.items.pop()
    def peek(self): return self.items[-1]
    def is_empty(self): return not self.items
s = Stack()
s.push(4)
s.push(7)
print(s.pop(), s.peek())
```

## Practice

NAT: Push 1,2,3; pop; push 4; pop; pop. Last popped?

<details><summary>Show answer</summary>

2.

</details>
