window.DSA_BANK = window.DSA_BANK || {};
window.DSA_BANK['graphs'] = {
  slug: 'graphs',
  icon: '🧭',
  name: 'Graphs (BFS, DFS, Topo & DSU)',
  plain: 'A graph is just a set of things (nodes) connected by links (edges), like cities connected by roads or people connected by friendships. Most graph problems boil down to exploring connections without going in circles, finding the fewest hops, ordering dependencies, or grouping connected pieces.',
  analogy: 'Imagine exploring a maze of rooms with chalk in your pocket: every time you enter a room, you mark it so you never walk in endless circles, and you can either explore one hallway all the way to the end (DFS) or check every room one door away first (BFS).',
  triggers: 'connected components, network, friends, islands, grid, shortest path (unweighted), reachability, prerequisites, course order, cycle detection, redundant edge, degrees, spread/time per step.',
  toolbox: 'Build adjacency list: adj = defaultdict(list) | BFS queue: q = deque([start]) | Track visited: seen = set([start]) | Grid 4-dirs: [(1,0),(-1,0),(0,1),(0,-1)] | Indegree count for Topo Sort (Kahn BFS) | Union-Find (find + union) for grouping & cycles.',
  trap: 'Forgetting to mark a node as visited RIGHT WHEN you push it into the BFS queue (instead of when you pop it). That causes the same node to be added many times, blowing up time and memory — or causing infinite loops in graphs with cycles.',
  template: `from collections import defaultdict, deque


def bfs_traverse(n, edges, start):
    # Step 1: Turn the edge list into a map of node -> neighbors
    graph = defaultdict(list)
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)

    # Step 2: Start BFS queue and mark start as visited immediately
    queue = deque([start])
    visited = {start}
    order = []

    # Step 3: Explore layer by layer
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return order`,
  questions: [
    {
      id: 'grp-01',
      title: 'Find the Town Judge',
      diff: 'Easy',
      xp: 10,
      statement: 'In a town of n people labeled 1 to n, there might be a secret town judge. The judge trusts nobody, and everybody else trusts the judge. Given a list of [a, b] pairs meaning "person a trusts person b", return the judge label or -1 if no judge exists.',
      example: 'Input: n = 3, trust = [[1,3],[2,3]] -> Output: 3 (both 1 and 2 trust 3, and 3 trusts nobody).',
      why: 'Each person is a node and each trust pair is a directed edge, so the judge simply has out-degree 0 and in-degree n - 1.',
      hints: [
        'You do not even need to walk the graph — just count arrows going in and arrows going out.',
        'Use a single score array: subtract 1 when a person trusts someone, and add 1 when someone trusts them.'
      ],
      brute: {
        desc: 'For each person from 1 to n, scan the entire trust list to check they trust nobody and everyone else trusts them.',
        time: 'O(n * E)',
        space: 'O(1)',
        code: `def find_judge_brute(n, trust):
    for person in range(1, n + 1):
        trusts_someone = False
        trusted_by = 0
        for a, b in trust:
            if a == person:
                trusts_someone = True
                break
            if b == person:
                trusted_by += 1
        if not trusts_someone and trusted_by == n - 1:
            return person
    return -1`
      },
      optimal: {
        desc: 'Maintain a trust balance (in-degree minus out-degree) for every person. Only the judge can reach a score of n - 1.',
        time: 'O(n + E)',
        space: 'O(n)',
        code: `def find_judge(n, trust):
    # Track (incoming trust - outgoing trust) for people 1..n
    score = [0] * (n + 1)

    # Update scores for every trust arrow a -> b
    for a, b in trust:
        score[a] -= 1  # person a trusts someone, so lose 1 point
        score[b] += 1  # person b is trusted, so gain 1 point

    # The judge has score n - 1 (trusted by all others, trusts none)
    for person in range(1, n + 1):
        if score[person] == n - 1:
            return person

    # Nobody met both conditions
    return -1`
      },
      dryRun: 'n = 3, trust = [[1,3],[2,3]]\nscore starts as [0, 0, 0, 0]\nPair [1,3]: score[1]=-1, score[3]=1\nPair [2,3]: score[2]=-1, score[3]=2\nCheck 1..3: person 3 has score 2 == n - 1 -> return 3',
      trap: 'Forgetting the single-person edge case (n = 1, trust = []): person 1 has score 0 which equals n - 1, so the judge is 1. Always loop from 1 to n.'
    },
    {
      id: 'grp-02',
      title: 'Find Center of Star Graph',
      diff: 'Easy',
      xp: 10,
      statement: 'A star graph has one center node connected to every other node, and no other edges exist. Given the list of edges, return the label of the center node.',
      example: 'Input: edges = [[1,2],[2,3],[4,2]] -> Output: 2 (node 2 appears in every edge).',
      why: 'The center is the only node with degree greater than 1, so it must appear in the very first two edges.',
      hints: [
        'In a star graph, what do ALL edges have in common?',
        'Look closely at just edges[0] and edges[1] — whichever number appears in both is the center!'
      ],
      brute: {
        desc: 'Count the degree (number of connected edges) of every node and return the one with degree equal to total edges.',
        time: 'O(E)',
        space: 'O(E)',
        code: `def find_center_brute(edges):
    degree = {}
    for u, v in edges:
        degree[u] = degree.get(u, 0) + 1
        degree[v] = degree.get(v, 0) + 1
    for node, count in degree.items():
        if count == len(edges):
            return node
    return -1`
      },
      optimal: {
        desc: 'Because the center is part of every edge, comparing just the first two edges immediately reveals the shared node.',
        time: 'O(1)',
        space: 'O(1)',
        code: `def find_center(edges):
    # Take the two nodes from the first edge
    a, b = edges[0]
    # Take the two nodes from the second edge
    c, d = edges[1]

    # Whichever node from edge 0 also shows up in edge 1 is the center
    if a == c or a == d:
        return a
    return b`
      },
      dryRun: 'edges = [[1,2],[2,3],[4,2]]\na, b = 1, 2\nc, d = 2, 3\nIs a==c (1==2)? No. Is a==d (1==3)? No.\nReturn b -> 2',
      trap: 'Over-engineering a full BFS or adjacency list when graph properties (every edge touches the center) give an instant O(1) answer.'
    },
    {
      id: 'grp-03',
      title: 'Find if Path Exists in Graph',
      diff: 'Easy',
      xp: 10,
      statement: 'You are given n nodes (0 to n - 1), a list of undirected edges, a source node, and a destination node. Return True if there is any path from source to destination, and False otherwise.',
      example: 'Input: n = 3, edges = [[0,1],[1,2],[2,0]], source = 0, destination = 2 -> Output: True (0 -> 2 or 0 -> 1 -> 2).',
      why: 'Asking whether two nodes can reach each other in a network is the textbook job for BFS or DFS with a visited set.',
      hints: [
        'First build an adjacency list so you can quickly look up neighbors of any node.',
        'Start a queue at source, mark nodes visited as you add them, and stop early if you reach destination.'
      ],
      brute: {
        desc: 'Use recursive DFS without careful pruning and keep scanning the raw edge list at each step to find neighbors.',
        time: 'O(n * E)',
        space: 'O(n)',
        code: `def valid_path_brute(n, edges, source, destination):
    visited = set()

    def dfs(node):
        if node == destination:
            return True
        visited.add(node)
        for u, v in edges:
            if u == node and v not in visited and dfs(v):
                return True
            if v == node and u not in visited and dfs(u):
                return True
        return False

    return dfs(source)`
      },
      optimal: {
        desc: 'Build an adjacency list once, then run iterative BFS from source. Stop and return True as soon as destination is reached.',
        time: 'O(V + E)',
        space: 'O(V + E)',
        code: `from collections import defaultdict, deque


def valid_path(n, edges, source, destination):
    # Quick shortcut: already standing on the destination
    if source == destination:
        return True

    # Build an undirected adjacency list
    graph = defaultdict(list)
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)

    # Start BFS queue at source and mark it visited right away
    queue = deque([source])
    visited = {source}

    # Explore reachable nodes until queue is empty
    while queue:
        node = queue.popleft()
        for neighbor in graph[node]:
            # Found a valid path!
            if neighbor == destination:
                return True
            # Queue unseen neighbors so we do not loop forever
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    # Exhausted all reachable nodes without seeing destination
    return False`
      },
      dryRun: 'n = 3, edges = [[0,1],[1,2]], source = 0, destination = 2\ngraph = {0:[1], 1:[0,2], 2:[1]}\nqueue=[0], visited={0}\npop 0 -> push 1, visited={0,1}\npop 1 -> neighbor 2 == destination -> return True',
      trap: 'Forgetting to add edges in BOTH directions (u -> v and v -> u) when the graph is undirected, which makes valid paths look disconnected.'
    },
    {
      id: 'grp-04',
      title: 'Flood Fill',
      diff: 'Easy',
      xp: 10,
      statement: 'Given a 2D image grid of pixel colors, a starting cell (sr, sc), and a new color, recolor the starting pixel and every 4-directionally connected pixel that has the same original color (just like the paint bucket tool).',
      example: 'Input: image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2 -> Output: [[2,2,2],[2,2,0],[2,0,1]].',
      why: 'A 2D grid is an implicit graph where each cell connects to its up, down, left, and right neighbors — perfect for DFS/BFS.',
      hints: [
        'What happens if the new color is already the exact same as the starting pixel color?',
        'Save the original color first, then spread to neighbors that stay in bounds and match the original color.'
      ],
      brute: {
        desc: 'Repeatedly scan the entire grid marking cells adjacent to already-filled cells until no cell changes color in a full pass.',
        time: 'O((R * C)^2)',
        space: 'O(R * C)',
        code: `def flood_fill_brute(image, sr, sc, color):
    rows, cols = len(image), len(image[0])
    old = image[sr][sc]
    if old == color:
        return image
    image[sr][sc] = color
    changed = True
    while changed:
        changed = False
        for r in range(rows):
            for c in range(cols):
                if image[r][c] == old:
                    for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                        nr, nc = r + dr, c + dc
                        if 0 <= nr < rows and 0 <= nc < cols and image[nr][nc] == color:
                            image[r][c] = color
                            changed = True
                            break
    return image`
      },
      optimal: {
        desc: 'Run BFS (or DFS) starting from (sr, sc), immediately painting each matching neighbor with the new color so we never revisit it.',
        time: 'O(R * C)',
        space: 'O(R * C)',
        code: `from collections import deque


def flood_fill(image, sr, sc, color):
    rows, cols = len(image), len(image[0])
    original = image[sr][sc]

    # If the color is already the same, nothing changes (prevents infinite loop)
    if original == color:
        return image

    # Paint the starting pixel and enqueue it
    image[sr][sc] = color
    queue = deque([(sr, sc)])

    # Check all 4 adjacent neighbors
    while queue:
        r, c = queue.popleft()
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            # Stay inside the grid and only recolor matching original pixels
            if 0 <= nr < rows and 0 <= nc < cols and image[nr][nc] == original:
                image[nr][nc] = color
                queue.append((nr, nc))

    return image`
      },
      dryRun: 'image=[[1,1],[1,0]], sr=0, sc=0, color=2\noriginal=1, paint (0,0)->2, queue=[(0,0)]\npop (0,0): paint (1,0)->2 and (0,1)->2\npop (1,0): (1,1) is 0 (skip)\npop (0,1): (1,1) is 0 (skip)\nreturn [[2,2],[2,0]]',
      trap: 'Skipping the `if original == color: return image` guard causes infinite recursion/looping when painting a region with its own color.'
    },
    {
      id: 'grp-05',
      title: 'Number of Islands',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given an m x n grid of "1" (land) and "0" (water), count how many separate islands exist. An island is formed by connecting adjacent land cells horizontally or vertically.',
      example: 'Input: [["1","1","0"],["1","0","0"],["0","0","1"]] -> Output: 2 (one top-left island and one bottom-right island).',
      why: 'Every island is a connected component of "1" cells, so each time we spot an unvisited "1", we flood-fill the whole island and increment our counter.',
      hints: [
        'Loop over every cell in the grid. Only start a search when you hit a "1".',
        'Sinking visited land cells by turning "1" into "0" prevents double-counting without needing a separate visited set.'
      ],
      brute: {
        desc: 'Keep a separate union-like list of land sets and merge overlapping component sets every time you inspect a land cell.',
        time: 'O((R * C)^2)',
        space: 'O(R * C)',
        code: `def num_islands_brute(grid):
    rows, cols = len(grid), len(grid[0])
    groups = []

    def find_group(cell):
        for i, g in enumerate(groups):
            if cell in g:
                return i
        return -1

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                idx = len(groups)
                groups.append({(r, c)})
                for dr, dc in [(-1, 0), (0, -1)]:
                    nr, nc = r + dr, c + dc
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1":
                        other = find_group((nr, nc))
                        if other != idx:
                            groups[other].update(groups[idx])
                            groups[idx] = set()
                            idx = other
    return sum(1 for g in groups if g)`
      },
      optimal: {
        desc: 'Scan the grid; whenever we find unvisited land ("1"), increment the island count and run BFS to sink the entire island into "0".',
        time: 'O(R * C)',
        space: 'O(min(R, C))',
        code: `from collections import deque


def num_islands(grid):
    if not grid:
        return 0

    rows, cols = len(grid), len(grid[0])
    islands = 0

    def sink_island(start_r, start_c):
        # Mark starting land cell as water right away
        grid[start_r][start_c] = "0"
        queue = deque([(start_r, start_c)])
        while queue:
            r, c = queue.popleft()
            for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                nr, nc = r + dr, c + dc
                # If neighbor is still land, sink it and explore from it
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1":
                    grid[nr][nc] = "0"
                    queue.append((nr, nc))

    # Visit every cell once; each un-sunk "1" starts a brand new island
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1
                sink_island(r, c)

    return islands`
      },
      dryRun: 'grid = [["1","0"],["1","1"]]\n(0,0)=="1": islands=1, sink (0,0)->(1,0)->(1,1) all become "0"\n(0,1)=="0" skip\n(1,0)=="0" skip\n(1,1)=="0" skip\nreturn 1',
      trap: 'Checking `grid[r][c] == 1` (integer) instead of `"1"` (string), or forgetting that diagonal cells do NOT connect islands.'
    },
    {
      id: 'grp-06',
      title: 'Max Area of Island',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'Given a grid of 1s (land) and 0s (water), find the size (number of cells) of the largest island. If there is no land, return 0.',
      example: 'Input: [[0,1,1],[0,1,0],[1,0,0]] -> Output: 3 (top-right island has 3 cells, bottom-left has 1).',
      why: 'Just like counting islands, this traverses each connected component — except now it adds up how many cells belong to each component.',
      hints: [
        'Write a helper function `area(r, c)` that returns 0 if out of bounds or water.',
        'Otherwise mark the cell as visited and return 1 + area of all 4 neighbors.'
      ],
      brute: {
        desc: 'For every land cell, run a fresh BFS from scratch with a new visited set to measure its island size and keep the max.',
        time: 'O((R * C)^2)',
        space: 'O(R * C)',
        code: `from collections import deque


def max_area_brute(grid):
    rows, cols = len(grid), len(grid[0])
    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                seen = {(r, c)}
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1 and (nr, nc) not in seen:
                            seen.add((nr, nc))
                            q.append((nr, nc))
                best = max(best, len(seen))
    return best`
      },
      optimal: {
        desc: 'Use a single DFS/BFS across the grid so every cell is measured exactly once, tracking the maximum component size.',
        time: 'O(R * C)',
        space: 'O(R * C)',
        code: `def max_area_of_island(grid):
    rows, cols = len(grid), len(grid[0])
    visited = set()

    def measure(r, c):
        # Stop if out of bounds, water, or already counted
        if r < 0 or r >= rows or c < 0 or c >= cols:
            return 0
        if grid[r][c] == 0 or (r, c) in visited:
            return 0

        # Count this cell and mark it visited
        visited.add((r, c))

        # Add the sizes reachable from all 4 directions
        return (
            1
            + measure(r + 1, c)
            + measure(r - 1, c)
            + measure(r, c + 1)
            + measure(r, c - 1)
        )

    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1 and (r, c) not in visited:
                best = max(best, measure(r, c))

    return best`
      },
      dryRun: 'grid=[[1,1],[0,1]]\nmeasure(0,0): visits (0,0) -> + measure(0,1)\nmeasure(0,1): visits (0,1) -> + measure(1,1)\nmeasure(1,1): visits (1,1) -> returns 1\nTotal area = 3, best = 3',
      trap: 'Double-counting cells when you forget to mark `(r, c)` visited before recursing into neighbors, causing infinite recursion.'
    },
    {
      id: 'grp-07',
      title: 'Number of Provinces',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'There are n cities. An n x n matrix isConnected has isConnected[i][j] = 1 if city i and city j are directly connected. A province is a group of directly or indirectly connected cities. Return the total number of provinces.',
      example: 'Input: isConnected = [[1,1,0],[1,1,0],[0,0,1]] -> Output: 2 (cities 0 & 1 form one province; city 2 is alone).',
      why: 'The input is simply an adjacency matrix representation of an undirected graph, and we want the number of connected components.',
      hints: [
        'Keep a `visited` set of cities from 0 to n - 1.',
        'For each city not yet visited, increment `provinces` and DFS/BFS through all cities connected to it.'
      ],
      brute: {
        desc: 'Repeatedly merge lists of connected cities until no two lists share a city.',
        time: 'O(n^3)',
        space: 'O(n^2)',
        code: `def find_circle_num_brute(is_connected):
    n = len(is_connected)
    groups = [{i} for i in range(n)]
    merged = True
    while merged:
        merged = False
        for i in range(len(groups)):
            for j in range(i + 1, len(groups)):
                if any(is_connected[a][b] == 1 for a in groups[i] for b in groups[j]):
                    groups[i].update(groups[j])
                    groups.pop(j)
                    merged = True
                    break
            if merged:
                break
    return len(groups)`
      },
      optimal: {
        desc: 'Loop through every city; whenever a city is unvisited, start a DFS to mark its entire province visited and add 1 to the count.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `def find_circle_num(is_connected):
    n = len(is_connected)
    visited = set()
    provinces = 0

    def dfs(city):
        # Mark every directly connected unvisited neighbor
        for neighbor in range(n):
            if is_connected[city][neighbor] == 1 and neighbor not in visited:
                visited.add(neighbor)
                dfs(neighbor)

    # Each unvisited city starts a new province
    for city in range(n):
        if city not in visited:
            provinces += 1
            visited.add(city)
            dfs(city)

    return provinces`
      },
      dryRun: 'is_connected = [[1,1,0],[1,1,0],[0,0,1]]\ncity 0 unvisited -> provinces=1, visited={0}, dfs finds 1 -> visited={0,1}\ncity 1 visited -> skip\ncity 2 unvisited -> provinces=2, visited={0,1,2}\nreturn 2',
      trap: 'Confusing an adjacency matrix with a 2D island grid! In an adjacency matrix, city i connects to city j whenever matrix[i][j] == 1, even if i and j are not adjacent row/column numbers.'
    },
    {
      id: 'grp-08',
      title: 'Keys and Rooms',
      diff: 'Easy-Med',
      xp: 15,
      statement: 'There are n locked rooms labeled 0 to n - 1. Room 0 starts unlocked. Each room holds a list of keys to other rooms. Return True if you can eventually visit every single room.',
      example: 'Input: rooms = [[1],[2],[3],[]] -> Output: True (0 -> 1 -> 2 -> 3 unlocks everything).',
      why: 'Each room is a node and each key inside it is a directed edge — we simply check if DFS/BFS from node 0 reaches all n nodes.',
      hints: [
        'Start with room 0 in your stack/queue and in your visited set.',
        'At the end, compare `len(visited)` to `len(rooms)`.'
      ],
      brute: {
        desc: 'Keep looping over all rooms you have unlocked, gathering new keys until an entire pass unlocks zero new rooms.',
        time: 'O(n * (n + K))',
        space: 'O(n)',
        code: `def can_visit_all_rooms_brute(rooms):
    unlocked = {0}
    changed = True
    while changed:
        changed = False
        for room in list(unlocked):
            for key in rooms[room]:
                if key not in unlocked:
                    unlocked.add(key)
                    changed = True
    return len(unlocked) == len(rooms)`
      },
      optimal: {
        desc: 'Run a single DFS using a stack starting from room 0, collecting each newly found key once.',
        time: 'O(n + K)',
        space: 'O(n)',
        code: `def can_visit_all_rooms(rooms):
    # Room 0 starts unlocked
    visited = {0}
    stack = [0]

    # Walk through rooms using keys as directed edges
    while stack:
        room = stack.pop()
        for key in rooms[room]:
            # Only enter rooms we have not unlocked yet
            if key not in visited:
                visited.add(key)
                stack.append(key)

    # True only if every room from 0 to n - 1 was reached
    return len(visited) == len(rooms)`
      },
      dryRun: 'rooms = [[1,3],[3,0,1],[2],[0]]\nvisited={0}, stack=[0]\npop 0 -> keys 1,3 -> visited={0,1,3}, stack=[1,3]\npop 3 -> key 0 already seen\npop 1 -> keys 3,0,1 already seen\nlen(visited)=3 != 4 -> return False',
      trap: 'Assuming a room can only hold keys in forward order. Keys can loop back (like room 1 holding key 0), so a `visited` set is mandatory.'
    },
    {
      id: 'grp-09',
      title: 'Rotting Oranges',
      diff: 'Medium',
      xp: 25,
      statement: 'In a grid, 0 is empty, 1 is a fresh orange, and 2 is a rotten orange. Every minute, any fresh orange adjacent (4-directionally) to a rotten orange becomes rotten. Return the minimum minutes until no fresh orange remains, or -1 if impossible.',
      example: 'Input: [[2,1,1],[1,1,0],[0,1,1]] -> Output: 4 (rot spreads one wave per minute across the grid).',
      why: 'Because rot spreads from ALL initially rotten oranges at the exact same speed, multi-source BFS naturally finds the minimum time.',
      hints: [
        'Push ALL starting rotten oranges (value 2) into the queue BEFORE starting the BFS loop.',
        'Count fresh oranges upfront so you can check at the end if any remain unreachable.'
      ],
      brute: {
        desc: 'Simulate minute by minute by scanning the entire grid each round and recording which fresh oranges turn rotten this minute.',
        time: 'O((R * C)^2)',
        space: 'O(R * C)',
        code: `def oranges_rotting_brute(grid):
    rows, cols = len(grid), len(grid[0])
    minutes = 0
    while True:
        to_rot = []
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == 1:
                    for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                        nr, nc = r + dr, c + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 2:
                            to_rot.append((r, c))
                            break
        if not to_rot:
            break
        for r, c in to_rot:
            grid[r][c] = 2
        minutes += 1
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                return -1
    return minutes`
      },
      optimal: {
        desc: 'Seed a BFS queue with every rotten orange and track the fresh count. Process one wave (minute) at a time until no fresh oranges remain.',
        time: 'O(R * C)',
        space: 'O(R * C)',
        code: `from collections import deque


def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0

    # Step 1: Queue every rotten orange and count all fresh ones
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    # Step 2: Spread rot one full wave (minute) at a time
    minutes = 0
    while queue and fresh > 0:
        minutes += 1
        # Only process the oranges that were already rotten at the start of this minute
        for _ in range(len(queue)):
            r, c = queue.popleft()
            for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2  # infect the fresh orange
                    fresh -= 1
                    queue.append((nr, nc))

    # Step 3: Return -1 if any fresh orange could never be reached
    return minutes if fresh == 0 else -1`
      },
      dryRun: 'grid=[[2,1],[1,1]]\nqueue=[(0,0)], fresh=3, minutes=0\nMin 1: pop (0,0) -> rot (1,0),(0,1), fresh=1, queue=[(1,0),(0,1)]\nMin 2: pop (1,0),(0,1) -> rot (1,1), fresh=0\nLoop ends -> return 2',
      trap: 'Forgetting `and fresh > 0` in the while condition, which adds an extra empty minute after the last orange has already rotted.'
    },
    {
      id: 'grp-10',
      title: 'Course Schedule',
      diff: 'Medium',
      xp: 25,
      statement: 'There are numCourses courses labeled 0 to numCourses - 1. Each pair [course, prereq] means you must finish prereq before taking course. Return True if it is possible to finish all courses.',
      example: 'Input: numCourses = 2, prerequisites = [[1,0]] -> Output: True (take 0 first, then 1). With [[1,0],[0,1]] -> False (cycle).',
      why: 'Finishing all courses is possible if and only if the prerequisite graph has no cycle — classic Kahn topological sort.',
      hints: [
        'Track how many prerequisites (indegree) each course is still waiting for.',
        'Start a queue with every course whose indegree is 0, then "take" them one by one and unlock their dependents.'
      ],
      brute: {
        desc: 'Run a fresh DFS from every single course keeping the current recursion path to detect if any course loops back to itself.',
        time: 'O(V * (V + E))',
        space: 'O(V + E)',
        code: `from collections import defaultdict


def can_finish_brute(num_courses, prerequisites):
    graph = defaultdict(list)
    for course, prereq in prerequisites:
        graph[prereq].append(course)

    def has_cycle(node, path):
        if node in path:
            return True
        path.add(node)
        for nxt in graph[node]:
            if has_cycle(nxt, path):
                return True
        path.remove(node)
        return False

    for c in range(num_courses):
        if has_cycle(c, set()):
            return False
    return True`
      },
      optimal: {
        desc: 'Use Kahn algorithm (BFS topological sort): repeatedly take courses with 0 remaining prerequisites and reduce neighbors indegree.',
        time: 'O(V + E)',
        space: 'O(V + E)',
        code: `from collections import defaultdict, deque


def can_finish(num_courses, prerequisites):
    # Step 1: Build directed graph prereq -> course and count prerequisites needed
    graph = defaultdict(list)
    indegree = [0] * num_courses
    for course, prereq in prerequisites:
        graph[prereq].append(course)
        indegree[course] += 1

    # Step 2: Start with every course that has zero prerequisites
    queue = deque([c for c in range(num_courses) if indegree[c] == 0])
    taken = 0

    # Step 3: Take ready courses and unlock the ones that depended on them
    while queue:
        current = queue.popleft()
        taken += 1
        for nxt in graph[current]:
            indegree[nxt] -= 1
            # When all prerequisites are satisfied, this course is ready!
            if indegree[nxt] == 0:
                queue.append(nxt)

    # If we could take every course, there was no cycle
    return taken == num_courses`
      },
      dryRun: 'numCourses=3, prereqs=[[1,0],[2,1]]\ngraph={0:[1], 1:[2]}, indegree=[0,1,1]\nqueue=[0], taken=0\npop 0 -> taken=1, indegree[1]=0 -> queue=[1]\npop 1 -> taken=2, indegree[2]=0 -> queue=[2]\npop 2 -> taken=3 -> 3 == 3 -> return True',
      trap: 'Drawing the arrow backwards (`course -> prereq` instead of `prereq -> course`) or using a single global `visited` set in DFS cycle detection instead of tracking nodes currently on the active recursion stack.'
    },
    {
      id: 'grp-11',
      title: 'Redundant Connection',
      diff: 'Medium',
      xp: 25,
      statement: 'A tree with n nodes (1 to n) had one extra edge added, creating a single cycle. Given the list of edges in order, return the edge that can be removed so the graph becomes a tree again (if multiple exist, return the last one in the input).',
      example: 'Input: edges = [[1,2],[1,3],[2,3]] -> Output: [2,3] (nodes 2 and 3 are already connected via 1).',
      why: 'Union-Find (Disjoint Set Union) tracks connected groups as we add edges one by one — the first edge joining two nodes in the SAME group closes the cycle.',
      hints: [
        'Start with each node in its own group: `parent[i] = i`.',
        'Before connecting u and v, check if `find(u) == find(v)`. If they already share the same root, [u, v] is the redundant edge!'
      ],
      brute: {
        desc: 'For each edge [u, v], run BFS/DFS on the graph built so far to check if u can already reach v before adding the edge.',
        time: 'O(n^2)',
        space: 'O(n)',
        code: `from collections import defaultdict, deque


def find_redundant_brute(edges):
    graph = defaultdict(list)

    def can_reach(src, dst):
        q = deque([src])
        seen = {src}
        while q:
            node = q.popleft()
            if node == dst:
                return True
            for nxt in graph[node]:
                if nxt not in seen:
                    seen.add(nxt)
                    q.append(nxt)
        return False

    for u, v in edges:
        if u in graph and v in graph and can_reach(u, v):
            return [u, v]
        graph[u].append(v)
        graph[v].append(u)
    return []`
      },
      optimal: {
        desc: 'Use Union-Find with path compression. As we process each edge, the first pair that already shares a root creates the cycle.',
        time: 'O(n * alpha(n))',
        space: 'O(n)',
        code: `def find_redundant_connection(edges):
    n = len(edges)
    # Every node starts as the leader (parent) of its own group
    parent = list(range(n + 1))

    def find(x):
        # Follow parent pointers to the root and flatten the path
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    for u, v in edges:
        root_u = find(u)
        root_v = find(v)
        # Same leader means u and v are already connected -> cycle found!
        if root_u == root_v:
            return [u, v]
        # Otherwise merge the two groups into one
        parent[root_u] = root_v

    return []`
      },
      dryRun: 'edges=[[1,2],[1,3],[2,3]]\nparent=[0,1,2,3]\n[1,2]: find(1)=1, find(2)=2 -> parent[1]=2\n[1,3]: find(1)=2, find(3)=3 -> parent[2]=3\n[2,3]: find(2)=3, find(3)=3 -> SAME -> return [2,3]',
      trap: 'Forgetting that nodes are 1-indexed (1..n), so allocating `list(range(n))` causes an IndexError on node n.'
    },
    {
      id: 'grp-12',
      title: 'Shortest Path in Binary Matrix',
      diff: 'Medium',
      xp: 25,
      statement: 'Given an n x n binary grid (0 = open, 1 = blocked), find the length of the shortest clear path from top-left (0, 0) to bottom-right (n - 1, n - 1). You can move in all 8 directions (including diagonals). Return -1 if no path exists.',
      example: 'Input: [[0,1],[1,0]] -> Output: 2 (diagonal step from (0,0) to (1,1) visits 2 cells).',
      why: 'Every move has equal cost (1 step), so BFS guarantees the very first time we reach the bottom-right corner is the shortest path.',
      hints: [
        'Check upfront whether the start cell (0, 0) or end cell (n - 1, n - 1) is blocked with 1.',
        'Store `(row, col, distance)` in the queue and allow all 8 neighbor offsets.'
      ],
      brute: {
        desc: 'Explore every simple path from (0, 0) to (n - 1, n - 1) using DFS backtracking and track the shortest length seen.',
        time: 'O(8^(n^2))',
        space: 'O(n^2)',
        code: `def shortest_path_brute(grid):
    n = len(grid)
    if grid[0][0] == 1 or grid[n - 1][n - 1] == 1:
        return -1
    dirs = [(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]
    best = [float("inf")]

    def dfs(r, c, dist):
        if dist >= best[0]:
            return
        if r == n - 1 and c == n - 1:
            best[0] = dist
            return
        grid[r][c] = 1
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0:
                dfs(nr, nc, dist + 1)
        grid[r][c] = 0

    dfs(0, 0, 1)
    return -1 if best[0] == float("inf") else best[0]`
      },
      optimal: {
        desc: 'Run BFS from (0, 0) with 8 directions, marking cells blocked as soon as they are queued. The first time we pop (n-1, n-1) is guaranteed shortest.',
        time: 'O(n^2)',
        space: 'O(n^2)',
        code: `from collections import deque


def shortest_path_binary_matrix(grid):
    n = len(grid)
    # Blocked start or finish means no path can exist
    if grid[0][0] == 1 or grid[n - 1][n - 1] == 1:
        return -1

    # All 8 movement directions (horizontal, vertical, diagonal)
    dirs = [
        (-1, -1), (-1, 0), (-1, 1),
        (0, -1),           (0, 1),
        (1, -1),  (1, 0),  (1, 1),
    ]

    # Queue stores (row, col, path_length_so_far)
    queue = deque([(0, 0, 1)])
    grid[0][0] = 1  # mark visited immediately

    while queue:
        r, c, dist = queue.popleft()
        # First arrival at bottom-right is the shortest possible path
        if r == n - 1 and c == n - 1:
            return dist

        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0:
                grid[nr][nc] = 1  # mark right when pushing into queue
                queue.append((nr, nc, dist + 1))

    return -1`
      },
      dryRun: 'grid=[[0,1],[1,0]], n=2\nqueue=[(0,0,1)], grid[0][0]=1\npop (0,0,1) -> checks 8 dirs -> finds (1,1)==0 -> push (1,1,2)\npop (1,1,2) -> reached (1,1) -> return 2',
      trap: 'Starting `dist` at 0 instead of 1 (the problem counts cells in the path, not edges), or forgetting the 1x1 grid edge case `[[0]]` which returns 1.'
    }
  ]
};
