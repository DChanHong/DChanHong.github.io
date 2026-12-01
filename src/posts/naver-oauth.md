---
title: "네이버api를 이용한 Oauth2.0 로그인 구현(NextJs + NodeJs)"
description: "OAuth 2.0의 개념과 인증 흐름을 정리하고, Next.js·Node.js·MySQL 환경에서 네이버 로그인과 회원 저장, JWT 발급 과정을 구현한 글입니다."
date: "2023-07-21T14:00:03.831Z"
updated: "2026-11-21T09:10:47.229Z"
category: "백엔드·설계"
keywords: ["Node", "React", "mysql", "next.js"]
originalUrl: "https://velog.io/@hongchee/%EB%84%A4%EC%9D%B4%EB%B2%84api%EB%A5%BC-%EC%9D%B4%EC%9A%A9%ED%95%9C-Oauth2.0-%EB%A1%9C%EA%B7%B8%EC%9D%B8-%EA%B5%AC%ED%98%84NextJs-NodeJs"
originalPostId: "ba96ca71-12d7-44f9-b061-baf8207e77cd"
thumbnail: "/assets/images/naver-oauth/775c2c182f9bee.png"
preview: "/assets/images/naver-oauth/775c2c182f9bee.preview.webp"
---

> #### 1. OAuth 2.0이란?

* OAuth(Open Authorization)는 인터넷 사용자들이 비밀번호를 제공하지 않고, 다른 웹사이트상의 자신들의 정보에 대해 웹사이트나 애플리케이션의 접근 권한을 부여할 수 있는 공통적인 수단으로서 사용되는 접근 위임을 위한 개방형 표준이다.
* 이러한 방식은 로그인 관리 책임을 'Third-Party Application(Google, Kakao, Naver, Twitter 등)'에 위임할 수 있다.
* OAuth 2.0은 다양한 클라이언트 환경에 적합한 인증 및 인가 부여 방법을 제공하고, 그 결과로 클라이언트에 접근 토큰(Access Token)을 발급하는 구조로 볼 수 있다.

> #### 2. OAuth 2.0의 플로우

* Google, Kakao, Naver 등에서 OAuth를 제공하며 비슷한 플로우를 가지고 있다. 그리고 아래는 잘 정리된 플로우 그림이다.

![](/assets/images/naver-oauth/775c2c182f9bee.png)

#### 1. 용어 설명

**(1) Client**
: 운영되는 사이트

**(2) Authorization Server**
: Google, Naver 등 인증에 필요한 데이터를 제공해 주는 서버

**(3) Resource Server**
: Google, Naver 등 사용자의 개인정보를 가지고 있는 서버

**(4) Server**
: 자신이 운영하는 사이트의 서버

**(5) DB Server**
: 자신의 사이트의 DB 서버

#### 2. 플로우 상세(Next.js, Node.js, MySQL, Naver로 설명)

1. 클라이언트에서 로그인 요청(Naver 로그인 페이지로 이동)
2. 로그인 후 authorization code 응답
3. Node 서버에 authorization code를 보내 Node 서버로 로그인 요청
4. authorization code를 Naver Resource Server로 보내 access token 및 회원 정보 요청
5. 올바른 code를 받았으면, Naver에서 Node 서버로 access token과 요청한 회원 정보를 응답
6. 정보를 받은 Node.js 서버는 회원 정보를 가지고 MySQL에서 회원 중복 여부(or 가입 여부 확인)를 확인한 후 클라이언트로 리다이렉트

> #### 3. 구현 시작

단계별로 구현해 보겠습니다.
제 프로젝트 환경은 **(클라이언트: Next.js / 백엔드: Node.js / DB: MySQL)**입니다.

**Step 1: Naver Developers에서 Naver API 요청 등록하기**

