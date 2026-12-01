---
title: "스택  자료구조 풀이#8 (feat : Array.reduce() )"
description: "백준 10773번 문제를 스택의 push와 pop으로 해결하고, 남은 값의 합을 구하기 위해 Array.reduce()의 개념과 다양한 활용 예시를 정리합니다."
date: "2024-08-09T16:22:19.384Z"
updated: "2026-11-28T09:14:41.068Z"
category: "알고리즘"
keywords: ["스택", "자료구조"]
originalUrl: "https://velog.io/@hongchee/%EC%8A%A4%ED%83%9D-%EC%9E%90%EB%A0%A4%EA%B5%AC%EC%A1%B0-%ED%92%80%EC%9D%B48-feat-Array.reduce"
originalPostId: "81f144d7-9507-48cb-b9d8-c16eb5c7a175"
thumbnail: "/assets/images/stack-reduce/9e532a3a982f5d.webp"
preview: "/assets/images/stack-reduce/9e532a3a982f5d.preview.webp"
---

> 스택 문제 풀이(백준: 10773)

### 문제 설명

문제
나코더 기장 재민이는 동아리 회식을 준비하기 위해 장부를 관리하는 중이다.

재현이는 재민이를 도와서 돈을 관리하는 중인데, 애석하게도 항상 정신없는 재현이는 돈을 실수로 잘못 부르는 사고를 치기 일쑤였다.

재현이는 잘못된 수를 부를 때마다 0을 외쳐서 가장 최근에 재민이가 쓴 수를 지우게 시킨다.

재민이는 이렇게 모든 수를 받아 적은 후 그 수의 합을 알고 싶어 한다. 재민이를 도와주자!

입력
첫 번째 줄에 정수 K가 주어진다. (1 ≤ K ≤ 100,000)

이후 K개의 줄에 정수가 1개씩 주어진다. 정수는 0에서 1,000,000 사이의 값을 가지며, 정수가 "0"일 경우에는 가장 최근에 쓴 수를 지우고, 아닐 경우 해당 수를 쓴다.

정수가 "0"일 경우 지울 수 있는 수가 있음을 보장할 수 있다.

---

### 풀이

* 0보다 큰 값일 때는 push
* 0일 때는 pop을 사용
* 마지막 배열의 총합을 reduce로 구함

```js
function solution(arr) {
  let afterArray = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) {
      afterArray.push(arr[i]);
    } else {
      afterArray.pop();
    }
  }

  return afterArray.reduce((acc, cur) => acc + cur, 0);
}
```

---

### Array.reduce()

* 배열의 각 요소에 대해 주어진 reducer 함수를 실행하고 반환한다.

> arr.reduce(callback[, initialValue])

reduce()에는 누산기가 포함되어 있어서 배열의 각 요소에 대한 함수를 실행하고, 누적된 값을 출력할 때 유용하다.

**사용 예시**

```js
// 1번
const arr = [1, 2, 3, 4, 5];
const result = arr.reduce((acc, cur, idx) => {
  return acc += cur;
}, 0);
console.log(result); // 15

// 2번
const arr2 = [1, 2, 3, 4, 5];
const result2 = arr2.reduce((acc, cur, idx) => {
  return acc += cur;
}, 10);
console.log(result2); // 25
```

**1번**

* 초기값: 0
* acc(누산기), cur(현재 값)
* 누산기에 현재 값이 누적되는 함수이므로 15가 출력

**2번**

* 10을 초기값으로 뒀기 때문에 1번 값에서 10을 더한 25가 출력

**배열 사용 예시**

```js
const numbers = [2, -5, -123, 59, -5480, 24, 0, -69, 349, 3];
const result = numbers.reduce((acc, cur, idx) => {
  if (cur < 0) {
    // 처리할 현재 요소가 음수일 경우
    acc[0]++;
  } else if (cur > 0) {
    // 처리할 현재 요소가 양수일 경우
    acc[1]++;
  }
  return acc;
}, [0, 0]);

console.log(result); // [4, 5]
```

* 0보다 작을 경우 배열의 0번째 값이 +1씩 누적
* 0보다 클 경우 배열의 1번째 값이 +1씩 누적

---

> 정리

* 오늘 문제는 크게 어렵지 않았다.
* 평소 어려워 보여서 잘 사용하지 않던 reduce 메서드에 적응해 두면 좋을 것 같다는 생각이 들어 정리해 보았고, 적용해 보았습니다.
