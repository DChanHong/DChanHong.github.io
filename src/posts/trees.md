---
title: "트리 자료구조 이론"
description: "트리 자료구조의 개념과 주요 용어, 이진 트리·이진 탐색 트리의 특징을 살펴보고, 전위·중위·후위 순회의 동작 순서와 구현 방법을 정리한 글입니다."
date: "2024-08-24T11:33:19.383Z"
updated: "2026-11-30T16:50:44.952Z"
category: "알고리즘"
keywords: ["자료구조", "트리"]
originalUrl: "https://velog.io/@hongchee/%ED%8A%B8%EB%A6%AC-%EC%9E%90%EB%A3%8C%EA%B5%AC%EC%A1%B0-%EC%9D%B4%EB%A1%A0"
originalPostId: "ea5d59b0-4dac-483f-8a6f-e37d4d2e6701"
---

> 트리란?

![](/assets/images/trees/f44c7ea823a088.png)

* 단방향 그래프의 한 구조로, 하나의 뿌리로부터 가지가 사방으로 뻗은 형태가 나무와 닮았다고 해서 트리 구조라고 부릅니다.
* 노드의 상하 관계가 1:N인 비선형 자료구조이다.
* 즉, 사이클이 없는 하나의 연결 그래프라고 할 수 있다.

⇒ 실제 사용 예시로 컴퓨터 디렉터리 구조가 있다.

> 용어 및 트리 구현

**용어**

* **노드(Node)**: 트리 구조를 이루는 모든 개별 데이터
* **루트(Root)**: 트리 구조의 시작점이 되는 노드
* **부모 노드(Parent)**: 두 노드가 상하 관계로 연결되어 있을 때 상대적으로 루트에서 가까운 노드
* **자식 노드(Child)**: 두 노드가 상하 관계로 연결되어 있을 때 상대적으로 루트에서 먼 노드
* **리프(Leaf)**: 트리의 최하단 노드
* **깊이(Depth)**: 노드에서 루트까지의 거리
* **크기(Size)**: 루트를 포함한 모든 노드의 수

![](/assets/images/trees/645e5fa6600bd4.png)

* 노란 삼각형 부분을 서브 트리(Subtree)라고도 한다.
* 따라서 하나의 트리는 다수의 서브 트리로 구성되어 있다고 할 수 있다.

![](/assets/images/trees/0f4aad98ff09ba.png)

같은 부모를 가진 노드를 형제 노드(Sibling)라고 부른다.

**& 코드 구현**

```
class TreeNode {
	constructor(data){
		this.data = data;
		this.children = [];
	}

	addChild(childNode){
		this.children.push(childNode);
	}
}

// 사용 예시
const root = new TreeNode('A');
const node2 = new TreeNode('B');
const node3 = new TreeNode('C');

root.addChild(node2);
root.addChild(node3);
```

---

> 트리의 종류

#### Binary Tree(이진 트리)

: 각 노드가 0개에서 최대 2개의 자식 노드를 갖는다.

![](/assets/images/trees/137b3b63e8a7c0.png)

#### Binary Search Tree(이진 탐색 트리)

* 왼쪽 자식 노드의 값은 부모 노드의 값보다 작아야 한다.
* 부모 노드의 값은 오른쪽 자식 노드의 값보다 작아야 한다.

![](/assets/images/trees/369758596b697e.png)

---

> 순회 종류

#### 1. In-order Traversal(중위 순회)

: left → visit → right

**이동 순서**

```jsx
d -> b -> e -> a -> f -> c -> g
```

![](/assets/images/trees/2056be08312791.png)

```
function inOrderTraversql(node){
	if(node !== null){
		inOrderTraversal(node.left);
		console.log(node.value); // 방문 처리
		inOrderTraversal(node.right);
	}
}
```

#### & DFS를 사용한 순회 O(n)

(1) 왼쪽 서브 트리 순회
(2) 노드 방문
(3) 오른쪽 서브 트리 순회

#### 2. Pre-order Traversal(전위 순회)

: visit → left → right

**이동 순서**

```jsx
a -> b -> d -> e -> c -> f -> g
```

![](/assets/images/trees/fbd3878b3ffcbe.png)

```
function preOrderTraversal(node){
	if(node !== null){
		console.log(node.value); // 방문 처리
		preOrderTraversal(node.left);
		preOrderTraversal(node.right);
	}
}
```

#### & DFS를 사용한 순회 O(n)

(1) 노드 방문
(2) 왼쪽 서브 트리 순회
(3) 오른쪽 서브 트리 순회

#### 3. Post-order Traversal(후위 순회)

: left → right → visit

**이동 순서**

```jsx
d -> e -> b -> f -> g -> c -> a
```

```
function PostOrderTraversal(node){
	if(node !== null){
		PostOrderTraversal(node.left);
		PostOrderTraversal(node.right);
		console.log(node.value); // 방문 처리
	}
}
```

#### & DFS를 사용한 순회 O(n)

(1) 왼쪽 서브 트리 순회
(2) 오른쪽 서브 트리 순회
(3) 노드 방문

> 마무리

* 트리에 대해 간단히 알아보았습니다.
* 트리의 종류가 다양하게 존재하므로 문제를 풀어 보면서 계속 알아가야 할 것 같습니다.
