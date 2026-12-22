# Queue, deque and circular queue

FIFO removes oldest first; a deque allows both ends.

## Concepts

- Enqueue at rear; dequeue at front. collections.deque avoids shifting.
- Circular array wraps indices modulo capacity. With explicit size: empty size=0, full size=capacity; tail=(head+size)%capacity.
- One-empty-slot convention: empty front=rear, full (rear+1)%capacity=front; usable capacity is capacity−1.
- Priority queue removes by priority, not FIFO; use min-heap for minimum priority.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Deque append/popleft | Θ(1) | Both ends |
| List pop(0) | Θ(n) | Shifts |
| Circular enqueue/dequeue | Θ(1) | Θ(capacity) storage |

## Dry run

Capacity 4: enqueue A,B,C; dequeue A,B; enqueue D,E → C,D,E, wrapped.

## Exam traps

Do not mix full/empty conventions.

## Python example

```python
from collections import deque
q = deque(["A","B"])
print(q.popleft())
class CircularQueue:
    def __init__(self, capacity):
        if capacity <= 0: raise ValueError("capacity")
        self.a = [None]*capacity
        self.head = self.size = 0
    def enqueue(self, x):
        if self.size == len(self.a): raise OverflowError("full")
        self.a[(self.head+self.size)%len(self.a)] = x
        self.size += 1
    def dequeue(self):
        if not self.size: raise IndexError("empty")
        x = self.a[self.head]
        self.a[self.head] = None
        self.head = (self.head+1)%len(self.a)
        self.size -= 1
        return x
```

## Practice

NAT: Array capacity 7 with one-empty-slot convention?

<details><summary>Show answer</summary>

6 usable entries.

</details>
