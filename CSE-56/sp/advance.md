# Structured Programming - Advance
This resource covers:
- Fundamentals
- Control Flow (`for`, `while`, `if-else`)
- Arrays (1D, 2D, Pascal's Triangle, diagonal search, sorting)
- Strings (counting, capitalizing, searching, reversing, case-swap)
- Functions (value passing, recursion)
- Pointers (string compare/copy, pattern printing)
- Structures (employee records, array of structures)

---

## Array

### 1. Find the biggest number among n inputs
```c
#include<stdio.h>
int main()
{
    int a[100],n, max_element = 0;
    scanf("%d",&n);
    for(int i=0;i<n;i++)
    {
        scanf("%d",&a[i]);
    }
    for(int i=1;i<n;i++)
    {
        if(max_element < a[i])
        {
            max_element = a[i];
        }
    }
    printf("The biggest number is: %d",max_element);
    return 0;
}
```

### 2. Print n numbers in descending order
```c
#include<stdio.h>

int main()
{
    int n;
    scanf("%d", &n);

    int a[100];

    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }
    //Selection Sort
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (a[i] < a[j]) {
                int b = a[i];
                a[i] = a[j];
                a[j] = b;
            }
        }
    }

    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }

    return 0;
}
```

### 3. Input/display a 2D array
```c
#include<stdio.h>

int main()
{
    int a[3][3];

    printf("enter values:\n");

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            scanf("%d", &a[i][j]);
        }
    }

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", a[i][j]);
        }
        printf("\n");
    }

    return 0;
}
```

### 4. Pascal's Triangle using a 2D array
```c
#include<stdio.h>

int main()
{
    int n;
    scanf("%d", &n);

    int a[n][n];

    for (int i = 0; i < n; i++) {
        for (int s = 1; s <= n - i; s++)
            printf(" ");

        for (int j = 0; j <= i; j++) {
            if (j == 0 || j == i)
                a[i][j] = 1;
            else
                a[i][j] = a[i - 1][j - 1] + a[i - 1][j];

            printf("%d ", a[i][j]);
        }

        printf("\n");
    }

    return 0;
}
// Input: 5
// output:
//      1 
//     1 1 
//    1 2 1 
//   1 3 3 1 
//  1 4 6 4 1
```

### 5. Biggest element on the main diagonal of a 5x5 matrix
```c
#include<stdio.h>

int main()
{
    int a[5][5];

    for (int i = 0; i < 5; i++) {
        for (int j = 0; j < 5; j++)
            scanf("%d", &a[i][j]);
    }

    for (int i = 0; i < 5; i++) {
        for (int j = 0; j < 5; j++)
            printf("%d ", a[i][j]);
        printf("\n");
    }
    int max_elm = 0;
    
    for (int i = 0; i < 5; i++) {
        int j = i;

        if (max_elm < a[i][j])
            max_elm = a[i][j];
    }

    printf("Biggest diagonal element = %d", max_elm);

    return 0;
}
```

---

## String

### 1. Count words and characters (excluding spaces)
```c
#include<stdio.h>
#include<string.h>

int main()
{
    char a[100];

    fgets(a, sizeof(a), stdin);

    int len = strlen(a);
    int count = 1;
    int j = 0;

    for (int i = 0; i < len; i++) {
        if (a[i] == ' ')
            count++;
    }

    printf("The number of words = %d\n", count);


    int s = len - count - 1;

    printf("The number of characters except spaces = %d", s);

    return 0;
}
```

### 2. Count vowels, consonants, digits, and special symbols
```c
#include<stdio.h>
#include<string.h>

int main()
{
    char a[100];

    fgets(a, sizeof(a), stdin);

    int len = strlen(a);
    int vow = 0;
    int con = 0;
    int dig = 0;
    int sym = 0;
    int sps = 0;

    for (int i = 0; i < len; i++) {
        if (a[i] == 'a' || a[i] == 'A' || a[i] == 'e' || a[i] == 'E' ||
            a[i] == 'i' || a[i] == 'I' || a[i] == 'o' || a[i] == 'O' ||
            a[i] == 'u' || a[i] == 'U')
            vow++;
        else if ((a[i] >= 'a' && a[i] <= 'z') || (a[i] >= 'A' && a[i] <= 'Z'))
            con++;
        else if (a[i] >= '0' && a[i] <= '9')
            dig++;
        else if (a[i] == ' ')
            sps++;
        else if (a[i] != '\n')
            sym++;
    }

    printf("The number of vowels = %d\n", vow);
    printf("The number of consonants = %d\n", con);
    printf("The number of digits = %d\n", dig);
    printf("The number of symbols = %d", sym);

    return 0;
}
```

### 3. Capitalize the first letter of each word
```c
#include<stdio.h>
#include<string.h>

int main()
{
    char a[100];

    printf("Enter a string: ");
    fgets(a, sizeof(a), stdin);

    int l = strlen(a);

    for (int i = 0; i < l; i++) {
        if (i == 0) {
            if (a[i] >= 'a' && a[i] <= 'z')
                a[i] = a[i] - 32;
            continue;
        }

        if (a[i] == ' ') {
            ++i;

            if (a[i] >= 'a' && a[i] <= 'z') {
                a[i] = a[i] - 32;
                continue;
            }
        }
        else {
            if (a[i] >= 'A' && a[i] <= 'Z')
                a[i] = a[i] + 32;
        }
    }

    printf("Capitalize string is: %s", a);

    return 0;
}
```

### 4. Search a character in a string
```c
#include<stdio.h>
#include<string.h>

int main()
{
    char a[100], ch;

    printf("Enter the string: ");
    fgets(a, sizeof(a), stdin);

    printf("Enter the character: ");
    scanf("%c", &ch);

    int len = strlen(a);
    int j = 0;

    for (int i = 0; i < len; i++) {
        if (a[i] == ch)
            j = 1;
    }

    if (j == 1)
        printf("%c is found", ch);
    else
        printf("%c is not found", ch);

    return 0;
}
```

### 5. Reverse a string
```c
#include<stdio.h>
#include<string.h>

int main()
{
    char a[100];

    printf("Enter a string: ");
    fgets(a, sizeof(a), stdin);

    int l = strlen(a);

    if (a[l - 1] == '\n')
        a[l - 1] = '\0';

    l = strlen(a);

    for (int i = 0; i < l / 2; i++) {
        char s = a[i];
        a[i] = a[l - i - 1];
        a[l - i - 1] = s;
    }

    printf("Reverse string: %s", a);

    return 0;
}
```

### 6. Case-swap letters, digits→'#', symbols→'%'
```c
#include <stdio.h>

int main()
{
    char str[100];

    printf("Enter a string: ");
    fgets(str, sizeof(str), stdin);

    for (int i = 0; str[i] != '\0'; i++) {
        if (str[i] >= 'a' && str[i] <= 'z') {
            str[i] = str[i] - 32;
            continue;
        }
        else if (str[i] >= 'A' && str[i] <= 'Z') {
            str[i] = str[i] + 32;
            continue;
        }
        else if (str[i] >= '0' && str[i] <= '9') {
            str[i] = '#';
        }
        else if (str[i] == ' ')
            str[i] = ' ';
        else if (str[i] != '\n')
            str[i] = '%';
    }

    printf("New string is: %s", str);

    return 0;
}
```

---

## Pointer

### 1. Compare two strings using pointers
```c
#include <stdio.h>
int main()
{
    char a[100],a1[100],*b,*b1;
    int i=0;
    printf("Enter 1st string: ");
    gets(a);
    printf("Enter 2nd string: ");
    gets(a1);
    b = &a;
    b1 = &a1;
    while (*b != '\0' || *b1 != '\0'){
        
        if( *b != *b1 ){
            i=1;
            break;
        }
        
        *b++;
        *b1++;
    }
    if(i==0)
        printf("Same");
    else
        printf("Not Same");
    return 0;
}
```

### 2. Copy one string to another (without strcpy)
```c
#include <stdio.h>

int main()
{
    char a[100], a1[100];

    printf("Enter 1st string: ");
    gets(a);

    char *b = a;
    char *b1 = a1;

    while (*b != '\0') {
        *b1 = *b;
        b++;
        b1++;
    }

    *b1 = '\0';

    printf("\nCopied string: %s", a1);

    return 0;
}
```

### 3. Print string pattern using pointers (increasing & decreasing)
```c
#include <stdio.h>
#include <string.h>

int main()
{
    char a[] = "MUHIM";

    int len = strlen(a);

    printf("MUHIM\n\n");

    for (int i = 0; i < len; i++) {
        for (int j = 0; j <= i; j++) {
            printf("%c", a[j]);
        }
        printf("\n");
    }

    return 0;
}

#include <stdio.h>
#include <string.h>

int main()
{
    char a[] = "MUHIM";

    int len = strlen(a);

    printf("MUHIM\n\n");

    for (int i = len - 1; i >= 0; i--) {
        for (int j = 0; j <= i; j++) {
            printf("%c", a[j]);
        }
        printf("\n");
    }

    return 0;
}
```

---

## Function

### 1. Square of an integer
```c
#include<stdio.h>

int sqr(int n){
    return n * n;
}

int main()
{
    int x;
    printf("Enter a number: ");
    scanf("%d", &x);

    int result = sqr(x);

    printf("Square of %d is %d", x, result);

    return 0;
}
```

### 2. Area of a circle from radius argument
```c
#include<stdio.h>

#define pi 3.1416

double area(double radius){
    return pi * radius * radius;
}

int main(){
    double x;
    printf("Enter a positive number: ");
    scanf("%lf", &x);

    double result = area(x);

    printf("Area of circle is = %.2lf\n", result);

    return 0;
}
```

### 3. Classify a character (capital/small/digit/special symbol)
```c
#include<stdio.h>

void charec(char si)
{
    if (si >= 'A' && si <= 'Z')
        printf("CAPITAL LETTER\n");
    else if (si >= 'a' && si <= 'z')
        printf("SMALL LETTER\n");
    else if (si >= '0' && si <= '9')
        printf("DIGIT\n");
    else
        printf("SPECIAL SYMBOL\n");
}

int main()
{
    char s;
    scanf("%c", &s);

    charec(s);

    return 0;
}
```

### 4. Sum & average of first n odd numbers
```c
#include<stdio.h>
void sum(int num)
{
    int i,sum=0,k=0;
    for(i=1; i<=num; i++)
    {
        if(i%2!=0)
        {
            sum+=i;
            k++;
        }
    }
    printf("Sum is:- %d\n",sum);
    printf("Avg is:- %.2lf\n",(double)sum/k);
}
int main()
{
    int n;
    printf("enter number: ");
    scanf("%d",&n);
    sum(n);
    return 0;
}
```

### 5. Check if a number is prime
```c
#include<stdio.h>
void prime(int num)
{
    int i,k=0;
    for(i=2; i<num; i++)
    {
        if(num%i==0)
        {
            k++;
        }
    }
    if(k==0)
        printf("1\n");
    else
        printf("0\n");
}
int main()
{
    int n;
    printf("enter number: ");
    scanf("%d",&n);
    prime(n);
    return 0;
}
```

### 6. Sum of digits, count of digits, and reverse of a number
```c
#include<stdio.h>
void ss(int num)
{
    int i,c=0,rem,sum=0,sum1=0;
    while(num!=0)
    {
        rem = num%10;
        sum = sum + rem;
        sum1 = sum1*10 + rem;
        num = num/10;
        c++;
    }
    printf("Sum of Digits is : %d\n",sum);
    printf("Count of Digits is : %d\n",c);
    printf("Reverse of Digits is : %d\n",sum1);
}
int main()
{
    int n;
    printf("enter number: ");
    scanf("%d",&n);
    ss(n);
    return 0;
}
```

### 7. Swap two numbers (by value and by address)
```c
#include<stdio.h>

void swapvalue(int i, int j){
    int x;

    x = i;
    i = j;
    j = x;

    printf("%d %d\n", i, j);
}

int main(){
    int k, l;

    printf("Enter Two numbers: ");
    scanf("%d%d", &k, &l);

    swapvalue(k, l);

    return 0;
}

#include<stdio.h>
void swapaddress(int *i, int *j){
    int x;

    x = *i;
    *i = *j;
    *j = x;
}

int main(){
    int k, l;

    printf("Enter Two numbers: ");
    scanf("%d%d", &k, &l);

    swapaddress(&k, &l);

    printf("%d %d", k, l);

    return 0;
}
```

### 8. Recursive function — average of an integer
```c
#include<stdio.h>

float avg(int x){
    if (x == 1)
        return 1;
    
    return (x + avg(x - 1) * (x - 1)) / x;
}

int main()
{
    int a;
    float z;

    printf("Enter number: ");
    scanf("%d", &a);

    z = avg(a);

    printf("%.2f", z);

    return 0;
}
```

### 9. Recursive function — GCD of two numbers
```c
#include<stdio.h>

int gcd(int x, int y){
    /*
    efficient:
    It repeatedly replaces (x, y) with (y, x % y) until y becomes 0, and then x is the GCD.
    O(log(min(x, y)))
    if (y == 0)
        return x;

    return gcd(y, x % y);
    */
    if (x > y)
        return gcd(x - y, y);
    else if (x < y)
        return gcd(y - x, x);
    else
        return x;
}

int main()
{
    int a, b;

    printf("Enter numbers: ");
    scanf("%d%d", &a, &b);

    int result = gcd(a, b);

    printf("G.C.D of %d and %d is %d.", a, b, result);

    return 0;
}
```

### 10. Capitalize first letter of each word (via function)
```c
#include<stdio.h>
#include<string.h>
#include<ctype.h>

void capitalize(char a[])
{
    int n = strlen(a);

    a[0] = toupper(a[0]);

    for (int i = 1; i < n; i++) {
        if (a[i] == ' '){
            ++i;
            a[i] = toupper(a[i]);
            continue;
        }else{
            a[i] = tolower(a[i]);
        }
    }

    for (int i = 0; i < n; i++) {
        printf("%c", a[i]);
    }
}

int main()
{
    char string[100];

    printf("Enter a string: ");
    fgets(string, sizeof(string), stdin);

    printf("Capitalized string: ");
    capitalize(string);

    return 0;
}
```

---

## Structure

### 1. Employee records — display all + highest salary
```c
#include<stdio.h>

#define m 2

struct details
{
    char name[100];
    int age;
    float salary;
} emp[100];

void emp_disp()
{
    for (int i = 0; i < m; i++) {
        printf("\n%d. Employee Details:\n", i + 1);
        printf("Employee Name: %s\n", emp[i].name);
        printf("Employee Age: %d\n", emp[i].age);
        printf("Employee Salary: %.2f\n", emp[i].salary);
    }
}

void emp_sal()
{
    float max = emp[0].salary;

    for (int i = 1; i < m; i++) {
        if (max < emp[i].salary)
            max = emp[i].salary;
    }

    printf("\nHighest Salary: %.2f\n", max);
}

int main()
{
    for (int i = 0; i < m; i++) {
        printf("Employee Name: ");
        scanf("%s", emp[i].name);

        printf("Employee Age: ");
        scanf("%d", &emp[i].age);

        printf("Employee Salary: ");
        scanf("%f", &emp[i].salary);
    }

    emp_disp();
    emp_sal();

    return 0;
}
```

### 2. Employee records — filter by city ("Pune")
```c
#include<stdio.h>
#include<string.h>

#define M 3

void emp_disp();

struct details
{
    char name[100], add_street[100], add_city[100];
    int age;
} emp[100];

void emp_disp(){
    printf("\nEmployee Details:\n");

    for (int i = 0; i < M; i++) {
        if (strcmp(emp[i].add_city, "Sylhet") == 0) {
            printf("\n%d. Employee Details:\n", i + 1);
            printf("Employee Name: %s\n", emp[i].name);
            printf("Employee Age: %d\n", emp[i].age);
            printf("Employee Address(street): %s\n", emp[i].add_street);
            printf("Employee Address(city): %s\n", emp[i].add_city);
        }
    }
}
int main()
{
    for (int i = 0; i < M; i++) {
        printf("%d. Enter details:\n", i + 1);

        printf("Employee Name: ");
        scanf("%s", emp[i].name);

        printf("Employee Age: ");
        scanf("%d", &emp[i].age);

        printf("Employee Address(street): ");
        scanf("%s", emp[i].add_street);

        printf("Employee Address(city): ");
        scanf("%s", emp[i].add_city);
    }

    emp_disp();

    return 0;
}
```