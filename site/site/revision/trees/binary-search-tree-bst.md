# Binary search tree (BST)

Distinct-key BST: all left keys < node < all right keys.

## Concepts

- Search chooses one subtree; insert at missing child.
- Delete leaf by removing, one-child node by replacing with child; two-child node by replacing with successor (min right subtree) or predecessor then deleting replacement.
- Minimum follows left links, maximum right; inorder is sorted.
- Balanced BST height Θ(log n); sorted insertion into ordinary BST yields n−1 height.
- AVL maintains absolute subtree height difference ≤1 using rotations.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Search/insert/delete | O(h+1) | Recursive stack O(h+1) |
| Balanced BST | O(log n) | Height bound |
| Skewed BST | Θ(n) worst | Linear height |
| Inorder | Θ(n) | O(h+1) stack |

## Dry run

Insert 8,3,10,6: root 8, left 3 with right 6, right 10; inorder 3,6,8,10.

## Exam traps

Local child comparisons alone do not validate whole BST.

## Python example

```python
class Node:
    def __init__(self,k):
        self.key = k
        self.left = self.right = None
def insert(r,k):
    if r is None: return Node(k)
    if k < r.key: r.left = insert(r.left,k)
    elif k > r.key: r.right = insert(r.right,k)
    return r
def search(r,k):
    while r and r.key != k:
        r = r.left if k < r.key else r.right
    return r
def delete(r,k):
    if r is None: return None
    if k < r.key: r.left = delete(r.left,k)
    elif k > r.key: r.right = delete(r.right,k)
    else:
        if not r.left: return r.right
        if not r.right: return r.left
        s = r.right
        while s.left: s = s.left
        r.key = s.key
        r.right = delete(r.right,s.key)
    return r
```

## Practice

NAT: Insert 1 through 8 in increasing order, ordinary BST height?

<details><summary>Show answer</summary>

7 edges.

</details>
