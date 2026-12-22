# Bellman-Ford shortest path

Single-source algorithm supports negative edges and detects reachable negative cycles.

## Concepts

- Initialize d[source]=0 and others infinity. Relax all edges up to V−1 passes; shortest simple path has at most V−1 edges.
- Stop early if no update. Another pass with possible relaxation from reachable vertex indicates reachable negative cycle.
- Negative edge is allowed; a reachable negative cycle makes shortest costs unbounded for vertices reachable from it.
- Directed graph representation uses edge list. An undirected negative edge creates a negative closed walk if traversable both ways.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Worst time | O(VE) | V−1 passes + detection |
| Best early exit | O(V+E) | Initialization + one pass |
| Auxiliary | Θ(V) | Distances and parents |

## Dry run

A→B=5, A→C=2, C→B=−4 → d[B]=−2.

## Exam traps

Do not report a cycle unreachable from source as source-reachable.

## Python example

```python
def bellman_ford(n,edges,s):
    d=[float("inf")]*n
    d[s]=0
    for _ in range(n-1):
        changed=False
        for u,v,w in edges:
            if d[u]!=float("inf") and d[u]+w<d[v]:
                d[v]=d[u]+w
                changed=True
        if not changed: break
    if any(d[u]!=float("inf") and d[u]+w<d[v]
           for u,v,w in edges):
        raise ValueError("reachable negative cycle")
    return d
print(bellman_ford(3,[(0,1,5),(0,2,2),(2,1,-4)],0))
```

## Practice

MCQ: Which supports negative weights: Dijkstra or Bellman–Ford?

<details><summary>Show answer</summary>

Bellman–Ford, assuming finite paths for the queried vertices.

</details>
