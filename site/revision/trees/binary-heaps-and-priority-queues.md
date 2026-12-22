# Binary heaps and priority queues

A heap is a complete binary tree with parent-child ordering.

## Concepts

- Min-heap parent ≤ children; max-heap parent ≥ children.
- Zero-indexed parent=(i−1)//2 for i>0; children 2i+1 and 2i+2.
- Insert at end and sift up; remove root by replacing with last element and sift down.
- Bottom-up heapify is Θ(n); repeated insertion O(n log n).
- Python heapq implements min-heap.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Peek | Θ(1) | Root |
| Insert/extract | O(log n) | Sift |
| Heapify | Θ(n) | Bottom-up |
| Arbitrary search | Θ(n) worst | Not a BST |

## Dry run

Min-heap [2,4,7,9], insert 1 → [1,2,7,9,4].

## Exam traps

Heap array is not fully sorted.

## Python example

```python
import heapq
h = [7,2,9,4]
heapq.heapify(h)
heapq.heappush(h,1)
print(heapq.heappop(h),h[0])
```

## Practice

NAT: Children of index 4?

<details><summary>Show answer</summary>

9 and 10 if present.

</details>
