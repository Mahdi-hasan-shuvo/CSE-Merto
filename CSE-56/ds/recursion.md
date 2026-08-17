### Sum of 1 to n
```c
#include <stdio.h>

int sum(int n) {
    if (n == 0)
        return 0;

    return n + sum(n - 1);
}

int main() {
    int n;

    scanf("%d", &n);

    printf("%d\n", sum(n));

    return 0;
}
```

### Fibonacci
```c
#include <stdio.h>

int fibonacci(int n) {
    if (n <= 1)
        return n;

    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    int n;

    scanf("%d", &n);

    for (int i = 0; i < n; i++)
        printf("%d ", fibonacci(i));

    return 0;
}
```