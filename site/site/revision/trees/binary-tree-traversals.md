# Binary tree traversals

DFS orders are pre/in/postorder; level order uses BFS.

## Concepts

- Preorder root,left,right; inorder left,root,right; postorder left,right,root.
- Level order visits each depth from left to right using queue.
- Inorder is sorted only for a BST. Postorder processes children before parent.
- Distinct keys: inorder+preorder or inorder+postorder uniquely reconstruct tree. Preorder+postorder generally insufficient.
- DFS recursion uses stack proportional to height; BFS queue proportional to maximum width.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Pre/in/postorder | Θ(n) | O(h+1) auxiliary |
| Level order | Θ(n) | O(w) auxiliary |

## Dry run

Root A with left B (left D) and right C: pre A B D C; in D B A C; post D B C A; level A B C D.

## Exam traps

Inorder is not sorted for arbitrary binary tree.

## Python example

```python
from collections import deque
def preorder(r):
    if r:
        yield r.key
        yield from preorder(r.left)
        yield from preorder(r.right)
def inorder(r):
    if r:
        yield from inorder(r.left)
        yield r.key
        yield from inorder(r.right)
def postorder(r):
    if r:
        yield from postorder(r.left)
        yield from postorder(r.right)
        yield r.key
def levelorder(r):
    q = deque([r]) if r else deque()
    while q:
        u = q.popleft()
        yield u.key
        if u.left: q.append(u.left)
        if u.right: q.append(u.right)
```

## Practice

MCQ: Which traversal visits children before parent?

<details><summary>Show answer</summary>

Postorder.

</details>
