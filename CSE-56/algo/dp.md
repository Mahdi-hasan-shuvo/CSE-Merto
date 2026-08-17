### 0/1 Knapsack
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

    vector<vector<int>> dp(
        n + 1,
        vector<int>(W + 1, 0)
    );

    for(int i = 1; i <= n; i++){
        for(int w = 0; w <= W; w++){
            dp[i][w] = dp[i - 1][w];
            if(a[i - 1].weight <= w){
                dp[i][w] = max(dp[i][w],a[i - 1].value + dp[i - 1][w - a[i - 1].weight]);
            }
        }
    }

    cout << dp[n][W] << '\n';

    return 0;
}
```

### Minimum Number of Required Coins
```cpp
#include <bits/stdc++.h>
using namespace std;

const int INF = 1e9;

int main()
{
    int n, amount;
    cin >> n >> amount;

    vector<int> coin(n);

    for(int i = 0; i < n; i++)
        cin >> coin[i];

    vector<int> dp(amount + 1, INF);

    dp[0] = 0;

    for(int i = 1; i <= amount; i++){
        for(int j = 0; j < n; j++){
            if(coin[j] <= i && dp[i - coin[j]] != INF){
                dp[i] = min(dp[i],dp[i - coin[j]] + 1);
            }
        }
    }

    if(dp[amount] == INF)
        cout << -1 << '\n';
    else
        cout << dp[amount] << '\n';

    return 0;
}
```

### Maximum Coin Combinations
```cpp
#include <bits/stdc++.h>
using namespace std;

int main()
{
    int n, amount;
    cin >> n >> amount;

    vector<int> coin(n);

    for(int i = 0; i < n; i++)
        cin >> coin[i];

    vector<long long> dp(amount + 1, 0);

    dp[0] = 1;

    for(int i = 0; i < n; i++){
        for(int j = coin[i];j <= amount;j++){
            dp[j] += dp[j - coin[i]];
        }
    }

    cout << dp[amount] << '\n';

    return 0;
}
```

### LCS
```cpp
#include <bits/stdc++.h>
using namespace std;

int main()
{
    string a, b;

    cin >> a >> b;

    int n = a.size();
    int m = b.size();

    vector<vector<int>> dp(
        n + 1,
        vector<int>(m + 1, 0)
    );

    for(int i = 1; i <= n; i++){
        for(int j = 1; j <= m; j++){
            if(a[i - 1] == b[j - 1]){
                dp[i][j] = dp[i - 1][j - 1] + 1;
            }
            else{
                dp[i][j] = max(dp[i - 1][j],dp[i][j - 1]);
            }
        }
    }

    cout << dp[n][m] << '\n';

    return 0;
}
```

### Print the Actual LCS
```cpp
#include <bits/stdc++.h>
using namespace std;

int main()
{
    string a, b;

    cin >> a >> b;

    int n = a.size();
    int m = b.size();

    vector<vector<int>> dp(
        n + 1,
        vector<int>(m + 1, 0)
    );

    for(int i = 1; i <= n; i++){
        for(int j = 1; j <= m; j++){
            if(a[i - 1] == b[j - 1]){
                dp[i][j] =dp[i - 1][j - 1] + 1;
            }
            else{
                dp[i][j] = max(dp[i - 1][j],dp[i][j - 1]);
            }
        }
    }

    string ans;

    int i = n;
    int j = m;

    while(i > 0 && j > 0){
        if(a[i - 1] == b[j - 1]){
            ans += a[i - 1];

            i--;
            j--;
        }
        else if(dp[i - 1][j] >dp[i][j - 1]){
            i--;
        }
        else{
            j--;
        }
    }

    reverse(ans.begin(), ans.end());

    cout << "Length = "
         << dp[n][m] << '\n';

    cout << "LCS = "
         << ans << '\n';

    return 0;
}
```


### LIS
```cpp
#include <bits/stdc++.h>
using namespace std;

int main()
{
    int n;
    cin >> n;

    vector<int> a(n);

    for(int i = 0; i < n; i++)
        cin >> a[i];

    vector<int> dp;

    for(int i = 0; i < n; i++){
        int pos = lower_bound(dp.begin(),dp.end(),a[i]) - dp.begin();
        if(pos == dp.size())dp.push_back(a[i]);
        else dp[pos] = a[i];
    }

    cout << dp.size() << '\n';

    return 0;
}
```