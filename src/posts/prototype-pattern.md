---
title: "\b프로토타입 패턴이란? (#Prototype Pattern #디자인 패턴 #생성 패턴)\n"
description: "기존 객체를 복제해 새로운 객체를 생성하는 프로토타입 패턴의 개념을 살펴보고, Spring의 프로토타입 스코프와 Next.js 환경에서의 구현 방식 및 장단점을 정리합니다.\n"
date: "2024-09-29T07:08:59.252Z"
updated: "2026-12-01T05:20:12.915Z"
category: "백엔드·설계"
keywords: ["디자인패턴"]
originalUrl: "https://velog.io/@hongchee/%ED%94%84%EB%A1%9C%ED%86%A0%ED%83%80%EC%9E%85-%ED%8C%A8%ED%84%B4%EC%9D%B4%EB%9E%80-Prototype-Pattern-%EB%94%94%EC%9E%90%EC%9D%B8-%ED%8C%A8%ED%84%B4-%EC%83%9D%EC%84%B1-%ED%8C%A8%ED%84%B4"
originalPostId: "4305985b-8908-42ba-b37f-b062b7ac8e59"
thumbnail: "/assets/images/prototype-pattern/ff869eb83f384f.png"
preview: "/assets/images/prototype-pattern/ff869eb83f384f.preview.webp"
---

> 프로토타입 패턴(Prototype Pattern)이란?

![](/assets/images/prototype-pattern/ff869eb83f384f.png)

: 객체를 생성할 때 기존 객체의 복사를 통해 새로운 객체를 생성하는 디자인 패턴 중 하나이다.

프로토타입 패턴을 사용하면 객체 생성 과정에서 복잡한 로직이 필요한 경우 이미 생성된 객체를 복제하여 새로운 객체를 생성하는데, 이 복제를 통해 생성된 객체를 **프로토타입 객체(Prototype)**라고 한다.

> 스프링(Spring)에서의 프로토타입 패턴 및 구현

: 스프링에서는 `scope`를 통해 프로토타입 스코프(Prototype Scope)를 설정할 수 있습니다. 이 방식은 매번 새로운 인스턴스를 생성하는 형태로 구현됩니다.

* **장점**

  * 객체가 필요한 만큼 새로 생성되어 각기 다른 상태를 유지할 수 있습니다.
  * 빈 인스턴스 재사용이 불가능한 상황에서 유용합니다.
* **단점**

  * 관리할 객체가 많아질수록 메모리와 성능에 영향을 미칠 수 있습니다.
  * 생성 주기를 관리하기 어려운 경우가 발생할 수 있습니다.

```jsx
@Component
@Scope("prototype") // 매번 새로운 객체 생성
public class PrototypeBean {
    public PrototypeBean() {
        System.out.println("PrototypeBean created");
    }
}
```

> Next.js에서의 프로토타입 패턴

: Next.js는 JavaScript/TypeScript로 작성된 풀스택 프레임워크이므로, 프로토타입 패턴은 주로 객체 지향 프로그래밍(클래스 기반 설계)에서 사용됩니다. JavaScript의 **프로토타입 기반 상속** 구조를 활용해 객체를 복제하여 사용합니다.

* **장점**

  * 복잡한 객체를 빠르게 복제하여 성능을 개선할 수 있습니다.
  * 초기화 비용이 큰 객체를 복제하여 객체 생성 비용을 줄일 수 있습니다.
* **단점**

  * 원본 객체가 너무 크거나 복잡하면 복제 비용이 오히려 더 커질 수 있습니다.
  * 깊은 복사와 얕은 복사 문제로 인해 예상치 못한 부작용이 발생할 수 있습니다.

```jsx
// 프로토타입 패턴 예시
function CloneableObject(name, value) {
    this.name = name;
    this.value = value;
}

CloneableObject.prototype.clone = function() {
    return new CloneableObject(this.name, this.value);
};

// 객체 생성 및 복제
const original = new CloneableObject("original", 42);
const cloned = original.clone();

console.log(cloned.name); // "original"
console.log(cloned.value); // 42
```

https://shan0325.tistory.com/26#google_vignette
