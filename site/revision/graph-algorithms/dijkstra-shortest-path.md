# Dijkstra shortest path

Single-source shortest path for nonnegative edge weights.

## Concepts

- Initialize source distance 0, others infinity. Extract minimum tentative distance; relax d[v] if d[u]+w(u,v)<d[v].
- With nonnegative edges, extracted minimum is final. Lazy heap can contain stale entries; skip when popped distance differs from current.
- Store parent on successful relaxation; unreachable vertices remain infinity.
- Negative edges invalidate greedy guarantee even without negative cycle. Zero weights are allowed.
- BFS is simpler for unweighted graphs; use Dijkstra for varying nonnegative weights.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Matrix/min scan | O(V²) | O(V) auxiliary |
| Binary heap (decrease-key) | O((V+E) log V) | O(V) heap |
| Lazy Python heap | O((V+E) log(V+E)) | O(V+E) auxiliary |

## Dry run

A→B 4, A→C 1, C→B 2: initially B=4,C=1; pop C, improve B=3; final B=3.

## Exam traps

Never mark final at first discovery; only extraction with minimum current distance.

## Python example

```python
import heapq
def dijkstra(g,s):
    if any(w<0 for edges in g.values() for _,w in edges):
        raise ValueError("negative weight")
    d={u:float("inf") for u in g}
    parent={u:None for u in g}
    d[s]=0
    h=[(0,s)]
    while h:
        du,u=heapq.heappop(h)
        if du!=d[u]: continue
        for v,w in g[u]:
            if du+w<d[v]:
                d[v]=du+w
                parent[v]=u
                heapq.heappush(h,(d[v],v))
    return d,parent
g={"A":[("B",4),("C",1)],"B":[],"C":[("B",2)]}
print(dijkstra(g,"A"))
```

## Practice

NAT: A→B=8, A→C=2, C→B=3: shortest A→B?

<details><summary>Show answer</summary>

5.

</details>
