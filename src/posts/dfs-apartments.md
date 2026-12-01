---
title: "DFS 문제 풀이 ( feat: 단지번호 붙이기 실버1 )"
description: "백준 2667번 ‘단지번호붙이기’ 문제를 DFS로 해결하며, 2차원 지도에서 연결된 집들을 탐색하고 각 단지의 집 수를 오름차순으로 출력하는 과정을 정리합니다.\n"
date: "2024-10-28T11:17:20.848Z"
updated: "2026-11-28T01:31:30.813Z"
category: "알고리즘"
keywords: ["DFS"]
originalUrl: "https://velog.io/@hongchee/DFS-%EB%AC%B8%EC%A0%9C-%ED%92%80%EC%9D%B4-feat-%EB%8B%A8%EC%A7%80%EB%B2%88%ED%98%B8-%EB%B6%99%EC%9D%B4%EA%B8%B0-%EC%8B%A4%EB%B2%841"
originalPostId: "bb776741-6416-47ba-bc5e-13eee9fead2f"
thumbnail: "/assets/images/dfs-apartments/af67a47f0ee1b3.jpeg"
preview: "/assets/images/dfs-apartments/af67a47f0ee1b3.preview.webp"
---

> **단지번호붙이기**

https://www.acmicpc.net/problem/2667

### 문제

<그림 1>과 같이 정사각형 모양의 지도가 있다. 1은 집이 있는 곳을, 0은 집이 없는 곳을 나타낸다. 철수는 이 지도를 가지고 연결된 집의 모임인 단지를 정의하고, 단지에 번호를 붙이려 한다. 여기서 연결되었다는 것은 어떤 집이 좌우 혹은 아래위로 다른 집이 있는 경우를 말한다. 대각선상에 집이 있는 경우는 연결된 것이 아니다. <그림 2>는 <그림 1>을 단지별로 번호를 붙인 것이다. 지도를 입력하여 단지 수를 출력하고, 각 단지에 속하는 집의 수를 오름차순으로 정렬하여 출력하는 프로그램을 작성하시오.

### 입력

첫 번째 줄에는 지도의 크기 N(정사각형이므로 가로와 세로의 크기는 같으며 5≤N≤25)이 입력되고, 그다음 N줄에는 각각 N개의 자료(0 혹은 1)가 입력된다.

### 출력

첫 번째 줄에는 총 단지 수를 출력하시오. 그리고 각 단지 내 집의 수를 오름차순으로 정렬하여 한 줄에 하나씩 출력하시오.

![](/assets/images/dfs-apartments/0233f88b0a0c23.png)

> **풀이 방향**

(1) 이중 for문으로 값이 1이고 방문하지 않은 경우 DFS 실행
(2) DFS를 통해 찾은 값을 저장한 후 정렬해서 출력한다.

> **풀이**

**내 풀이**

```js
function dbfs1(N, strings) {
  let array = strings
    .split("\n")
    .map((item) =>
      item.split("").map((char) => ({ value: Number(char), visited: false }))
    );
  let result = [];

  let each = 0;
  let dy = [0, 1, 0, -1]; // 이것은 외워 두는 것이 좋음
  let dx = [1, 0, -1, 0]; // 이것도 외워 두는 것이 좋음

  function dfs(y, x) {
    array[y][x].visited = true;
    let count = 1;

    for (let k = 0; k < 4; k++) {
      let ny = y + dy[k];
      let nx = x + dx[k];

      // 범위 내에 있고, 집이 있으며 방문하지 않은 경우
      if (ny >= 0 && ny < N && nx >= 0 && nx < N) {
        if (array[ny][nx].value === 1 && !array[ny][nx].visited) {
          count += dfs(ny, nx); // 재귀 호출을 통해 집 수를 더함
        }
      }
    }
    return count;
  }

  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      // 1이고 아직 방문하지 않은 경우
      if (array[i][j].value === 1 && !array[i][j].visited) {
        array[i][j].visited = true;
        let each = dfs(i, j);
        result.push(each); // 각 단지의 크기를 저장
      }
    }
  }

  result.sort((a, b) => a - b);
  console.log(result.length); // 총 단지 수 출력
  result.forEach((count) => console.log(count));
}

dbfs1(
  7,
  `0110100
0110101
1110101
0000111
0100000
0111110
0111000`
);
```

**GPT 개선 코드**

* 배열 초기화 간소화: 입력 데이터를 초기화하는 부분을 간결하게 만들 수 있습니다.
* 방문 여부 관리: visited 상태를 별도의 배열로 관리하면 메모리를 더 절약할 수 있습니다.

```js
function findComplexes(N, mapData) {
  // 문자열을 2차원 배열로 변환
  const map = mapData.split("\n").map((line) => line.split("").map(Number));
  const visited = Array.from({ length: N }, () => Array(N).fill(false));
  const complexes = [];
  
  const dy = [0, 1, 0, -1];
  const dx = [1, 0, -1, 0];
  
  function dfs(y, x) {
    visited[y][x] = true;
    let count = 1;
    
    for (let k = 0; k < 4; k++) {
      const ny = y + dy[k];
      const nx = x + dx[k];
      
      if (
        ny >= 0 &&
        ny < N &&
        nx >= 0 &&
        nx < N &&
        map[ny][nx] === 1 &&
        !visited[ny][nx]
      ) {
        count += dfs(ny, nx);
      }
    }

    return count;
  }
  
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      if (map[i][j] === 1 && !visited[i][j]) {
        complexes.push(dfs(i, j));
      }
    }
  }
  
  complexes.sort((a, b) => a - b);
  console.log(complexes.length);
  complexes.forEach((count) => console.log(count));
}
```

> 정리

* DFS 알고리즘에 조금 더 익숙해질 수 있었고, dx, dy 값은 외워서 빠르게 적용해야겠다.
