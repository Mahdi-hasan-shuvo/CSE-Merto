### Graph Algorithms

### BFS
```cpp
#include <bits/stdc++.h>
using namespace std;

const int N = 2e5 + 5;

vector<int> g[N];
bool vis[N];

void bfs(int s)
{
    queue<int> q;

    q.push(s);
    vis[s] = true;

    while(!q.empty())
    {
        int u = q.front();
        q.pop();

        cout << u << " ";

        for(auto v : g[u])
        {
            if(vis[v])
                continue;

            vis[v] = true;
            q.push(v);
        }
    }
}

int main()
{
    int n, m;
    cin >> n >> m;

    for(int i = 0; i < m; i++)
    {
        int u, v;
        cin >> u >> v;

        g[u].push_back(v);
        g[v].push_back(u);
    }

    int s;
    cin >> s;

    bfs(s);

    return 0;
}
```

### DFS - Recursive
```cpp
void dfs(int u){
    vis[u] = true;

    cout << u << " ";

    for(auto v : g[u])
    {
        if(vis[v])
            continue;

        dfs(v);
    }
}
```

### DFS for Connected Components
```cpp
#include <bits/stdc++.h>
using namespace std;

const int N = 2e5 + 5;

vector<int> g[N];
bool vis[N];

void dfs(int u)
{
    vis[u] = true;

    for(auto v : g[u])
    {
        if(vis[v])
            continue;

        dfs(v);
    }
}

int main()
{
    int n, m;
    cin >> n >> m;

    for(int i = 0; i < m; i++)
    {
        int u, v;
        cin >> u >> v;

        g[u].push_back(v);
        g[v].push_back(u);
    }

    int components = 0;

    for(int i = 1; i <= n; i++)
    {
        if(!vis[i])
        {
            components++;
            dfs(i);
        }
    }

    cout << "Connected Components = "
         << components << '\n';

    return 0;
}
```

### BFS Shortest Path
```cpp
#include<bits/stdc++.h>
using namespace std;

#define ll long long
#define endl '\n'
#define bug(a) cout << #a << " : " << a << '\n';

void solve(int cs){
    int n, m;
    cin >> n >> m;

    vector<vector<int>> adj(n + 1);
    for(int i = 0; i < m; i++){
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u); // remove this line if directed
    }

    int src;
    cin >> src;

    vector<int> dist(n + 1, -1);
    dist[src] = 0;

    queue<int> q;
    q.push(src);

    while(!q.empty()){
        int u = q.front();
        q.pop();

        for(int v : adj[u]){
            if(dist[v] == -1){
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }

    for(int i = 1; i <= n; i++)
        cout << dist[i] << " \n"[i == n];
}

int main()
{
    ios_base::sync_with_stdio(false);cin.tie(0);
    int t=1,cs=0;
    cin >> t;
    while(t--)
    {
        solve(++cs);
    }

    return 0;
}
```

### Dijkstra's Algorithm
```cpp
#include<bits/stdc++.h>
using namespace std;

#define ll long long
#define endl '\n'
#define bug(a) cout << #a << " : " << a << '\n';

const ll INF = 1e18;

void solve(int cs){
    int n, m;
    cin >> n >> m;

    vector<vector<pair<int,ll>>> adj(n + 1);
    for(int i = 0; i < m; i++){
        int u, v; ll w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w}); // remove this line if directed
    }

    int src;
    cin >> src;

    vector<ll> dist(n + 1, INF);
    dist[src] = 0;

    priority_queue<pair<ll,int>, vector<pair<ll,int>>, greater<>> pq;
    pq.push({0, src});

    while(!pq.empty()){
        auto [d, u] = pq.top();
        pq.pop();

        if(d > dist[u]) continue; 

        for(auto [v, w] : adj[u]){
            if(dist[u] + w < dist[v]){
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }

    for(int i = 1; i <= n; i++)
        cout << (dist[i] == INF ? -1 : dist[i]) << " \n"[i == n];
}

int main()
{
    ios_base::sync_with_stdio(false);cin.tie(0);
    int t=1,cs=0;
    cin >> t;
    while(t--)
    {
        solve(++cs);
    }

    return 0;
}
```

