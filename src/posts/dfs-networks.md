---
title: "DFS 문제 풀이 ( feat: 네트워크  프로그래머스 )"
description: "방문 여부 배열과 DFS를 활용해 서로 연결된 컴퓨터를 하나의 네트워크로 탐색하고, 재귀 방식과 스택 기반 반복 방식으로 네트워크 개수를 구한 글입니다."
date: "2024-11-02T23:43:38.536Z"
updated: "2026-11-26T14:54:59.298Z"
category: "알고리즘"
keywords: ["DFS"]
originalUrl: "https://velog.io/@hongchee/DFS-%EB%AC%B8%EC%A0%9C-%ED%92%80%EC%9D%B4-feat-%EB%84%A4%ED%8A%B8%EC%9B%8C%ED%81%AC-%ED%94%84%EB%A1%9C%EA%B7%B8%EB%9E%98%EB%A8%B8%EC%8A%A4"
originalPostId: "9c263d4e-47ba-46f8-b2cb-da3d97741f9a"
thumbnail: "/assets/images/dfs-networks/7412368cd711b3.jpeg"
preview: "/assets/images/dfs-networks/7412368cd711b3.preview.webp"
---

> **네트워크**

https://school.programmers.co.kr/learn/courses/30/lessons/43162

문제
네트워크란 컴퓨터 상호 간에 정보를 교환할 수 있도록 연결된 형태를 의미합니다. 예를 들어 컴퓨터 A와 컴퓨터 B가 직접적으로 연결되어 있고, 컴퓨터 B와 컴퓨터 C가 직접적으로 연결되어 있을 때 컴퓨터 A와 컴퓨터 C도 간접적으로 연결되어 정보를 교환할 수 있습니다. 따라서 컴퓨터 A, B, C는 모두 같은 네트워크상에 있다고 할 수 있습니다.

컴퓨터의 개수 n, 연결에 대한 정보가 담긴 2차원 배열 computers가 매개변수로 주어질 때, 네트워크의 개수를 return 하도록 solution 함수를 작성하시오.

제한 사항
컴퓨터의 개수 n은 1 이상 200 이하인 자연수입니다.
각 컴퓨터는 0부터 n-1인 정수로 표현합니다.
i번 컴퓨터와 j번 컴퓨터가 연결되어 있으면 computers[i][j]를 1로 표현합니다.
computers[i][i]는 항상 1입니다.

입출력 예

| n | computers                         | return |
| - | --------------------------------- | ------ |
| 3 | [[1, 1, 0], [1, 1, 0], [0, 0, 1]] | 2      |
| 3 | [[1, 1, 0], [1, 1, 1], [0, 1, 1]] | 1      |

> **풀이 방향**

(1) 방문 체크할 배열을 생성
(2) DFS 함수 정의
(3) 반복문을 돌며 DFS 함수를 실행해 방문 체크

> **풀이**

**내 풀이**

```javascript
function solution(n, computers) {
  var answer = 0;
  const visited = Array(n).fill(false);
  let netCount = 0;

  function dfs(com) {
    visited[com] = true;

    for (let i = 0; i < n; i++) {
      if (computers[com][i] === 1 && !visited[i]) {
        dfs(i);
      }
    }
  }

  //
  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      netCount++;
      dfs(i);
    }
  }

  return netCount;
}
```

**while문으로 해 본 풀이**

* while문과 Stack 구조로 풀어 본 풀이

```javascript
function solution(n, computers) {
    const visited = Array(n).fill(false);
    let networkCount = 0;

    // 각 컴퓨터에 대해 네트워크 탐색 시작
    for (let i = 0; i < n; i++) {
        // 아직 방문하지 않은 컴퓨터라면 새로운 네트워크로 간주
        if (!visited[i]) {
            networkCount++;
            const stack = [i]; // 스택을 사용하여 DFS 수행

            while (stack.length > 0) {
                const computer = stack.pop();
                
                if (!visited[computer]) {
                    visited[computer] = true;

                    // 연결된 컴퓨터를 스택에 추가
                    for (let j = 0; j < n; j++) {
                        if (computers[computer][j] === 1 && !visited[j]) {
                            stack.push(j);
                        }
                    }
                }
            }
        }
    }

    return networkCount;
}
```

> 정리

* 레벨 3 문제라 쉽지 않을 것이라 생각했는데, 기본에 충실한 문제여서 원활하게 접근할 수 있는 문제였습니다.
