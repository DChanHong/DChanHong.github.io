---
title: "스택 자료구조 이론"
description: "스택의 후입선출 구조와 데이터 삽입·삭제 방식을 알아보고, JavaScript 배열로 스택을 구현할 때 사용하는 주요 메서드를 정리한 글입니다."
date: "2024-08-10T04:15:26.924Z"
updated: "2026-11-09T21:46:26.011Z"
category: "알고리즘"
keywords: ["스택", "이론", "자료구조"]
originalUrl: "https://velog.io/@hongchee/%EC%8A%A4%ED%83%9D-%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0-%EC%9D%B4%EB%A1%A0"
originalPostId: "ea4a4100-9db7-4f7f-b213-5edc0ee294a5"
---

> 스택이란?

: 한쪽으로만 자료를 넣고 뺄 수 있는 후입선출(LIFO: Last In, First Out) 구조를 가진 자료구조입니다.

⇒ 데이터를 쌓아 올린 형태이며, 가장 마지막에 삽입된 자료가 가장 먼저 삭제된다.
⇒ 책상에 책을 쌓아 놓거나 접시를 쌓아 놓은 상태에서 가장 위의 책이나 접시를 사용하는 것과 같은 구조

![](/assets/images/stacks/7fc2bfdb04a063.png)

> JS 메서드

**JS Array에서 스택에 주로 사용되는 메서드**

```javascript
// 배열에 원소를 추가
push();

// 스택의 가장 위에 있는 원소를 삭제하고 그 원소를 반환
pop();

// 스택의 가장 위에 있는 원소를 반환(삭제 X)
peek();

// 스택이 비어 있으면 true, 비어 있지 않으면 false를 반환
isEmpty();
```
