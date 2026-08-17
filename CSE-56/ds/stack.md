### Stack Using Array
```c
#include <stdio.h>

#define SIZE 5

int stack[SIZE];
int top = -1;

int isEmpty() {
    return top == -1;
}

int isFull() {
    return top == SIZE - 1;
}

void push(int value) {
    if (isFull()) {
        printf("Stack Overflow\n");
        return;
    }

    stack[++top] = value;
}

void pop() {
    if (isEmpty()) {
        printf("Stack Underflow\n");
        return;
    }

    printf("Popped: %d\n", stack[top--]);
}

void peek() {
    if (isEmpty())
        printf("Stack is empty\n");
    else
        printf("Top: %d\n", stack[top]);
}

void display() {
    if (isEmpty()) {
        printf("Stack is empty\n");
        return;
    }

    for (int i = top; i >= 0; i--)
        printf("%d ", stack[i]);

    printf("\n");
}

int main() {
    push(10);
    push(20);
    push(30);

    display();

    peek();

    pop();

    display();

    return 0;
}
```