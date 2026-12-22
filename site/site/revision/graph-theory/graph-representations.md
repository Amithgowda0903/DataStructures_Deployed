# Graph representations

Choose adjacency matrix, adjacency list or edge list based on density and operations.

## Concepts

- Adjacency matrix V×V stores edge presence/weight; undirected matrices are symmetric.
- Adjacency list stores neighbors; undirected edges appear twice; directed edges once.
- Edge list stores (u,v) or (u,v,w), useful for Bellman-Ford.
- Sparse graph favors lists; dense graph may favor matrix. Matrix gives O(1) edge lookup; lists O(deg(u)) unless using sets/maps.
- Weighted zero-cost edge must be distinguished from absent edge (e.g., None or infinity).

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Matrix storage | Θ(V²) | Edge test Θ(1) |
| List storage | Θ(V+E) | Neighbor iteration Θ(deg(u)) |
| Edge list storage | Θ(E) | Edge scan Θ(E) |
| Matrix traversal all vertices | Θ(V²) | Scan rows |

## Dry run

Undirected A−B, A−C: lists A:[B,C], B:[A], C:[A]. Matrix rows [0,1,1],[1,0,0],[1,0,0].

## Exam traps

Do not count duplicated undirected list entries as two graph edges.

## Python example

```python
def adjacency_list(n,edges,directed=False):
    g=[[] for _ in range(n)]
    for u,v in edges:
        g[u].append(v)
        if not directed: g[v].append(u)
    return g
def adjacency_matrix(n,edges,directed=False):
    m=[[0]*n for _ in range(n)]
    for u,v in edges:
        m[u][v]=1
        if not directed: m[v][u]=1
    return m
print(adjacency_list(3,[(0,1),(0,2)]))
```

## Practice

NAT: Undirected graph has 15 edges; number of adjacency-list neighbor entries?

<details><summary>Show answer</summary>

30 (simple graph).

</details>
