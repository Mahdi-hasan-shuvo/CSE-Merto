### Sieve of Eratosthenes
```cpp
#include <bits/stdc++.h>
using namespace std;

const int N = 2e5 + 5;

bool isPrime[N];

void sieve(int n){
    for(int i = 0; i <= n; i++)
        isPrime[i] = true;

    isPrime[0] = false;
    isPrime[1] = false;

    for(int i = 2; i * i <= n; i++){
        if(isPrime[i]){
            for(int j = i * i;j <= n;j += i){
                isPrime[j] = false;
            }
        }
    }
}

int main()
{
    int n;
    cin >> n;

    sieve(n);

    for(int i = 2; i <= n; i++){
        if(isPrime[i]) cout << i << " ";
    }

    return 0;
}
```

### Sieve - Smallest Prime Factor
```cpp
#include <bits/stdc++.h>
using namespace std;

const int N = 2e5 + 5;

int spf[N];

void sieve(int n)
{
    for(int i = 1; i <= n; i++)
        spf[i] = i;

    for(int i = 2; i * i <= n; i++){
        if(spf[i] == i){
            for(int j = i * i;j <= n;j += i){
                if(spf[j] == j)spf[j] = i;
            }
        }
    }
}

void factorize(int n){
    while(n > 1){
        cout << spf[n] << " ";
        n /= spf[n];
    }
}

int main()
{
    int n;
    cin >> n;

    sieve(n);

    int x;
    cin >> x;

    factorize(x);

    return 0;
}
```

### Binary Exponentiation
```cpp
#include <bits/stdc++.h>
using namespace std;

long long power(long long a, long long b){
    long long ans = 1;

    while(b){
        if(b & 1)ans *= a;

        a *= a;
        b >>= 1;
    }
    return ans;
}

int main(){
    long long a, b;
    cin >> a >> b;

    cout << power(a, b) << '\n';
    return 0;
}
```