### Floyd-Warshall Algorithm
```cpp
#include<bits/stdc++.h>
using namespace std;

#define ll long long
#define endl '\n'
#define bug(a) cout << #a << " : " << a << '\n';

const ll INF = 1e18;

void solve(int cs){
    int n, m;
    cin >> n >> m;

    vector<vector<ll>> dist(n + 1, vector<ll>(n + 1, INF));
    for(int i = 1; i <= n; i++)
        dist[i][i] = 0;

    for(int i = 0; i < m; i++){
        int u, v; ll w;
        cin >> u >> v >> w;
        dist[u][v] = min(dist[u][v], w);
        dist[v][u] = min(dist[v][u], w); // remove this line if directed
    }

    for(int k = 1; k <= n; k++){
        for(int i = 1; i <= n; i++){
            for(int j = 1; j <= n; j++){
                if(dist[i][k] < INF && dist[k][j] < INF)
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
            }
        }
    }

    // optional: detect negative cycle
    // for(int i = 1; i <= n; i++) if(dist[i][i] < 0) { cout << "Negative cycle\n"; return; }

    for(int i = 1; i <= n; i++){
        for(int j = 1; j <= n; j++)
            cout << (dist[i][j] == INF ? -1 : dist[i][j]) << " \n"[j == n];
    }
}

int main()
{
    ios_base::sync_with_stdio(false);cin.tie(0);
    int t=1,cs=0;
    cin >> t;
    while(t--)
    {
        solve(++cs);
    }

    return 0;
}
```

### Disjoint Set Union (Find, Union, Path Compression, Union by Size)
```cpp
struct DSU {
    vector<int> parent, sz;

    DSU(int n) {
        parent.resize(n + 1);
        sz.assign(n + 1, 1);
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if(parent[x] != x)
            parent[x] = find(parent[x]); // path compression
        return parent[x];
    }

    bool unite(int x, int y) {
        int rx = find(x), ry = find(y);
        if(rx == ry) return false;

        if(sz[rx] < sz[ry]) swap(rx, ry); // union by size
        parent[ry] = rx;
        sz[rx] += sz[ry];
        return true;
    }
};
```

### Kruskal's Algorithm (uses the DSU above)
```cpp
#include<bits/stdc++.h>
using namespace std;

#define ll long long
#define endl '\n'
#define bug(a) cout << #a << " : " << a << '\n';

struct DSU {
    vector<int> parent, sz;

    DSU(int n) {
        parent.resize(n + 1);
        sz.assign(n + 1, 1);
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if(parent[x] != x)
            parent[x] = find(parent[x]);
        return parent[x];
    }

    bool unite(int x, int y) {
        int rx = find(x), ry = find(y);
        if(rx == ry) return false;

        if(sz[rx] < sz[ry]) swap(rx, ry);
        parent[ry] = rx;
        sz[rx] += sz[ry];
        return true;
    }
};

void solve(int cs){
    int n, m;
    cin >> n >> m;

    vector<array<ll,3>> edges(m);
    for(int i = 0; i < m; i++){
        int u, v; ll w;
        cin >> u >> v >> w;
        edges[i] = {w, u, v};
    }

    sort(edges.begin(), edges.end());

    DSU dsu(n);
    ll totalWeight = 0;
    int edgesUsed = 0;

    for(auto &[w, u, v] : edges){
        if(dsu.unite(u, v)){
            totalWeight += w;
            edgesUsed++;
        }
    }

    if(edgesUsed == n - 1)
        cout << totalWeight << '\n';
    else
        cout << "MST does not exist\n"; // graph is disconnected
}

int main()
{
    ios_base::sync_with_stdio(false);cin.tie(0);
    int t=1,cs=0;
    cin >> t;
    while(t--)
    {
        solve(++cs);
    }

    return 0;
}
```

### Prim's
```cpp
#include<bits/stdc++.h>
using namespace std;

#define ll long long
#define endl '\n'
#define bug(a) cout << #a << " : " << a << '\n';

const ll INF = 1e18;

void solve(int cs){
    int n, m;
    cin >> n >> m;

    vector<vector<pair<int,ll>>> adj(n + 1);
    for(int i = 0; i < m; i++){
        int u, v; ll w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }

    vector<bool> inMST(n + 1, false);
    priority_queue<pair<ll,int>, vector<pair<ll,int>>, greater<>> pq;

    ll totalWeight = 0;
    int nodesUsed = 0;

    int src = 1; 
    pq.push({0, src});

    while(!pq.empty()){
        auto [w, u] = pq.top();
        pq.pop();

        if(inMST[u]) continue;

        inMST[u] = true;
        totalWeight += w;
        nodesUsed++;

        for(auto [v, wt] : adj[u]){
            if(!inMST[v])
                pq.push({wt, v});
        }
    }

    if(nodesUsed == n)
        cout << totalWeight << '\n';
    else
        cout << "MST does not exist\n"; // graph is disconnected
}

int main()
{
    ios_base::sync_with_stdio(false);cin.tie(0);
    int t=1,cs=0;
    cin >> t;
    while(t--)
    {
        solve(++cs);
    }

    return 0;
}
```

