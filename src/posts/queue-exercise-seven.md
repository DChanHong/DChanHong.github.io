---
title: "큐 자료구조 풀이#7"
description: "프로그래머스 ‘프로세스’ 문제를 큐로 해결하며, 우선순위가 높은 프로세스를 먼저 실행하고 특정 프로세스의 실행 순서를 구하는 과정을 정리합니다.\n"
date: "2024-08-06T14:25:25.054Z"
updated: "2026-11-27T06:07:23.491Z"
category: "알고리즘"
keywords: ["자료구조", "큐"]
originalUrl: "https://velog.io/@hongchee/%ED%81%90-%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0-%ED%92%80%EC%9D%B47"
originalPostId: "da3481cf-928e-4fdc-8d27-3fe3e41ff13c"
thumbnail: "/assets/images/queue-exercise-seven/c102a015eb76c1.webp"
preview: "/assets/images/queue-exercise-seven/c102a015eb76c1.preview.webp"
---

> 큐 문제 풀이(프로그래머스: 프로세스 문제)

### 문제 설명

운영체제의 역할 중 하나는 컴퓨터 시스템의 자원을 효율적으로 관리하는 것입니다. 이 문제에서는 운영체제가 다음 규칙에 따라 프로세스를 관리할 경우 특정 프로세스가 몇 번째로 실행되는지 알아내면 됩니다.

1. 실행 대기 큐(Queue)에서 대기 중인 프로세스 하나를 꺼냅니다.
2. 큐에 대기 중인 프로세스 중 우선순위가 더 높은 프로세스가 있다면 방금 꺼낸 프로세스를 다시 큐에 넣습니다.
3. 만약 그런 프로세스가 없다면 방금 꺼낸 프로세스를 실행합니다.
   3.1 한 번 실행한 프로세스는 다시 큐에 넣지 않고 그대로 종료됩니다.

예를 들어 프로세스 4개 `[A, B, C, D]`가 순서대로 실행 대기 큐에 들어 있고, 우선순위가 `[2, 1, 3, 2]`라면 `[C, D, A, B]` 순으로 실행하게 됩니다.

현재 실행 대기 큐(Queue)에 있는 프로세스의 중요도가 순서대로 담긴 배열 priorities와 몇 번째로 실행되는지 알고 싶은 프로세스의 위치를 알려 주는 location이 매개변수로 주어질 때, 해당 프로세스가 몇 번째로 실행되는지 return 하도록 solution 함수를 작성해 주세요.

---

### 풀이

* 큐를 이용하니 배열의 제일 앞 요소부터 우선순위를 하나씩 비교하며 탐색한다.
* 우선순위가 나머지보다 높으면 그대로 진행하고, 그렇지 않으면 뒤로 보내는 형태로 구상하자.

아래 주석의 흐름대로 따라갔습니다.

```js
function solution(priorities, location) {
  // 큐로 만들기
  const queue = priorities.map((priority, index) => ({ priority, index }));
  // index
  const arrIndex = 0;

  while (queue.length > 0) {
    // 첫 번째 요소 빼내기
    let current = queue.shift();

    // 현재 요소와 다음 요소들을 찾아서 우선순위가 자신보다 높은 것이 있는지 찾고, 있다면
    if (queue.some((process) => process.priority > current.priority)) {
      // 있다면 큐의 끝에 현재 요소를 push
      queue.push(current);
    }
    // 없다면
    else {
      // +1 해 줘서 다음 요소로 넘어가기
      arrIndex++;
      // 현재 index와 location이 같으면 원하는 위치이므로 return
      if (current.index === location) {
        return arrIndex;
      }
    }
  }
}
```

---

> 느낀 점

* 큐로 푸는 문제라는 것을 알고 시작해서 큐로 접근하는 데는 수월했습니다.
* 하지만 주제 없이 그냥 주어진다면 이 문제는 큐로 접근해야 한다는 생각을 할 수 있을지는 아직 잘 모르겠다.
