### Activity Selection
```cpp
#include <bits/stdc++.h>
using namespace std;

struct Activity
{
    int start;
    int finish;
};

int main()
{
    int n;
    cin >> n;

    vector<Activity> a(n);

    for(int i = 0; i < n; i++)
    {
        cin >> a[i].start >> a[i].finish;
    }

    sort(a.begin(), a.end(),[](Activity x, Activity y){
        return x.finish < y.finish;
    });

    int ans = 0;
    int last = -1;

    for(int i = 0; i < n; i++){
        if(a[i].start >= last){
            ans++;
            last = a[i].finish;
        }
    }
    cout << ans << '\n';
    return 0;
}
```

### Activity Selection - Print Selected Activities
```cpp
#include <bits/stdc++.h>
using namespace std;

struct Activity{
    int start;
    int finish;
};

int main()
{
    int n;
    cin >> n;

    vector<Activity> a(n);

    for(int i = 0; i < n; i++){
        cin >> a[i].start >> a[i].finish;
    }

    sort(a.begin(), a.end(),[](Activity x, Activity y){
        return x.finish < y.finish;
    });

    int last = -1;

    for(int i = 0; i < n; i++){
        if(a[i].start >= last){
            cout << a[i].start << " " << a[i].finish << '\n';
            last = a[i].finish;
        }
    }

    return 0;
}
```


### Fractional Knapsack
```cpp
#include <bits/stdc++.h>
using namespace std;

struct Item
{
    int weight;
    int value;
};

int main()
{
    int n, W;
    cin >> n >> W;

    vector<Item> a(n);

    for(int i = 0; i < n; i++){
        cin >> a[i].weight >> a[i].value;
    }

    sort(a.begin(), a.end(),[](Item x, Item y){
        return (double)x.value / x.weight >(double)y.value / y.weight;
    });

    double ans = 0;

    for(int i = 0; i < n; i++){
        if(W == 0)
            break;

        if(a[i].weight <= W){
            ans += a[i].value;
            W -= a[i].weight;
        }
        else{
            ans += (double)a[i].value * W / a[i].weight;
            W = 0;
        }
    }

    cout << fixed << setprecision(2) << ans << '\n';

    return 0;
}
```