### Singly Linked List
```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

struct Node *head = NULL;

void insertBegin(int value) {
    struct Node *newNode = malloc(sizeof(struct Node));

    newNode->data = value;
    newNode->next = head;

    head = newNode;
}

void insertEnd(int value) {
    struct Node *newNode = malloc(sizeof(struct Node));

    newNode->data = value;
    newNode->next = NULL;

    if (head == NULL) {
        head = newNode;
        return;
    }

    struct Node *temp = head;

    while (temp->next != NULL)
        temp = temp->next;

    temp->next = newNode;
}

void insertPosition(int pos, int value) {
    if (pos == 0) {
        insertBegin(value);
        return;
    }

    struct Node *temp = head;

    for (int i = 0; i < pos - 1 && temp != NULL; i++)
        temp = temp->next;

    if (temp == NULL)
        return;

    struct Node *newNode = malloc(sizeof(struct Node));

    newNode->data = value;
    newNode->next = temp->next;

    temp->next = newNode;
}

void deleteBegin() {
    if (head == NULL)
        return;

    struct Node *temp = head;

    head = head->next;

    free(temp);
}

void deleteEnd() {
    if (head == NULL)
        return;

    if (head->next == NULL) {
        free(head);
        head = NULL;
        return;
    }

    struct Node *temp = head;

    while (temp->next->next != NULL)
        temp = temp->next;

    free(temp->next);
    temp->next = NULL;
}

void deletePosition(int pos) {
    if (head == NULL)
        return;

    if (pos == 0) {
        deleteBegin();
        return;
    }

    struct Node *temp = head;

    for (int i = 0; i < pos - 1 && temp->next != NULL; i++)
        temp = temp->next;

    if (temp->next == NULL)
        return;

    struct Node *del = temp->next;

    temp->next = del->next;

    free(del);
}

void display() {
    struct Node *temp = head;

    while (temp != NULL) {
        printf("%d ", temp->data);
        temp = temp->next;
    }

    printf("\n");
}

void printReverse(struct Node *node) {
    if (node == NULL)
        return;

    printReverse(node->next);
    printf("%d ", node->data);
}

int main() {
    insertEnd(10);
    insertEnd(20);
    insertEnd(30);

    insertBegin(5);
    insertPosition(2, 15);

    display();

    deleteBegin();
    deleteEnd();
    deletePosition(1);

    display();

    printReverse(head);

    return 0;
}
```

### Doubly Linked List
```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *prev;
    struct Node *next;
};

struct Node *head = NULL;

void insertBegin(int value) {
    struct Node *newNode = malloc(sizeof(struct Node));

    newNode->data = value;
    newNode->prev = NULL;
    newNode->next = head;

    if (head != NULL)
        head->prev = newNode;

    head = newNode;
}

void insertEnd(int value) {
    struct Node *newNode = malloc(sizeof(struct Node));

    newNode->data = value;
    newNode->next = NULL;

    if (head == NULL) {
        newNode->prev = NULL;
        head = newNode;
        return;
    }

    struct Node *temp = head;

    while (temp->next != NULL)
        temp = temp->next;

    temp->next = newNode;
    newNode->prev = temp;
}

void deleteBegin() {
    if (head == NULL)
        return;

    struct Node *temp = head;

    head = head->next;

    if (head != NULL)
        head->prev = NULL;

    free(temp);
}

void deleteEnd() {
    if (head == NULL)
        return;

    struct Node *temp = head;

    while (temp->next != NULL)
        temp = temp->next;

    if (temp->prev != NULL)
        temp->prev->next = NULL;
    else
        head = NULL;

    free(temp);
}

void display() {
    struct Node *temp = head;

    while (temp != NULL) {
        printf("%d ", temp->data);
        temp = temp->next;
    }

    printf("\n");
}

int main() {
    insertEnd(10);
    insertEnd(20);
    insertEnd(30);

    insertBegin(5);

    display();

    deleteBegin();
    deleteEnd();

    display();

    return 0;
}
```

### Circular Linked List
```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

struct Node *head = NULL;

void insert(int value) {
    struct Node *newNode = malloc(sizeof(struct Node));

    newNode->data = value;

    if (head == NULL) {
        head = newNode;
        newNode->next = head;
        return;
    }

    struct Node *temp = head;

    while (temp->next != head)
        temp = temp->next;

    temp->next = newNode;
    newNode->next = head;
}

void deleteNode(int value) {
    if (head == NULL)
        return;

    struct Node *current = head;
    struct Node *previous = NULL;

    if (head->data == value && head->next == head) {
        head = NULL;
        free(current);
        return;
    }

    do {
        if (current->data == value)
            break;

        previous = current;
        current = current->next;
    } while (current != head);

    if (current->data != value)
        return;

    if (current == head) {
        struct Node *last = head;

        while (last->next != head)
            last = last->next;

        head = head->next;
        last->next = head;
    } else {
        previous->next = current->next;
    }

    free(current);
}

void display() {
    if (head == NULL)
        return;

    struct Node *temp = head;

    do {
        printf("%d ", temp->data);
        temp = temp->next;
    } while (temp != head);

    printf("\n");
}

int main() {
    insert(10);
    insert(20);
    insert(30);

    display();

    deleteNode(20);

    display();

    return 0;
}
```