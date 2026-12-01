---
title: "링크드 리스트(Linked_List) 자료구조 이론"
description: "링크드 리스트의 기본 구조와 노드·포인터의 역할을 살펴보고, 배열과 비교한 장단점 및 단순 연결 리스트와 이중 연결 리스트의 차이를 정리합니다."
date: "2024-08-10T04:44:16.277Z"
updated: "2026-11-28T15:16:28.039Z"
category: "알고리즘"
keywords: ["링크드리스트", "이론", "자료구조"]
originalUrl: "https://velog.io/@hongchee/%EB%A7%81%ED%81%AC%EB%93%9C-%EB%A6%AC%EC%8A%A4%ED%8A%B8LinkedList-%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0-%EC%9D%B4%EB%A1%A0"
originalPostId: "051697bc-c2aa-4221-943b-4a3916f415af"
thumbnail: "/assets/images/linked-lists/77dce11f571d05.png"
preview: "/assets/images/linked-lists/77dce11f571d05.preview.webp"
---

> 링크드 리스트(Linked List)란?

: node를 생성한 후 해당 node의 pointer를 통해 다른 노드를 연결하는 형태로, Linked List는 데이터 삽입·삭제 시 데이터의 구조를 재정렬하지 않아도 된다.

* 장점

  * 새로운 elements를 삽입·삭제할 때 용이하다.
  * restructuring(구조 조정)이 덜 복잡하다.
* 단점

  * array보다 많은 메모리를 사용한다.
  * element 검색 시 비효율적이다.

![](/assets/images/linked-lists/77dce11f571d05.png)

* 단순 연결 리스트

  * 다음 노드의 위치 정보를 가지고 있다.
* 이중 연결 리스트

  * 이전 노드와 다음 노드의 위치 정보를 가지고 있다.
