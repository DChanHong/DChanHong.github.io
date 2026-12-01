---
title: "정렬 알고리즘 이론"
description: "선택·삽입·퀵·계수·버블 정렬의 동작 원리와 시간 복잡도를 살펴보고, JavaScript 구현 예시를 통해 각 알고리즘의 특징을 정리한 글입니다."
date: "2024-09-29T08:07:55.731Z"
updated: "2026-11-28T11:47:12.935Z"
category: "알고리즘"
keywords: ["정렬"]
originalUrl: "https://velog.io/@hongchee/%EC%A0%95%EB%A0%AC-%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98-%EC%9D%B4%EB%A1%A0"
originalPostId: "7313f8f4-8cb4-4cbf-ba82-60599d51a546"
thumbnail: "/assets/images/sorting-algorithms/7c9ec17b0c5be9.png"
preview: "/assets/images/sorting-algorithms/7c9ec17b0c5be9.preview.webp"
---

> 정렬 알고리즘이란?

: 특정 원소들을 번호순이나 사전 순서와 같이 일정한 순서대로 열거하는 알고리즘

> 정렬 알고리즘이 중요한 이유?

* 속도 측면에서 중요하다.
* 탐색에 용이하다.
* 프로그래밍과 알고리즘 이해에 많은 도움이 된다.
  (feat: 프로그래밍 기초 문법, 분할 정복 알고리즘, 자료구조, 시간 복잡도)

> 정렬 알고리즘의 종류

### 1. 선택 정렬

* 처리되지 않은 데이터 중에서 가장 작은 데이터를 선택해 맨 앞에 있는 데이터와 바꾸는 것을 반복한다.

시간 복잡도: O(n²)

`JS 구현 예시`

```jsx
function selectionSort(arr) {
    let n = arr.length;

    // 배열의 각 요소를 순회
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;  // 현재 위치를 최솟값 인덱스로 설정

        // 나머지 배열에서 가장 작은 값을 찾음
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        // 현재 위치와 최솟값을 교환
        if (minIndex !== i) {
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        }
    }

    return arr;
}

// 사용 예시
let array = [29, 10, 14, 37, 14];
console.log("정렬 전 배열:", array);
let sortedArray = selectionSort(array);
console.log("정렬 후 배열:", sortedArray);
```

### 2. 삽입 정렬

* 처리되지 않은 데이터를 하나씩 골라 적절한 위치에 삽입한다.
* 선택 정렬에 비해 구현 난이도가 높은 편이지만, 일반적으로 더 효율적으로 동작한다.
* 시간 복잡도는 O(N²)

  * 현재 리스트의 데이터가 거의 정렬되어 있는 상태라면 매우 빠르게 동작한다.
  * 최선의 경우 O(N)의 시간 복잡도를 가진다.

`JS 구현 예시`

```jsx
function insertionSort(arr) {
    let n = arr.length;

    // 두 번째 요소부터 순차적으로 탐색
    for (let i = 1; i < n; i++) {
        let current = arr[i];  // 현재 값을 저장
        let j = i - 1;

        // 현재 값을 정렬된 부분에 적절한 위치로 삽입
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j];  // 값을 오른쪽으로 이동
            j--;
        }
        arr[j + 1] = current;
    }

    return arr;
}

// 사용 예시
let array = [12, 11, 13, 5, 6];
console.log("정렬 전 배열:", array);
let sortedArray = insertionSort(array);
console.log("정렬 후 배열:", sortedArray);
```

### 3. 퀵 정렬

* 기준 데이터를 설정하고 그 기준보다 큰 데이터와 작은 데이터의 위치를 바꾸는 방법

* 일반적인 상황에서 가장 많이 사용되는 정렬 알고리즘 중 하나이다.

* 가장 기본적인 퀵 정렬은 첫 번째 데이터를 기준 데이터(Pivot)로 설정한다.

* 이상적인 경우 분할이 절반씩 일어난다면 전체 연산 횟수로 O(NlogN)을 기대할 수 있다.

  * 평균의 경우 O(NlogN)의 시간 복잡도를 가진다.
  * 최악의 경우 O(N²)의 시간 복잡도를 가진다.

