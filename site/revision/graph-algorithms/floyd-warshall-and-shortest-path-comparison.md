# Floyd-Warshall and shortest-path comparison

All-pairs shortest paths via dynamic programming over allowed intermediate vertices.

## Concepts

- Initialize d[i][i]=0, direct edge weights (minimum for parallel edges), infinity for missing edges.
- Recurrence Dᵏ[i,j]=min(Dᵏ⁻¹[i,j], Dᵏ⁻¹[i,k]+Dᵏ⁻¹[k,j]); k is outermost loop.
- Negative edges allowed; negative diagonal after completion indicates negative cycle. Pairs that can reach and leave such cycle have unbounded costs.
- BFS unweighted single source; Dijkstra nonnegative weighted single source; Bellman-Ford negative weighted single source; Floyd-Warshall all pairs.
- DAG shortest path via topological relaxation allows negative edges with no cycles.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| BFS | Θ(V+E) | Unweighted |
| Dijkstra heap | O((V+E) log V) | Indexed heap; nonnegative |
| Bellman-Ford | O(VE) | Negative edges |
| Floyd-Warshall | Θ(V³) | Θ(V²) distance matrix |
| DAG relaxation | Θ(V+E) | Acyclic |

## Dry run

d[A,B]=9, d[A,C]=2, d[C,B]=3; using C improves d[A,B] to 5.

## Exam traps

k must be outer loop for standard in-place DP; infinity distinguishes missing edge from zero.

## Python example

```python
def floyd_warshall(n,edges):
    d=[[float("inf")]*n for _ in range(n)]
    for i in range(n): d[i][i]=0
    for u,v,w in edges: d[u][v]=min(d[u][v],w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                d[i][j]=min(d[i][j],d[i][k]+d[k][j])
    if any(d[i][i]<0 for i in range(n)):
        raise ValueError("negative cycle")
    return d
print(floyd_warshall(3,[(0,1,9),(0,2,2),(2,1,3)]))
```

## Practice

MCQ: Which algorithm computes all-pairs paths in Θ(V³)?

<details><summary>Show answer</summary>

Floyd-Warshall.

</details>
