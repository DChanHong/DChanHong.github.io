---
title: "그래프 (Graph) 이론"
description: "그래프의 개념과 특징, 방향·순환 여부에 따른 종류, 인접 행렬·인접 리스트 표현 방식, DFS와 BFS 탐색 구현 방법을 정리한 글입니다."
date: "2024-08-25T03:26:21.860Z"
updated: "2026-11-27T05:20:15.220Z"
category: "알고리즘"
keywords: ["그래프", "자료구조"]
originalUrl: "https://velog.io/@hongchee/%EA%B7%B8%EB%9E%98%ED%94%84-Graph-%EC%9D%B4%EB%A1%A0"
originalPostId: "d637dfe8-9ae8-46f5-8733-574429f4ed91"
thumbnail: "/assets/images/graphs/39c5d15a5e7c12.jpeg"
preview: "/assets/images/graphs/39c5d15a5e7c12.preview.webp"
---

> 그래프란?

### 그래프

: 단순히 노드(N, Node)와 그 노드를 연결하는 간선(E, Edge)을 하나로 모아 놓은 자료구조이다.

* 연결되어 있는 객체 간의 관계를 표현할 수 있는 자료구조이다.
  Ex) 지도, 지하철 노선도의 최단 경로, 전기 회로의 소자들
* 그래프는 여러 개의 고립된 부분 그래프로 구성될 수 있다.

### 그래프의 특징

* 방향성 그래프와 무방향성 그래프가 존재한다.
* 루트 노드의 개념이 없다.
* 사이클

  * 사이클이 가능
  * 자체 간선(self-loop)도 가능
  * 순환 그래프(Cycle), 비순환 그래프(Acyclic) 모두 존재
* 루트 노드의 개념이 없다.
* 부모-자식의 개념이 없다.
* 순회: DFS, BFS

### 그래프의 종류

**& 방향성 그래프와 무방향성 그래프**

![](/assets/images/graphs/39c5d15a5e7c12.jpeg)

**& 사이클릭 그래프와 에이사이클릭 그래프**

* 사이클릭 그래프: 사이클이 있는 그래프
* 에이사이클릭 그래프: 사이클이 없는 그래프

![](/assets/images/graphs/4c7dbbd2653277.jpeg)

### 그래프를 표현하는 방법

**& 어드재이선시 매트릭스(Adjacency Matrix)와 어드재이선시 리스트(Adjacency List)**

1. 어드재이선시 매트릭스(Adjacency Matrix)

* 그래프를 표에 표현하는 방법
* 연결되어 있으면 1로, 연결이 안 됐다면 0으로 표현

![](/assets/images/graphs/e02b39356e463e.jpeg)

2. 어드재이선시 리스트(Adjacency List)

* 배열 방에 모든 노드를 집어넣고 인접한 노드들을 모두 링크드 리스트로 나열하는 것이다.

![](/assets/images/graphs/888c6a30f48e5c.jpeg)

---

> 그래프를 검색하는 방법

1. Depth-First Search(DFS)

: 깊이 우선 검색

* Stack을 사용하여 구현한다.
* 재귀를 이용하면 좋다.
* 트리에 사용하는 후위, 중위, 전위 탐색이 예이다.

![](/assets/images/graphs/f409e4cdbf9eda.png)

& Stack을 이용한 구현 방식

```
// 그래프는 인접 리스트로 표현됩니다.
// 노드와 그 노드에 연결된 인접 노드를 배열로 표현합니다.
const graph = {
  A: ["B", "C"],
  B: ["D", "E"],
  C: ["F"],
  D: [],
  E: ["F"],
  F: [],
};

// 스택을 이용한 깊이 우선 탐색 함수
function dfsIterative(graph, start) {
  // 시작 노드를 스택에 추가합니다.
  const stack = [start];
  // 방문한 노드를 추적하기 위한 Set입니다.
  const visited = new Set();

  // 스택이 비어 있지 않을 때까지 반복합니다.
  while (stack.length > 0) {
    // 스택에서 노드를 하나 꺼냅니다.
    const node = stack.pop();

    // 현재 노드가 방문되지 않았다면 처리합니다.
    if (!visited.has(node)) {
      // 현재 노드를 처리합니다. (여기서는 콘솔에 출력)
      console.log(node);

      // 현재 노드를 방문한 것으로 표시합니다.
      visited.add(node);

      // 현재 노드의 모든 인접 노드들을 스택에 추가합니다.
      // 인접 노드를 역순으로 추가하여, 원래 순서로 탐색되도록 합니다.
      for (const neighbor of graph[node]) {
        stack.push(neighbor);
      }
    }
  }
}
```

& 재귀를 이용한 구현 방식

```
const graph = {
    A: ['B', 'C'],
    B: ['D', 'E'],
    C: ['F'],
    D: [],
    E: ['F'],
    F: []
};

// 재귀를 이용한 깊이 우선 탐색 함수
function dfsRecursive(graph, start, visited = new Set()) {
    // 현재 노드가 이미 방문된 노드이면, 탐색을 중단합니다.
    if (visited.has(start)) return;
    
    // 현재 노드를 처리합니다. (여기서는 콘솔에 출력)
    console.log(start);
    
    // 현재 노드를 방문한 것으로 표시합니다.
    visited.add(start);
    
    // 현재 노드의 모든 인접 노드들에 대해 재귀적으로 DFS를 수행합니다.
    for (const neighbor of graph[start]) {
        dfsRecursive(graph, neighbor, visited);
    }
}
```

2. Breadth-First Search(BFS)

: 너비 우선 검색

* 큐로 구현

![](/assets/images/graphs/a13e685e3e8113.png)

```
function bfs(graph, startNode) {
    let visited = new Set(); // 방문한 노드를 저장하는 집합
    let queue = [startNode]; // 탐색을 진행할 큐에 시작 노드를 추가

    while (queue.length > 0) {
        let currentNode = queue.shift(); // 큐에서 첫 번째 노드를 꺼내서 현재 노드로 설정
        if (!visited.has(currentNode)) { // 현재 노드를 방문한 적이 없는 경우
            console.log(currentNode); // 현재 노드를 출력(혹은 다른 작업 수행)
            visited.add(currentNode); // 현재 노드를 방문 처리
            // 인접 노드를 큐에 추가
            let neighbors = graph[currentNode];
            for (let i = 0; i < neighbors.length; i++) {
                let neighbor = neighbors[i];
                if (!visited.has(neighbor)) {
                    queue.push(neighbor);
                }
            }
        }
    }
}

// 그래프를 인접 리스트로 표현
let graph = {
    A: ['B', 'C'],
    B: ['A', 'D', 'E'],
    C: ['A', 'F'],
    D: ['B'],
    E: ['B', 'F'],
    F: ['C', 'E']
};

// BFS 실행
bfs(graph, 'A');
```

> 마무리

* DFS, BFS라는 단어를 코딩 테스트에서 자주 봐 왔던 것 같은데, 이에 대한 단어가 무엇인지 이제 알 수 있게 됐다.
* 그리고 역시나 정리를 해 뒀지만, 제대로 잘 적용할 수 있을지는 아직 잘 모르겠다.
