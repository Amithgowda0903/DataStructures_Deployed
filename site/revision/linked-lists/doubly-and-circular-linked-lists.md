# Doubly and circular linked lists

Doubly linked nodes have two links; circular lists wrap tail to head.

## Concepts

- Doubly list supports forward and backward traversal and deletion of a known node in constant time.
- Head/tail allow both endpoint operations in constant time; extra prev reference per node.
- Circular singly list: tail.next=head. With tail pointer, head is immediately available.
- Stop traversal when returning to head, not None. Empty list is separate.
- Sentinels simplify boundary handling without changing complexity.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Doubly delete known node | Θ(1) | Update both neighbors |
| Index/search | Θ(n) worst | Traversal |
| Circular traversal | Θ(n) | Θ(1) auxiliary |

## Dry run

A↔B↔C; delete B: A.next=C, C.prev=A.

## Exam traps

Remember to update head/tail for endpoints.

## Python example

```python
class DNode:
    def __init__(self, x):
        self.value = x
        self.prev = self.next = None
def unlink(head, tail, node):
    if node.prev: node.prev.next = node.next
    else: head = node.next
    if node.next: node.next.prev = node.prev
    else: tail = node.prev
    node.prev = node.next = None
    return head, tail
a,b = DNode(1),DNode(2)
a.next,b.prev = b,a
head,tail = unlink(a,b,a)
print(head.value,tail.value)
```

## Practice

MCQ: Delete a known node without finding predecessor?

<details><summary>Show answer</summary>

Doubly linked list.

</details>