### Tree Traversal
```cpp
#include <bits/stdc++.h>
using namespace std;

const int N = 2e5 + 5;

vector<int> g[N];

void dfs(int u, int p)
{
    cout << u << " ";

    for(auto v : g[u])
    {
        if(v == p)
            continue;

        dfs(v, u);
    }
}

int main()
{
    int n;
    cin >> n;

    for(int i = 0; i < n - 1; i++)
    {
        int u, v;
        cin >> u >> v;

        g[u].push_back(v);
        g[v].push_back(u);
    }

    dfs(1, 0);

    return 0;
}
```

### LCA - Binary Lifting
```cpp
#include <bits/stdc++.h>
using namespace std;

const int N = 2e5 + 5;
const int LOG = 20;

vector<int> g[N];

int up[N][LOG];
int dept[N];

void dfs(int s, int p)
{
    for(auto u : g[s])
    {
        if(u == p)
            continue;

        dept[u] = dept[s] + 1;

        up[u][0] = s;

        for(int j = 1; j < LOG; j++)
        {
            up[u][j] =
                up[up[u][j - 1]][j - 1];
        }

        dfs(u, s);
    }
}

int LCA(int a, int b)
{
    if(dept[a] < dept[b])
        swap(a, b);

    int k = dept[a] - dept[b];

    for(int j = LOG - 1; j >= 0; j--)
    {
        if(k & (1 << j))
            a = up[a][j];
    }

    if(a == b)
        return a;

    for(int j = LOG - 1; j >= 0; j--)
    {
        if(up[a][j] != up[b][j])
        {
            a = up[a][j];
            b = up[b][j];
        }
    }

    return up[a][0];
}

int Kth_ancestor(int a, int k)
{
    if(k > dept[a])
        return -1;

    for(int j = LOG - 1; j >= 0; j--)
    {
        if(k >= (1 << j))
        {
            a = up[a][j];
            k -= (1 << j);
        }
    }

    return a;
}

int main()
{
    int n;
    cin >> n;

    for(int i = 0; i < n - 1; i++)
    {
        int u, v;
        cin >> u >> v;

        g[u].push_back(v);
        g[v].push_back(u);
    }

    // Root the tree at node 1.
    dept[1] = 0;
    up[1][0] = 0;

    dfs(1, 0);

    int a, b;
    cin >> a >> b;

    cout << "LCA = "
         << LCA(a, b) << '\n';

    int k;
    cin >> a >> k;

    cout << "Kth Ancestor = "
         << Kth_ancestor(a, k) << '\n';

    return 0;
}
```

### Tree Height
```cpp
#include <bits/stdc++.h>
using namespace std;

const int N = 2e5 + 5;

vector<int> g[N];

int height(int u, int p)
{
    int h = 0;

    for(auto v : g[u])
    {
        if(v == p)
            continue;

        h = max(h, 1 + height(v, u));
    }

    return h;
}

int main()
{
    int n;
    cin >> n;

    for(int i = 0; i < n - 1; i++)
    {
        int u, v;
        cin >> u >> v;

        g[u].push_back(v);
        g[v].push_back(u);
    }

    cout << "Height = "
         << height(1, 0) << '\n';

    return 0;
}
```

### Tree Diameter
```cpp
#include <bits/stdc++.h>
using namespace std;

const int N = 2e5 + 5;

vector<int> g[N];

int farNode;
int maxDist;

void dfs(int u, int p, int dist)
{
    if(dist > maxDist)
    {
        maxDist = dist;
        farNode = u;
    }

    for(auto v : g[u])
    {
        if(v == p)
            continue;

        dfs(v, u, dist + 1);
    }
}

int main()
{
    int n;
    cin >> n;

    for(int i = 0; i < n - 1; i++)
    {
        int u, v;
        cin >> u >> v;

        g[u].push_back(v);
        g[v].push_back(u);
    }

    // First DFS
    farNode = 1;
    maxDist = -1;

    dfs(1, 0, 0);

    int start = farNode;

    // Second DFS
    maxDist = -1;

    dfs(start, 0, 0);

    cout << "Diameter = "
         << maxDist << '\n';

    return 0;
}
```