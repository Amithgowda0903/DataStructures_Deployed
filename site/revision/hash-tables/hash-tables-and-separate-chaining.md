# Hash tables and separate chaining

Hashing maps keys to bucket indices, avoiding linear scanning on average.

## Concepts

- Hash function h(k) converts a key to index (e.g., k mod m). Collision: distinct keys map to same bucket.
- Separate chaining stores a collection per bucket. Load factor α=n/m can exceed 1.
- Under simple uniform hashing, expected search/insert-with-duplicate-check/delete O(1+α); worst Θ(n) if all collide.
- Resize and rehash to keep load bounded; keys must be rehashed for new bucket count.
- Good hash distributes inputs; equal keys must have equal hashes but same hash does not imply equality.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Search | Expected Θ(1) bounded α; worst Θ(n) | Chaining |
| Insert/update | Expected Θ(1) bounded α | Resize amortized if implemented |
| Space | Θ(m+n) | Buckets and entries |

## Dry run

m=5, keys 12,7,22 all hash to bucket 2; search compares within chain.

## Exam traps

Hash collisions are unavoidable when more distinct possible keys than buckets.

## Python example

```python
class HashTable:
    def __init__(self,m=11):
        if m <= 0: raise ValueError("bucket count")
        self.buckets = [[] for _ in range(m)]
    def put(self,k,v):
        b = self.buckets[hash(k)%len(self.buckets)]
        for i,(key,_) in enumerate(b):
            if key == k:
                b[i] = (k,v)
                return
        b.append((k,v))
    def get(self,k):
        for key,v in self.buckets[hash(k)%len(self.buckets)]:
            if key == k: return v
        raise KeyError(k)
    def delete(self,k):
        b = self.buckets[hash(k)%len(self.buckets)]
        for i,(key,_) in enumerate(b):
            if key == k:
                b.pop(i)
                return
        raise KeyError(k)
```

## Practice

NAT: 20 keys, 8 buckets. Load factor?

<details><summary>Show answer</summary>

2.5.

</details>
