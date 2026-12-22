# Depth-first search (DFS)

Explore one branch deeply before backtracking.

## Concepts

- Recursive DFS uses call stack; iterative version uses explicit LIFO stack.
- Mark visited immediately on entry; for full traversal restart from unvisited vertices.
- Applications: reachability, connected components, detecting cycles, topological ordering.
- Undirected cycle: visited neighbor other than parent indicates cycle in simple graph. Directed cycle: edge to active (gray) vertex indicates cycle.
- DFS order depends on neighbor order and is not generally shortest path.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Adjacency list full traversal | Θ(V+E) | O(V) auxiliary |
| Adjacency matrix full traversal | Θ(V²) | O(V) auxiliary |
| Recursion depth | O(V) | Worst path graph |

## Dry run

A:[B,C], B:[D], C:[D] → A,B,D,C with listed neighbor order.

## Exam traps

A visited neighbor is not automatically a directed cycle; check active recursion stack.

## Python example

```python
def dfs(g,s):
    seen=set()
    order=[]
    def visit(u):
        seen.add(u)
        order.append(u)
        for v in g[u]:
            if v not in seen: visit(v)
    visit(s)
    return order
def components(g):
    seen=set()
    groups=[]
    for u in g:
        if u not in seen:
            group=[]
            stack=[u]
            seen.add(u)
            while stack:
                v=stack.pop()
                group.append(v)
                for w in g[v]:
                    if w not in seen:
                        seen.add(w)
                        stack.append(w)
            groups.append(group)
    return groups
print(dfs({"A":["B","C"],"B":["D"],"C":["D"],"D":[]},"A"))
```

## Practice

MSQ: DFS can determine reachability, detect cycles, guarantee minimum-edge paths?

<details><summary>Show answer</summary>

Reachability and cycle detection; not shortest paths in general.

</details>
