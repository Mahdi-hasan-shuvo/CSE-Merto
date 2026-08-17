### Array Insertion Beginning
```c
#include <stdio.h>

int main() {
    int a[100], n, x;

    scanf("%d", &n);

    for (int i = 0; i < n; i++)
        scanf("%d", &a[i]);

    scanf("%d", &x);

    for (int i = n; i > 0; i--)
        a[i] = a[i - 1];

    a[0] = x;
    n++;

    for (int i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}
```

### Array Insertion End
```c
#include <stdio.h>

int main() {
    int a[100], n, x;

    scanf("%d", &n);

    for (int i = 0; i < n; i++)
        scanf("%d", &a[i]);

    scanf("%d", &x);

    a[n] = x;
    n++;

    for (int i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}
```

### Array Insertion Position
```c
#include <stdio.h>

int main() {
    int a[100], n, pos, x;

    scanf("%d", &n);

    for (int i = 0; i < n; i++)
        scanf("%d", &a[i]);

    scanf("%d %d", &pos, &x);

    for (int i = n; i > pos; i--)
        a[i] = a[i - 1];

    a[pos] = x;
    n++;

    for (int i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}
```

### Array Deletion Beginning
```c
#include <stdio.h>

int main() {
    int a[100], n;

    scanf("%d", &n);

    for (int i = 0; i < n; i++)
        scanf("%d", &a[i]);

    for (int i = 0; i < n - 1; i++)
        a[i] = a[i + 1];

    n--;

    for (int i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}
```


### Array Deletion End
```c
#include <stdio.h>

int main() {
    int a[100], n;

    scanf("%d", &n);

    for (int i = 0; i < n; i++)
        scanf("%d", &a[i]);

    n--;

    for (int i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}
```

### Array Deletion position
```c
#include <stdio.h>

int main() {
    int a[100], n, pos;

    scanf("%d", &n);

    for (int i = 0; i < n; i++)
        scanf("%d", &a[i]);

    scanf("%d", &pos);

    for (int i = pos; i < n - 1; i++)
        a[i] = a[i + 1];

    n--;

    for (int i = 0; i < n; i++)
        printf("%d ", a[i]);

    return 0;
}
```