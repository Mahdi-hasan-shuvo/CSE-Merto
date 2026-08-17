# Structured Programming - Basics
This resource covers:
- Fundamentals (variables, data types, type casting, operators, `printf`/`scanf`)
- Control Flow (basic `while` loop usage)

### 1. Print Hello World
```c
#include<stdio.h>
int main()
{
    printf("Hello World\n");
    return 0;
}
```


### 2. Sum of two fixed variables (a=10, b=20)
```c
#include<stdio.h>
int main()
{
    int a = 10, b = 20;
    printf("sum = %d", a + b);
    return 0;
}
```

### 3. Sum of two user-input integers
```c
#include<stdio.h>
int main()
{
    int a,b;
    printf("Enter two numbers:");
    scanf("%d %d",&a,&b);
    printf("sum = %d", a + b);
    return 0;
}
```

### 4. Average of three numbers (float)
```c
#include<stdio.h>
int main()
{
    float a,b,c,sum,avg;
    printf("Enter three numbers:");
    scanf("%f %f %f",&a,&b,&c);
    sum = a + b + c;
    avg = sum / 3;
    printf("average = %.2f", avg);
    return 0;
}
```

### 5. Average of three integers using type-cast
```c
#include<stdio.h>
int main()
{
    int a,b,c,sum;
    float avg;
    printf("Enter three numbers:");
    scanf("%d %d %d",&a,&b,&c);
    sum = a + b + c;
    avg = (float)sum/3;
    printf("average = %.2f",avg);
    return 0;
}
```

### 6. Convert Km to meters
```c
#include<stdio.h>
int main()
{
    float a;
    printf("Enter km value:");
    scanf("%f",&a);
    a=a*1000;
    printf("Meter value=%.2f",a);
    return 0;
}
```

### 7. Convert Celsius to Fahrenheit
```c
#include<stdio.h>
int main()
{
    float c,f;
    printf("Enter celsius value:");
    scanf("%f",&c);
    f=(9*c)/5+32;
    printf("fahrenheit value=%.2f",f);
    return 0;
}
```

### 8. Swap two numbers using a third variable
```c
#include <stdio.h>
int main()
{
    int var1, var2, temp;
    printf("Enter two numbers:");
    scanf("%d %d",&var1,&var2);
    temp=var1;
    var1=var2;
    var2=temp;
    printf("After changing value:%d %d",var1,var2);
    return 0;
}
```

### 9. Swap two numbers without a third variable
```c
#include <stdio.h>
int main()
{
    int var1, var2;
    printf("Enter two numbers:");
    scanf("%d %d",&var1,&var2);
    var1=var1+var2;
    var2=var1-var2;
    var1=var1-var2;
    
    /*
    XOR approach: 
    var1 = var1 ^ var2;
    var2 = var1 ^ var2;
    var1 = var1 ^ var2;
    */
    
    printf("After changing value:%d %d",var1,var2);
    return 0;
}
```

### 10. Quotient and remainder of two numbers
```c
#include <stdio.h>
int main()
{
    int a,b;
    printf("Enter two numbers:");
    scanf("%d %d",&a,&b);
    printf("quotient=%d\n",a/b);
    printf("remainder=%d\n",a%b);
    return 0;
}
```

### 11. Display ASCII value of a character
```c
#include <stdio.h>
int main()
{
    char c;
    printf("Enter any character");
    scanf("%c",&c);
    printf("ASCII value of %c=%d",c,c);
    return 0;
}
```

### 12. Display character from an ASCII number
```c
#include <stdio.h>
int main()
{
    int a;
    printf("Enter ASCII value:");
    scanf("%d",&a);
    printf("ASCII character of %d=%c",a,a);
    return 0;
}
```

### 13. Convert capital letter to small letter (using tolower)
```c
#include <stdio.h>
#include <ctype.h>
int main()
{
    char c,result;
    printf("Enter any capital character:");
    scanf("%c",&c);
    result= tolower(c);
    printf("result=%c",result);
    return 0;
}
```

### 14. Convert small letter to capital letter (using toupper)
```c
#include <stdio.h>
#include <ctype.h>
int main()
{
    char c,result;
    printf("Enter any small character:");
    scanf("%c",&c);
    result= toupper(c);
    printf("result=%c",result);
    return 0;
}
```

### 15. Capital → small letter without tolower()
```c
#include<stdio.h>
int main()
{
    char a;
    printf("enter uppercase character:");
    scanf("%c",&a);
    a=a+32;
    printf("lowercase character is:%c",a);
    return 0;
}
```

### 16. Small → capital letter without toupper()
```c
#include<stdio.h>
int main()
{
    char a;
    printf("enter lowercase character:");
    scanf("%c",&a);
    a=a-32;
    printf("uppercase character is:%c",a);
    return 0;
}
```

### 17. Convert days into years, months, days
```c
#include<stdio.h>
int main()
{
    int a,year,month,day;
    printf("Enter days:");
    scanf("%d",&a);
    year=a/365;
    month=(a%365)/12;
    day=(a%365)%12;
    printf("year=%d,month=%d,day=%d",year,month,day);
    return 0;
}
```

### 18. Sum of first and last digit of a 3-digit number
```c
#include <stdio.h>
int main()
{
    int num, sum=0, firstDigit, lastDigit;
    printf("Enter any number to find sum of first and last digit: ");
    scanf("%d", &num);
    lastDigit = num % 10;
    num /= 10;
    num /= 10;
    firstDigit = num;
    
    sum = firstDigit + lastDigit;
    printf("Sum of first and last digit = %d", sum);
    return 0;
}
```

### 19. Square of first and last digit of a 3-digit number
```c
#include <stdio.h>
int main()
{
    int num, sum=0, firstDigit, lastDigit;
    printf("Enter any number to find sum of first and last digit: ");
    scanf("%d", &num);
    lastDigit = num % 10;
    num /= 10;
    num /= 10;
    firstDigit = num;

    firstDigit *= firstDigit;
    lastDigit *= lastDigit;
    printf("square of first digit=%d\n",firstDigit);
    printf("square of last digit=%d\n", lastDigit);
    return 0;
}
```

### 20. Reverse a two-digit number
```c
#include<stdio.h>
int main()
{
    int a,b,var1,var2;
    printf("Enter number");
    scanf("%d",&a);
    b=a%10;
    a=a/10;
    var1=b*10;
    var2=a;
    printf("after inversing value=%d",var1+var2);
    return 0;
}
```

### 21. Quotient and remainder without using the modulus operator
```c
#include <stdio.h>
int main()
{
    int divisor,divident,quotient=0,remainder;
    printf("Enter divisor:");
    scanf("%d",&divisor);
    printf("Enter divident:");
    scanf("%d",&divident);
    while (divisor>=divident){
        divisor=divisor-divident;
        quotient=quotient+1;
    }
    remainder=divisor;
    printf("quotient=%d\n",quotient);
    printf("%remainder=%d\n",remainder);
    return 0;
}
```