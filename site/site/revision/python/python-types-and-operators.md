# Python types and operators

Python variables reference objects; types belong to objects, not variable names.

## Concepts

- int, float, bool, str, tuple are immutable; list, dict and set are mutable. None represents absence of a value.
- / is true division; // floors toward negative infinity; % satisfies a = (a//b)*b + a%b. ** is exponentiation.
- Precedence: parentheses, exponentiation (right-associative), unary signs, *, /, //, %, +, -, comparisons, not, and, or. -2**2 = -4.
- == compares values; is compares identity. and/or short-circuit and return an operand, not necessarily a bool.
- Falsy values: None, False, numeric zero and empty containers. int('12') converts a string; input() returns str.

## Complexity and properties

| Operation / case | Bound / property | Notes |
| --- | --- | --- |
| Fixed-size arithmetic | Θ(1) under unit-cost model | Large Python integers have size-dependent costs |
| String concatenation | Θ(m+n) | New immutable string |

## Dry run

−7//3 = −3; −7%3 = 2; 2**3**2 = 512.

## Exam traps

Do not confuse floor division with truncation; True == 1 but identity is separate.

## Python example

```python
print(-7 // 3, -7 % 3)
print(2 ** 3 ** 2)
print([] or 5, 0 and 7)
print(3 < 4 < 5)
x = [1, 2]
y = x
print(x == y, x is y)
```

## Practice

NAT: What is -9 % 4?

<details><summary>Show answer</summary>

3, since -9 = (-3)*4 + 3.

</details>
