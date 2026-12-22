# Loop counts and dependent sums

Count exact executions before simplifying asymptotically.

## Concepts

- for i in range(n): runs n times; a loop condition in a normal terminating while is checked iterations+1 times.
- Triangular loop j in range(i) contributes Σ i = n(n−1)/2. j in range(i+1) gives n(n+1)/2.
- Doubling i from 1 while i<n gives ceil(log₂ n) iterations for n≥1. Halving n with integer division until zero gives floor(log₂ n)+1 for n≥1.
- If inner work doubles with i (1,2,4,...), geometric total is Θ(n), not Θ(n log n).
- Harmonic loop: for i=1..n, j= i,2i,...≤n → Σ floor(n/i)=Θ(n log n).

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Σ i, i=0..n−1 | n(n−1)/2 | Θ(n²) |
| Σ 2^i, i=0..k | 2^(k+1)−1 | Θ(2^k) |
| Σ 1/i, i=1..n | Hₙ | Θ(log n) |

## Dry run

n=5: triangular inner counts 0+1+2+3+4=10. Doubling n=9: 1,2,4,8 → 4.

## Exam traps

Nested loops are not automatically quadratic. Account for updates, bounds and condition checks separately.

## Python example

```python
def count(n):
    c = 0
    for i in range(n):
        for j in range(i):
            c += 1
    return c

def geometric(n):
    i, c = 1, 0
    while i <= n:
        for j in range(i):
            c += 1
        i *= 2
    return c

print(count(5), geometric(8))
```

## Practice

NAT: For n=16, how many iterations in geometric(16)?

<details><summary>Show answer</summary>

31 = 1+2+4+8+16.

</details>
