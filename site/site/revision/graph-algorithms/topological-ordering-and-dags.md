# Topological ordering and DAGs

Topological order places every directed edge u→v with u before v.

## Concepts

- A topological order exists exactly when graph is a DAG.
- Kahn's algorithm counts indegrees, queues zero-indegree vertices, removes them and reduces their neighbors' indegrees.
- If fewer than V vertices processed, a directed cycle exists.
- DFS reverse finishing order also works for DAG, with cycle detection.
- DAG shortest paths can relax outgoing edges in topological order even with negative weights.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Kahn algorithm | Θ(V+E) | O(V) auxiliary |
| DAG shortest paths | Θ(V+E) | Topological order |

## Dry run

A→C, B→C: A,B,C or B,A,C are valid.

## Exam traps

Not every DAG has a unique ordering; more than one zero-indegree choice implies alternatives.

## Python example

```python
from collections import deque
def topo(g):
    indeg={u:0 for u in g}
    for u in g:
        for v in g[u]: indeg[v]+=1
    q=deque(u for u in g if indeg[u]==0)
    out=[]
    while q:
        u=q.popleft()
        out.append(u)
        for v in g[u]:
            indeg[v]-=1
            if indeg[v]==0: q.append(v)
    if len(out)!=len(g): raise ValueError("cycle")
    return out
print(topo({"A":["C"],"B":["C"],"C":[]}))
```

## Practice

NAT: How many topological orders for A→C and B→C only?

<details><summary>Show answer</summary>

2.

</details>
