---
title: "스택 자료구조 풀이#4 "
description: "프로그래머스 ‘올바른 괄호’ 문제를 스택의 push와 pop으로 해결하며, 열린 괄호와 닫힌 괄호의 짝을 확인하고 예외 케이스를 점검한 과정을 정리합니다."
date: "2024-07-30T15:20:55.589Z"
updated: "2026-11-28T15:49:12.838Z"
category: "알고리즘"
keywords: ["스택", "자료구조"]
originalUrl: "https://velog.io/@hongchee/%EC%8A%A4%ED%83%9D-%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0-%ED%92%80%EC%9D%B4-feat%EC%9D%B4%EB%A1%A0-%EC%A0%95%EB%A6%AC"
originalPostId: "5b1ec366-afd3-4272-b42a-abe21f40072b"
thumbnail: "/assets/images/stack-exercise-four/d619278188b03e.webp"
preview: "/assets/images/stack-exercise-four/d619278188b03e.preview.webp"
---

### 스택

: 오늘은 스택에 대한 이론을 공부하고 문제를 풀어 보았습니다.

> 스택 문제(프로그래머스: 올바른 괄호 문제)

### 문제

괄호가 바르게 짝지어졌다는 것은 '(' 문자로 열렸으면 반드시 짝지어서 ')' 문자로 닫혀야 한다는 뜻입니다. 예를 들어

"()()" 또는 "(())()"는 올바른 괄호입니다.
")()(" 또는 "(()("는 올바르지 않은 괄호입니다.

'(' 또는 ')'로만 이루어진 문자열 s가 주어졌을 때, 문자열 s가 올바른 괄호이면 true를 return 하고, 올바르지 않은 괄호이면 false를 return 하는 solution 함수를 완성해 주세요.

### 제한 사항

문자열 s의 길이: 100,000 이하의 자연수
문자열 s는 '(' 또는 ')'로만 이루어져 있습니다.

### 풀이 방향

* 열린 괄호가 나올 시 빈 배열에 push를 해 준다.
* 닫힌 괄호가 나올 시 push해 준 배열에 pop을 해 준다.
* 이 동작을 반복문으로 돌리면 올바른 구조일 경우 빈 배열이 나올 것이고, 올바르지 않을 경우에는 길이가 1 이상인 배열이 나오게 됩니다.
* 그래서 아래와 같이 구현해 보았습니다.

```js
function solution(s) {
  let answer = true;

  let checkArr = [];
  const arr = [...s];

  if (arr[0] === ")") {
    answer = false;
  } else {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === "(") {
        checkArr.push(arr[i]);
      } else if (arr[i] === ")") {
        checkArr.pop(arr[i]);
      }
    }
    checkArr.length > 0 ? (answer = false) : (answer = true);
  }

  return answer;
}
```

---

> 개선해야 할 점

* 이번 풀이에서는 스택에 대한 개념을 공부하고 난 뒤라면 쉽게 다가갈 수 있는 문제였습니다. 그러나 이번에도 한 번에 모든 테스트 케이스를 통과할 수는 없었습니다.
* 2가지가 걸렸었는데, 최초 요소가 닫힌 괄호일 경우에는 무조건 false인 경우가 있었기 때문입니다.
* 이 2가지를 해결하기 위해 if문을 추가하니 해결되었습니다.

완벽하다고 생각한 풀이에도 예외 케이스는 항상 존재할 수 있으니, 이것까지도 잘 생각해 보고 채점을 돌려 보는 것이 좋은 것 같습니다.
