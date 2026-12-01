---
title: "옵저버 패턴이란? (#Observer Pattern #디자인 패턴 #행동 패턴)"
description: "관찰 대상의 상태 변화를 여러 관찰자에게 자동으로 알리는 옵저버 패턴의 구조와 동작 흐름을 살펴보고, 활용 사례와 장단점 및 JavaScript 구현 방법을 정리합니다.\n"
date: "2024-09-29T02:29:43.403Z"
updated: "2026-11-25T04:18:44.912Z"
category: "백엔드·설계"
keywords: ["디자인패턴"]
originalUrl: "https://velog.io/@hongchee/%EC%98%B5%EC%A0%80%EB%B2%84-%ED%8C%A8%ED%84%B4%EC%9D%B4%EB%9E%80-Observer-Pattern-%EB%94%94%EC%9E%90%EC%9D%B8-%ED%8C%A8%ED%84%B4-%ED%96%89%EB%8F%99-%ED%8C%A8%ED%84%B4"
originalPostId: "95860c59-9413-429a-bd48-78ff20667d4d"
thumbnail: "/assets/images/observer-pattern/ca74bf05e868b5.png"
preview: "/assets/images/observer-pattern/ca74bf05e868b5.preview.webp"
---

> 옵저버 패턴이란?(Observer Pattern)

: 옵저버(관찰자)들이 관찰하고 있는 대상자의 상태에 변화가 있을 때마다 대상자는 직접 목록의 각 관찰자에게 통지하고, 관찰자들은 알림을 받아 조치를 취하는 행동 패턴이다.

> 옵저버 패턴의 흐름 및 사용되는 곳

(1) 옵저버 패턴에서는 한 개의 관찰 대상자(Subject)와 여러 개의 관찰자(Observer A, B, C)가 일대다 관계로 구성되어 있다.

(2) Observer 패턴에서는 관찰 대상인 Subject의 상태가 바뀌면 변경 사항을 Observer에게 알려 준다.

(3) 대상자로부터 통보를 받은 Observer는 값을 바꾸거나 삭제하는 등 적절히 대응한다.

(4) 또한 Observer들은 언제든 Subject의 그룹에서 추가·삭제될 수 있다. Subject 그룹에 추가되면 Subject로부터 정보를 전달받게 되며, 그룹에서 삭제될 경우 더 이상 Subject의 정보를 받을 수 없게 된다.

**Next에서 사용되는 곳)**

`useEffect`나 `useState` 같은 React Hook은 상태 변경을 감지하고 컴포넌트가 이에 반응하는 옵저버 패턴을 따릅니다.

**Spring에서 사용되는 곳)**

스프링의 이벤트 시스템에서 사용됩니다.

스프링은 기본적으로 빈(Bean)을 싱글톤으로 관리합니다. 스프링 컨테이너는 각 빈의 인스턴스를 하나만 생성하여 애플리케이션 전반에서 공유합니다.

ex 2) 뉴스 피드나 유튜브

* 유튜브 채널: 발행자(Subject)
* 구독자: 관찰자(Observer)

: 유튜버가 영상을 올리면 여러 명의 구독자들은 모두 영상이 올라왔다는 알림을 받게 되고, 이를 패턴 구조로 보면 구독자들은 해당 채널을 구독함으로써 채널에 어떠한 변화가 생기면 바로 탐지하게 된다.

(비구독자는 알림을 받지 않는다.)

![](/assets/images/observer-pattern/ca74bf05e868b5.png)

> 옵저버 패턴의 장단점

**장점**

* Subject의 상태 변경을 주기적으로 조회하지 않고 자동으로 감지할 수 있다.
* 런타임 시점에서 발행자와 구독 알림 관계를 맺을 수 있다.
* 상태를 변경하는 객체(Subject)와 변경을 감지하는 객체(Observer)의 관계를 느슨하게 유지할 수 있다.

**단점**

* 구독자는 알림 순서를 제어할 수 없고, 무작위 순서로 알림을 받는다.
* 옵저버 패턴을 자주 구성하면 구조와 동작을 알아보기 힘들어져 코드 복잡도가 증가한다.
* 다수의 옵저버 객체를 등록한 이후 해지하지 않는다면 메모리 누수가 발생할 수도 있다.

> 옵저버 패턴의 구현

```jsx
// 피관찰자(Subject) 클래스
class Subject {
  constructor() {
    this.observers = []; // 옵저버 목록
  }
  
  // 옵저버 등록
  addObserver(observer) {
    this.observers.push(observer);
  }
  
  // 옵저버 제거
  removeObserver(observer) {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }
  
  // 상태 변경 시 모든 옵저버에게 알림
  notifyObservers(data) {
    this.observers.forEach((observer) => observer.update(data));
  }
}

// 옵저버(Observer) 클래스
class Observer {
  constructor(name) {
    this.name = name;
  }

  // 피관찰자로부터 알림을 받으면 동작할 함수
  update(data) {
    console.log(`${this.name} received data: ${data}`);
  }
}

// 사용 예시
const subject = new Subject(); // 피관찰자 인스턴스 생성

const observer1 = new Observer("Observer 1");
const observer2 = new Observer("Observer 2");

// 옵저버를 피관찰자에 등록
subject.addObserver(observer1);
subject.addObserver(observer2);

// 피관찰자에서 상태가 변경되었을 때 옵저버들에게 알림
subject.notifyObservers("Hello, Observers!");

// 옵저버 제거 후 다시 알림
subject.removeObserver(observer1);
subject.notifyObservers("This is a second message");
```

* `Subject` 클래스는 옵저버 목록을 관리합니다. `addObserver` 메서드를 통해 옵저버를 등록하고, `removeObserver`를 통해 옵저버를 제거할 수 있습니다.
* `notifyObservers` 메서드는 상태 변화가 있을 때 등록된 모든 옵저버에게 알림을 보냅니다.
* `Observer` 클래스는 `update` 메서드를 통해 상태 변화가 있을 때 호출될 동작을 정의합니다.
* 옵저버들은 `subject.notifyObservers()`가 호출되면 알림을 받아 동작합니다.

참고

https://inpa.tistory.com/entry/GOF-%F0%9F%92%A0-%EC%98%B5%EC%A0%80%EB%B2%84Observer-%ED%8C%A8%ED%84%B4-%EC%A0%9C%EB%8C%80%EB%A1%9C-%EB%B0%B0%EC%9B%8C%EB%B3%B4%EC%9E%90

https://readystory.tistory.com/114

https://www.hanbit.co.kr/channel/category/category_view.html?cms_code=CMS8616098823
