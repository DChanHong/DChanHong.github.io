---
title: "프록시 패턴이란? (#Proxy Pattern  #디자인 패턴 #구조 패턴)"
description: "프록시 패턴의 개념과 장단점을 살펴보고, 접근 제어·지연 초기화·로깅·원격 통신·캐싱 등 프록시의 주요 활용 방식과 구현 예시를 정리한 글입니다."
date: "2024-09-29T02:35:02.028Z"
updated: "2026-11-24T19:19:20.206Z"
category: "백엔드·설계"
keywords: ["디자인패턴"]
originalUrl: "https://velog.io/@hongchee/%ED%94%84%EB%A1%9D%EC%8B%9C-%ED%8C%A8%ED%84%B4%EC%9D%B4%EB%9E%80-Proxy-Pattern-%EB%94%94%EC%9E%90%EC%9D%B8-%ED%8C%A8%ED%84%B4-%EA%B5%AC%EC%A1%B0-%ED%8C%A8%ED%84%B4"
originalPostId: "2ee14dd6-ac95-43f6-9558-8733b7a725f3"
thumbnail: "/assets/images/proxy-pattern/385e03fa6b62cd.png"
preview: "/assets/images/proxy-pattern/385e03fa6b62cd.preview.webp"
---

> 프록시 패턴(Proxy Pattern)이란?

: 대상 원본 객체를 대리하여 대신 처리하게 함으로써 로직의 흐름을 제어하는 구조 패턴이다.

프록시(Proxy) ⇒ ‘대리인’이라는 뜻으로, 클라이언트가 대상 객체를 직접 사용하는 것이 아니라 중간에 프록시(대리인)를 거쳐서 사용하는 코드 패턴이다.

따라서 대상 객체(Subject)의 메서드를 직접 실행하는 것이 아니라, 프록시 객체의 메서드에 접근한 후 추가적인 로직을 처리한 뒤 대상 객체에 접근하게 된다.

> 프록시 패턴의 장단점

**장점**

* 객체에 대한 접근 제어를 할 수 있다.
* 객체 초기화 및 실행 시의 성능 최적화
* 로깅, 모니터링과 같은 부가 기능 확장
* 원격 객체에 대한 추상화 제공

**단점**

* 구조의 복잡성 증가
* 성능 오버헤드 발생 가능성
* 메모리 사용량 증가
* 동기화 문제 발생 가능성
* 디버깅의 어려움

> 프록시 패턴의 효과 및 사용처

**중계자를 거치는 이유는?**

**: 원본 객체를 수정할 수 없는 상황을 극복하기 위함이다.**

효과

* **보안(Security):** 프록시는 클라이언트가 작업을 수행할 수 있는 권한이 있는지 확인하고, 검사 결과가 긍정적인 경우에만 요청을 대상으로 전달한다.
* **캐싱(Caching):** 프록시가 내부 캐시를 유지하여 데이터가 캐시에 아직 존재하지 않는 경우에만 대상에서 작업이 실행되도록 한다.
* **데이터 유효성 검사(Data Validation):** 프록시가 입력을 대상으로 전달하기 전에 유효성을 검사한다.
* **지연 초기화(Lazy Initialization):** 대상의 생성 비용이 비싸다면 프록시는 그것을 필요로 할 때까지 연기할 수 있다.
* **로깅(Logging):** 프록시는 메서드 호출과 관련 매개변수를 가로채고 이를 기록한다.

**Next.js에서 사용되는 곳**

Next.js의 `getServerSideProps`나 `getStaticProps`에서 프록시 패턴을 통해 데이터 페칭 로직을 처리할 수 있습니다. API 요청이 클라이언트로 직접 전달되지 않고, 서버에서 미리 처리되는 구조로 동작합니다.

**Spring에서 사용되는 곳**

AOP(Aspect-Oriented Programming)에서 주로 사용됩니다.

스프링은 메서드 호출 전후에 부가 작업(예: 로깅, 트랜잭션)을 추가하기 위해 프록시 객체를 사용합니다.

![](/assets/images/proxy-pattern/cbf62111f33cac.png)

> 코드 구현

**(1) 기본형 프록시**

: 기본형 프록시는 대신 요청을 받고, 이를 실제 객체에 전달하는 가장 단순한 형태입니다.

```jsx
// 실제 객체
class RealSubject {
  request() {
    return "RealSubject: Handling request.";
  }
}

// 프록시 객체
class Proxy {
  constructor(realSubject) {
    this.realSubject = realSubject;
  }

  request() {
    console.log("Proxy: Checking access before firing the request.");
    return this.realSubject.request();
  }
}

// 사용 예시
const realSubject = new RealSubject();
const proxy = new Proxy(realSubject);

console.log(proxy.request());
```

**(2) 가상 프록시**

: 가상 프록시는 실제 객체의 생성을 지연시키거나 필요할 때만 객체를 생성하는 패턴입니다.