* 등록 과정은 아래 링크로 대체하겠습니다.
  [Naver OAuth 사용 요청](https://kimmjieun.tistory.com/63)
* 해당 과정에서 **CLIENT_ID, CLIENT_SECRET, CALLBACK_URL**을 저장해 두어야 합니다.
* CALLBACK_URL은 네이버 로그인 이후 Node.js 서버로 요청하기 위한 URL입니다.

---

**Step 2: 클라이언트에서 Naver 로그인 창 요청하기**

* 페이지 요청 시에는 **Step 1에서 발급받은 CLIENT_ID, Redirect_URL, state 정보**가 필요합니다.

* `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=` 뒤에 **client_ID**를 넣어 주고,
  `"&redirect_uri="` 뒤에 **CALLBACK_URL**을 넣어 주고, `"&state="` 뒤에
  임의의 문자들을 넣어 주면 됩니다.

```tsx

// Next.js 클라이언트
const goNaverLogin = () => {
    window.location.href =
      "https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=" +
      CLIENT_ID +
      "&redirect_uri=" +
      CALLBACK_URL +
      "&state=" +
      "asd2222222";
  };

// 밑에 버튼 코드 JSX 코드 생략
```

* 위 URL로 이동 시 아래 네이버 화면을 만날 수 있습니다.
* 에러가 날 시 Naver Developers에서 URL을 제대로 작성했는지 확인해 봐야 합니다.

![](/assets/images/naver-oauth/679bbaa57355cb.png)

---

**Step 3: Node에 전달된 코드로 Naver 서버에 access token 및 회원 정보 요청**

* `/naver/callback/oauth`를 callback 주소로 설정해 두었기에, 로그인 이후 아래 API가 실행된다.
* 2단계에서 로그인을 완료하면 **callback 주소로 요청되어 code**가 전달됩니다.
* 그리고 **CLIENT_ID, CLIENT_SECRET, REDIRECT_URL**을 구성하여,
  `https://nid.naver.com/oauth2.0/token?grant_type=authorization_code&response_type=code&client_id=${client_id}&client_secret=${client_secret}&redirect_uri=${redirectURI}&code=${code}&state=${state}`로 요청을 보내면 토큰 및 회원 정보를 전달받을 수 있다.
  => 정해진 Naver 서버 요청 URL이다.

```tsx
// Node app.js
app.get("/naver/callback/oauth", async (req, res) => {
  // console.log(req.query.code); // 1. 일단 authorization code 받기 완료
  const code = req.query.code; // callback으로 전달받은 authorization code
  const state = req.query.state; // callback으로 전달받은 state
  const client_id = process.env.NAVER_CLIENT_ID; // Developers에서 받은 id
  const client_secret = process.env.NAVER_CLIENT_SECRET;
  // Developers에서 받은 secret
  const redirectURI = process.env.NAVER_REDIRECT_URL;
  // 이건 여기서는 사용되지 않을 예정이지만, 등록해 줘야 하는 부분이라 등록해 줬다.
  const naver_api_url = `https://nid.naver.com/oauth2.0/token?grant_type=authorization_code&response_type=code&client_id=${client_id}&client_secret=${client_secret}&redirect_uri=${redirectURI}&code=${code}&state=${state}`;
  // 네이버 서버에 access token 및 회원 정보 요청 URL
  const options = {
    url: naver_api_url,
    headers: {
      "X-Naver-Client-Id": client_id,
      "X-Naver-Client-Secret": client_secret,
    },
    json: true,
  }; // 이렇게 options를 담아서 요청하는 것이 규칙인 것 같다.
 
  const result = await request.get(options);
  // request 객체를 이용해서 요청 후 result에 저장 // const request = require("request-promise");
  const token = result.access_token; // 받은 access token 저장


  const info_options = {
    url: "https://openapi.naver.com/v1/nid/me",
    headers: { Authorization: "Bearer " + token },
  }; // 토큰을 해제하기 위해 구성
  const info_result = await request.get(info_options);
  // 결과 저장
  const info_result_json = JSON.parse(info_result).response;
  // 여기서 로그인한 회원의 정보가 저장된다. 아래와 같이 네이버 개인정보를 받아올 수 있다.
  /*
  Ex)
         {
    id: '!@!!!!',
    nickname: '별명',
    gender: 'M',
    email: '이메일',
    name: '이동기',
    birthday: '02-14',
    birthyear: '2000'
  }
  */
});
```

---

**Step 4: 전달받은 개인정보로 MySQL에 회원 중복 or 가입 여부 확인 후 클라이언트에 토큰을 리다이렉트해 준다.**

```tsx
// Node app.js
// 위의 정보 가져오는 API에 이어지는 코드들이다.

// 우선 비동기를 이용할 함수를 하나 만들어 줬다. 아래에서 확인할 수 있다.
const checkUserQuery = async (SQLdata) => {
    return new Promise((resolve, reject) => {
      connection.query(confirmIDSQL, SQLdata, (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      });
    });
  };