`JS 구현 예시`

```jsx
function quickSort(arr) {
    if (arr.length <= 1) {
        return arr;  // 배열의 길이가 1 이하일 경우 바로 반환
    }

    const pivot = arr[arr.length - 1];  // 피벗을 마지막 요소로 설정
    const left = [];  // 피벗보다 작은 요소들
    const right = []; // 피벗보다 큰 요소들

    // 피벗을 제외한 나머지 요소들을 분류
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    // 재귀적으로 정렬된 배열을 반환
    return [...quickSort(left), pivot, ...quickSort(right)];
}

// 사용 예시
let array = [10, 80, 30, 90, 40, 50, 70];
console.log("정렬 전 배열:", array);
let sortedArray = quickSort(array);
console.log("정렬 후 배열:", sortedArray);
```

### 4. 계수 정렬

* 특정한 조건이 부합할 때만 사용할 수 있지만 매우 빠르게 동작하는 정렬 알고리즘이다.

  * 계수 정렬은 데이터의 크기 범위가 제한되어 정수 형태로 표현할 수 있을 때 사용 가능하다.
* 데이터의 개수 N, 데이터의 양수 중 최댓값이 K일 때 최악의 경우에도 수행 시간 O(N+K)를 보장한다.
* 계수 정렬은 때에 따라서 심각한 비효율성을 초래할 수 있다.

  * 데이터가 0과 999999로 단 2개만 존재하는 경우
* 계수 정렬은 동일한 값을 가지는 데이터가 여러 개 등장할 때 효과적이다.

  * 성적의 경우 100점을 맞은 학생이 여러 명일 수 있기 때문에 이런 경우 효과적이다.

`JS 구현 예시`

```jsx
function countingSort(arr) {
    // 배열에서 최댓값을 구함
    const max = Math.max(...arr);
    const min = Math.min(...arr);
    
    // 카운팅 배열을 만듦 (min이 0이 아닐 경우를 고려하여 크기를 조정)
    const range = max - min + 1;
    const count = new Array(range).fill(0);
    const output = new Array(arr.length);

    // 각 요소의 등장 횟수를 카운트 배열에 기록
    for (let i = 0; i < arr.length; i++) {
        count[arr[i] - min]++;
    }

    // 카운팅 배열을 수정하여 각 요소의 누적 합을 저장
    for (let i = 1; i < count.length; i++) {
        count[i] += count[i - 1];
    }

    // 입력 배열을 순회하며 정렬된 결과를 출력 배열에 저장
    for (let i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }

    // 출력 배열을 원본 배열에 복사
    for (let i = 0; i < arr.length; i++) {
        arr[i] = output[i];
    }

    return arr;
}
```

### 5. 버블 정렬

: 간단한 정렬 알고리즘 중 하나로, 인접한 두 원소를 비교하여 정렬되지 않은 부분을 교환해 나가는 방식으로 동작합니다. 큰 값이 거품처럼 배열의 끝으로 이동하는 모습을 본떠 "버블 정렬"이라고 불립니다.

### 시간 복잡도:

* **최악의 경우**: O(n²) (정렬되지 않은 배열에서)
* **최선의 경우**: O(n) (이미 정렬된 배열에서)

`JS 구현`

```jsx
function bubbleSort(arr) {
    let len = arr.length;
    let swapped;
    // 배열의 길이만큼 반복
    for (let i = 0; i < len; i++) {
        swapped = false;
        // 배열의 끝에서 i번째 요소까지 비교 (이미 정렬된 부분은 제외)
        for (let j = 0; j < len - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                // 두 요소를 교환
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;  // 교환이 발생했음을 표시
            }
        }
        // 교환이 한 번도 발생하지 않으면 이미 정렬된 것이므로 종료
        if (!swapped) break;
    }
    return arr;
}
```

![](/assets/images/sorting-algorithms/7c9ec17b0c5be9.png)