```jsx
// 실제 객체
class RealSubject {
  request() {
    return "RealSubject: Handling request.";
  }
}

// 가상 프록시 객체
class VirtualProxy {
  constructor() {
    this.realSubject = null;
  }

  request() {
    if (!this.realSubject) {
      console.log("VirtualProxy: Creating RealSubject for the first time.");
      this.realSubject = new RealSubject();
    }

    return this.realSubject.request();
  }
}

// 사용 예시
const virtualProxy = new VirtualProxy();

console.log(virtualProxy.request()); // 처음에는 객체를 생성하고 요청
console.log(virtualProxy.request()); // 두 번째 요청부터는 기존 객체 사용
```

**(3) 보호 프록시**

: 보호 프록시는 권한을 검사하여 특정 조건을 만족하는 사용자만 실제 객체에 접근하도록 합니다.

```jsx
// 실제 객체
class RealSubject {
  request() {
    return "RealSubject: Handling sensitive data.";
  }
}

// 보호 프록시 객체
class ProtectionProxy {
  constructor(realSubject, userRole) {
    this.realSubject = realSubject;
    this.userRole = userRole;
  }

  request() {
    if (this.userRole === "admin") {
      return this.realSubject.request();
    } else {
      return "Access Denied: You do not have permission.";
    }
  }
}

// 사용 예시
const realSubject = new RealSubject();
const proxy1 = new ProtectionProxy(realSubject, "guest");
const proxy2 = new ProtectionProxy(realSubject, "admin");

console.log(proxy1.request()); // 권한 없음
console.log(proxy2.request()); // 관리자 권한
```

**(4) 로깅 프록시**

: 로깅 프록시는 요청이나 응답을 기록하는 역할을 합니다.

```jsx
// 실제 객체
class RealSubject {
  request() {
    return "RealSubject: Handling request.";
  }
}

// 로깅 프록시 객체
class LoggingProxy {
  constructor(realSubject) {
    this.realSubject = realSubject;
  }

  request() {
    console.log("LoggingProxy: Logging request...");
    const result = this.realSubject.request();
    console.log(`LoggingProxy: Response received: ${result}`);

    return result;
  }
}

// 사용 예시
const realSubject = new RealSubject();
const loggingProxy = new LoggingProxy(realSubject);

console.log(loggingProxy.request());
```

**(5) 원격 프록시**

: 원격 프록시는 실제 객체가 원격 서버에 존재할 때 그 객체에 접근하는 방식을 추상화합니다. 여기서는 네트워크 통신을 모의로 처리한 예시입니다.

```jsx
// 실제 객체(원격 서버에서 동작하는 것처럼 가정)
class RealSubject {
  request() {
    return "RealSubject: Handling request from remote server.";
  }
}

// 원격 프록시 객체
class RemoteProxy {
  constructor(realSubject) {
    this.realSubject = realSubject;
  }

  request() {
    console.log("RemoteProxy: Sending request to the remote server...");

    // 실제로는 네트워크 요청이 일어나겠지만, 여기서는 간단한 메시지로 대체
    return this.realSubject.request();
  }
}

// 사용 예시
const realSubject = new RealSubject();
const remoteProxy = new RemoteProxy(realSubject);

console.log(remoteProxy.request());
```

**(6) 캐싱 프록시**

: 캐싱 프록시는 실제 객체의 결과를 캐싱하여 반복적인 요청에 대한 성능을 최적화합니다.

```jsx
// 실제 객체
class RealSubject {
  request() {
    console.log("RealSubject: Handling a time-consuming request.");
    return "Expensive Data";
  }
}

// 캐싱 프록시 객체
class CachingProxy {
  constructor(realSubject) {
    this.realSubject = realSubject;
    this.cache = null;
  }

  request() {
    if (this.cache === null) {
      console.log("CachingProxy: No cache available, fetching data...");
      this.cache = this.realSubject.request();
    } else {
      console.log("CachingProxy: Returning cached data...");
    }

    return this.cache;
  }
}

// 사용 예시
const realSubject = new RealSubject();
const cachingProxy = new CachingProxy(realSubject);

console.log(cachingProxy.request()); // 처음에는 데이터를 가져옴
console.log(cachingProxy.request()); // 두 번째부터는 캐시된 데이터를 반환
```

참고

https://inpa.tistory.com/entry/GOF-%F0%9F%92%A0-%ED%94%84%EB%A1%9D%EC%8B%9CProxy-%ED%8C%A8%ED%84%B4-%EC%A0%9C%EB%8C%80%EB%A1%9C-%EB%B0%B0%EC%9B%8C%EB%B3%B4%EC%9E%90#%ED%94%84%EB%A1%9D%EC%8B%9C_%ED%8C%A8%ED%84%B4_%EA%B5%AC%EC%A1%B0

https://readystory.tistory.com/114