// 받아온 유저 데이터로 MySQL에서 유저 확인
  const SQLdata = [info_result_json.email]; // email 저장
  const confirmIDSQL = "SELECT U_IDX,U_EMAIL FROM USER_TABLE WHERE U_EMAIL=? "; // 유저 가입 확인을 위한 SQL
  let count = 0; 
  let userData = "";
  try {
    // 위에서 만든 함수에 쿼리문을 넣어 이메일을 통해 SELECT된 개수를 result에 저장한다.
    const result = await checkUserQuery(SQLdata);
    count = result.length; // count=0 => 신규 유저, count=1 기존 회원
    userData = result; 
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal server error");
    return;
  }
// count=0이면 신규 회원이므로 INSERT문으로 가입 후 email 정보만 토큰에 담아서 클라이언트로 리다이렉트해 준다.
  if (count === 0) {
    const birth = info_result_json.birthyear + "-" + info_result_json.birthday;
    const insertData = [
      info_result_json.email,
      "naverpass",
      info_result_json.name,
      info_result_json.gender,
      birth,
    ];

    const insertSQL =
      "INSERT INTO USER_TABLE(U_EMAIL,U_PASSWORD,U_NAME,U_GENDER,U_BIRTH) VALUES(?,?,?,?,?)";
    // 신규 유저 저장 쿼리문 실행
    connection.query(insertSQL, insertData, (error, rows) => {
      const email = info_result_json.email;
      const booleanLogin = "true";
      const message = "로그인 완료";
      console.log(rows.insertId);
      const result = [{ U_IDX: rows.insertId, U_EMAIL: email }];
      // accessToken 생성
      const accessToken = jwt.sign(
        {
          email: email,
          result,
        },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: "30m",
          issuer: "hong",
        }
      );
      // cookie에 accessToken을 담아 전달
      res.cookie("accessToken", accessToken, {
        path: "/",
        secure: true,
        httpOnly: true,
        sameSite: "none",
      });
      // 클라이언트에 로그인 여부를 쿼리 스트링에 담고 원하는 페이지로 리다이렉트 요청
      res.redirect(
        `https://club-front.vercel.app/Login/?login=${booleanLogin}&message=${message}`
      );
    });

  } 
// count!==0이므로 이미 회원이다. 그러므로 access token 발급 후 리다이렉트해 준다. if문의 INSERT문 제외 동일 과정이다.
else {
    console.log("이미 회원입니다");
    const result = userData;
    const booleanLogin = "true";
    const message = "로그인 완료";
    // 이미 회원이므로 토큰에 담아서 보내 주자.
    const email = info_result_json.email;
    const accessToken = jwt.sign(
      {
        email: email,
        result,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "30m",
        issuer: "hong",
      }
    );
    res.cookie("accessToken", accessToken, {
      path: "/",
      secure: true,
      httpOnly: true,
      sameSite: "none",
    });
    res.redirect(
      `https://club-front.vercel.app/Login/?login=${booleanLogin}&message=${message}`
    );
  }
});
```

**Step 5: 완료**
테스트 후 완료됐다.

---

> #### 4. 느낀 점

플로우를 먼저 이해한 뒤 구현해 보았다. 플로우를 이해하는 데는 크게 어려움이 없었다.
그러나 Next.js, Node.js를 이용한 OAuth 구현 정보를 찾는 과정에서 **NextAuth, Passport** 등의 라이브러리나 Next.js에서 제공해 주는 방법으로 구현하는 내용이 나와 있었다.
NextAuth로 구현해 보려 했으나, 나와 있는 정보로는 DB까지 저장하고 구분하는 플로우까지 구현하기에는 정보가 부족해서 사용하지 못했고, Passport 라이브러리도 예상치 못한 오류들을 맞닥뜨려서 성공하지 못했다.
결국 위의 플로우대로 단계별로 나눠서 구현을 시도하니 위와 같이 구현에 성공했다.
다행히 구현하는 데는 성공해서 만족스럽지만, **나중에 NextAuth나 Passport로 구현하는 방법도 좀 더 찾아보고 시도해 봐야겠다.**

#### 참고 링크

https://velog.io/@singco/Oauth-Login%EC%9D%84-%ED%86%B5%ED%95%B4-%EC%B6%94%EA%B0%80%EC%A0%95%EB%B3%B4-%EC%9E%85%EB%A0%A5%EB%B0%9B%EC%95%84-%ED%9A%8C%EC%9B%90%EA%B0%80%EC%9E%85%ED%95%98%EA%B8%B0feat-React-Spring
