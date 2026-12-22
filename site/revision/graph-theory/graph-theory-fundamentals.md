# Graph theory fundamentals

A graph G=(V,E) has vertices and edges representing connections.

## Concepts

- Undirected edges have no orientation; directed edges are ordered. Weighted edges carry costs. Simple graphs have no self-loops or parallel edges.
- Degree in undirected graph counts incident edges; sum of degrees = 2E. Directed sum indegrees = sum outdegrees = E.
- Walk may repeat vertices/edges; trail repeats no edge; simple path repeats no vertex; cycle closes without other repeated vertices.
- Connected means every pair has path. Directed strongly connected means mutually reachable; weakly connected ignores direction.
- Complete simple undirected graph: E=V(V−1)/2. Simple directed graph without loops max V(V−1). Bipartite iff no odd cycle (undirected).
- Tree is connected acyclic, E=V−1; forest with c components E=V−c. DAG is directed acyclic; may have multiple topological orders.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Complete graph edges | V(V−1)/2 | Undirected simple |
| Sum of degrees | 2E | Undirected |
| Tree edges | V−1 | Nonempty |
| Forest edges | V−c | c components |

## Dry run

V={A,B,C}, E={AB,BC}: degrees 1,2,1; sum=4=2E; connected tree.

## Exam traps

A graph with V−1 edges is not automatically a tree unless connected (or acyclic).

## Python example

```python
def degrees(g):
    return {u:len(neighbors) for u,neighbors in g.items()}
g={"A":["B"],"B":["A","C"],"C":["B"]}
print(degrees(g))
print(sum(degrees(g).values())//2)
```

## Practice

NAT: Maximum edges of simple undirected graph with 8 vertices?

<details><summary>Show answer</summary>

28.

</details>
