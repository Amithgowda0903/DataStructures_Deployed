# Open addressing and collision resolution

Open addressing stores each key in a table slot and probes on collision.

## Concepts

- Linear probing: (h(k)+i) mod m, causes primary clustering.
- Quadratic probing: (h(k)+c₁i+c₂i²) mod m; can have secondary clustering; may not cover all slots.
- Double hashing: (h₁(k)+i h₂(k)) mod m; step must be relatively prime to m for full cycle.
- Load α=n/m ≤1; practical tables resize before full. Search checks probe sequence; stop on never-used slot, not tombstone.
- Deletion marks tombstones to preserve probe chains; insertion may reuse tombstone after checking duplicate.
- Uniform hashing expected unsuccessful probes ≤1/(1−α) for α<1; linear probing clustering has different bounds.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Search/insert/delete | Expected O(1) at bounded α under suitable hashing | Worst Θ(m) |
| Space | Θ(m) | All items inside table |

## Dry run

m=7, insert 10,17,24 (h=k mod 7): slots 3,4,5 with linear probing.

## Exam traps

Deleting slot 4 to empty would incorrectly hide key 24 from a search.

## Python example

```python
EMPTY = object()
DELETED = object()
class LinearHash:
    def __init__(self,m):
        if m <= 0: raise ValueError("capacity")
        self.a = [EMPTY]*m
    def put(self,k,v):
        first = None
        for i in range(len(self.a)):
            j = (hash(k)+i)%len(self.a)
            x = self.a[j]
            if x is DELETED:
                if first is None: first = j
            elif x is EMPTY:
                self.a[j if first is None else first] = (k,v)
                return
            elif x[0] == k:
                self.a[j] = (k,v)
                return
        if first is not None: self.a[first] = (k,v)
        else: raise OverflowError("full")
    def find(self,k):
        for i in range(len(self.a)):
            j = (hash(k)+i)%len(self.a)
            x = self.a[j]
            if x is EMPTY: break
            if x is not DELETED and x[0] == k: return j
        raise KeyError(k)
    def get(self,k): return self.a[self.find(k)][1]
    def delete(self,k): self.a[self.find(k)] = DELETED
```

## Practice

NAT: m=10, linear probing h=k%10; insert 18,28,38. Slot of 38?

<details><summary>Show answer</summary>

0.

</details>
