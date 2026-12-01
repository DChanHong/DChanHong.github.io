---
title: "싱글톤 패턴이란? (#Singleton #디자인 패턴 #생성 패턴) "
description: "싱글톤 패턴의 개념과 장단점을 살펴보고, 전역 상태·캐시·데이터베이스 연결 및 Spring Bean 관리에서의 활용과 JavaScript 구현 예시를 정리한 글입니다."
date: "2024-09-29T02:25:48.846Z"
updated: "2026-11-09T21:46:37.644Z"
category: "백엔드·설계"
keywords: ["디자인패턴"]
originalUrl: "https://velog.io/@hongchee/%EC%8B%B1%EA%B8%80%ED%86%A4-%ED%8C%A8%ED%84%B4-Singleton-Pattern-feat-%EB%94%94%EC%9E%90%EC%9D%B8-%ED%8C%A8%ED%84%B4"
originalPostId: "a5d88f59-7be9-42e9-8a5a-be3ea1b360cd"
thumbnail: "/assets/images/singleton-pattern/e01618202553d3.png"
preview: "/assets/images/singleton-pattern/e01618202553d3.preview.webp"
---

> 싱글톤 패턴(Singleton Pattern)이란?

: 특정 클래스에 **객체 인스턴스가 하나만 만들어지도록 해 주는 패턴**이다.
싱글톤 패턴을 사용하면 전역 변수를 사용할 때와 마찬가지로 객체 인스턴스에 어디서든 접근할 수 있습니다.
클래스 인스턴스를 하나만 만들고, 그 인스턴스에 대한 전역 접근을 제공합니다.

![](/assets/images/singleton-pattern/e01618202553d3.png)

**장점**

* **유일한 인스턴스**
  : 싱글톤 패턴이 적용된 클래스의 인스턴스는 애플리케이션 전역에서 단 하나만 존재하도록 보장한다.
  이는 객체의 일관된 상태를 유지하고 전역에서 접근 가능하도록 합니다.

* **메모리 절약**
  : 인스턴스가 단 하나뿐이므로 메모리를 절약할 수 있습니다.
  생성자를 여러 번 호출하더라도 새로운 인스턴스를 생성하지 않아 메모리 점유 및 해제에 대한 오버헤드를 줄입니다.

* **지연 초기화**
  : 인스턴스가 실제로 사용되는 시점에 생성하여 초기 비용을 줄일 수 있다.

**단점**

* **결합도 증가**
  : 싱글톤 패턴은 전역에서 접근을 허용하기 때문에 해당 인스턴스에 의존하는 경우 결합도가 증가할 수 있다.

* **테스트 복잡성**
  : 싱글톤 패턴은 단 하나의 인스턴스만을 생성하고 자원을 공유하기 때문에 싱글톤 클래스에 의존하는 클래스는 결합도 증가로 테스트가 어려울 수 있다.

* **상태 관리의 어려움**
  : 만약 싱글톤 클래스가 상태를 가지고 있는 경우 전역에서 사용되어 변경될 수 있다.
  이로 인해 예상치 못한 동작이 발생할 수 있다.

* **전역에서 접근 가능**
  : 애플리케이션 내 어디서든 접근이 가능한 경우 무분별한 사용을 막기 힘들다.

> 싱글톤 패턴이 주로 사용되는 곳

**전역 상태 관리**

애플리케이션 전체에서 하나의 상태나 설정을 공유해야 할 때 사용됩니다. 예를 들어 사용자 세션, 설정 파일, 구성 정보 등을 전역으로 관리할 수 있습니다.

**사용 예시**

* **사용자 인증 세션 관리**: 로그인한 사용자 정보나 인증 상태는 애플리케이션 전반에서 필요하며, 이를 싱글톤으로 관리하면 한 번의 로그인으로 상태를 공유할 수 있습니다.
* **애플리케이션 설정**: 애플리케이션이 실행되면서 환경 설정 값을 전역적으로 관리하고, 여러 모듈에서 참조할 수 있게 할 때

**캐싱(Caching)**

캐시 객체는 애플리케이션 전반에서 동일한 데이터를 재사용하기 위한 목적으로 사용됩니다.

**Next.js에서 사용되는 곳**

서버 측에서 전역적으로 사용되는 객체(예: 데이터베이스 연결 객체)는 싱글톤 패턴으로 관리할 수 있습니다. 특히 API 라우팅이나 미들웨어에서 이러한 패턴이 사용될 수 있습니다.

**Spring에서 사용되는 곳**

스프링은 기본적으로 빈(Bean)을 싱글톤으로 관리합니다. 스프링 컨테이너는 각 빈의 인스턴스를 하나만 생성하여 애플리케이션 전반에서 공유합니다.

> 싱글톤 패턴 기본 구현

```jsx
class Singleton {
  constructor() {
    // 인스턴스가 존재하는지 확인
    if (Singleton.instance) {
      return Singleton.instance;
    }
    
    // 새로운 인스턴스를 생성
    this.value = Math.random(); // 예시로 랜덤값을 사용
    Singleton.instance = this; // 생성된 인스턴스를 저장
  }
  
  // 클래스 메서드로 현재 인스턴스를 반환
  static getInstance() {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }

    return Singleton.instance;
  }
}

// 싱글톤 인스턴스 사용 예시
const singleton1 = Singleton.getInstance();
const singleton2 = Singleton.getInstance();

console.log(singleton1 === singleton2); // true
console.log(singleton1.value); // 둘 다 같은 인스턴스의 값을 가짐
console.log(singleton2.value);
```

(1) `Singleton` 클래스는 인스턴스를 생성할 때 기존에 인스턴스가 있는지 확인

(2) 이미 인스턴스가 있다면 그 인스턴스를 반환하고, 없으면 새로운 인스턴스를 생성하여 반환

(3) `Singleton.getInstance()` 메서드를 통해 항상 같은 인스턴스를 반환한다.
