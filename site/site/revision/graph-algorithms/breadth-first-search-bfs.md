# Breadth-first search (BFS)

Explore vertices layer by layer using a FIFO queue.

## Concepts

- Mark visited when enqueued, not when dequeued, to prevent duplicates.
- BFS finds shortest number of edges from source in unweighted/equal nonnegative-weight graphs.
- Store distance and parent on first discovery; reconstruct shortest path by following parents backward.
- Disconnected graph: one run visits reachable component; start BFS from each unvisited vertex for full traversal.
- Traversal order depends on neighbor order; distances do not.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Adjacency list full traversal | Θ(V+E) | O(V) auxiliary |
| Adjacency matrix full traversal | Θ(V²) | O(V) auxiliary |

## Dry run

A:[B,C], B:[D], C:[D], D:[] → A,B,C,D with distances 0,1,1,2.

## Exam traps

BFS is not shortest weighted path for unequal costs.

## Python example

```python
from collections import deque
def bfs(g,s):
    dist={s:0}
    parent={s:None}
    q=deque([s])
    order=[]
    while q:
        u=q.popleft()
        order.append(u)
        for v in g[u]:
            if v not in dist:
                dist[v]=dist[u]+1
                parent[v]=u
                q.append(v)
    return order,dist,parent
g={"A":["B","C"],"B":["D"],"C":["D"],"D":[]}
print(bfs(g,"A"))
```

## Practice

MCQ: Which structure ensures BFS layer order?

<details><summary>Show answer</summary>

FIFO queue.

</details>
