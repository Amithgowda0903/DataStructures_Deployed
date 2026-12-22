# Singly linked lists

Each node holds data and the next reference.

## Concepts

- Head identifies first node; final node points to None.
- Insert/delete at head is constant; inserting after known node is constant.
- Search and indexed access require traversal. Append is constant only with tail pointer.
- Reverse using prev, current, next; save next before rewriting current.next.
- Floyd cycle detection: slow moves one and fast two; meeting means cycle.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Index/search | Θ(n) worst | Traversal |
| Head insert/delete | Θ(1) | Pointer updates |
| Insert after known node | Θ(1) | Pointer updates |
| Reverse/cycle detection | Θ(n) | Θ(1) auxiliary |

## Dry run

A→B→C→None reverses to C→B→A→None.

## Exam traps

Tail deletion still needs predecessor in singly linked list.

## Python example

```python
class Node:
    def __init__(self, value, next=None):
        self.value, self.next = value, next
def push(head, x): return Node(x, head)
def insert_after(node, x): node.next = Node(x, node.next)
def delete_after(node):
    if node.next: node.next = node.next.next
def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast: return True
    return False
head = reverse(Node(1, Node(2, Node(3))))
print(head.value, has_cycle(head))
```

## Practice

MCQ: Delete last node with head and tail pointers: worst time?

<details><summary>Show answer</summary>

Θ(n), locate predecessor.

</details>
