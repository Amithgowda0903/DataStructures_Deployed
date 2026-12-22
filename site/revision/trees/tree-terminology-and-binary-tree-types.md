# Tree terminology and binary tree types

A rooted tree organizes vertices into parent-child relationships.

## Concepts

- Root has no parent, leaf no children, depth is root-to-node edge count; height is longest downward path in edges (leaf 0).
- A nonempty tree with n vertices has n−1 edges and unique simple paths.
- Binary: at most two children. Full: each node 0 or 2. Complete: all levels filled except last, left to right. Perfect: full with equal leaf depths.
- Depth d has at most 2^d nodes; height h max 2^(h+1)−1 and min h+1 nodes. Complete height floor(log₂ n).
- Any nonempty binary tree: count(leaves)=count(two-child nodes)+1. Full tree with I internal nodes has 2I+1 total.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Count nodes | Θ(n) | DFS stack O(h+1) |
| Complete tree height | Θ(log n) | Edge convention |
| Skewed tree height | n−1 | Worst height |

## Dry run

Perfect height 3: 1+2+4+8=15 nodes, 8 leaves.

## Exam traps

Full ≠ complete ≠ perfect.

## Python example

```python
class TreeNode:
    def __init__(self, key, left=None, right=None):
        self.key,self.left,self.right = key,left,right
def height(r):
    if r is None: return -1
    return 1+max(height(r.left),height(r.right))
root = TreeNode(1,TreeNode(2),TreeNode(3))
print(height(root))
```

## Practice

NAT: Full binary tree has 11 internal nodes; leaves?

<details><summary>Show answer</summary>

12.

</details>
