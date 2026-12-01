---
title: "Error: Access denied for user 'root'@'localhost' \nEC2 ubuntu mysql 설치 후 접속시 에러"
description: "EC2 Ubuntu 환경에 MySQL을 설치한 뒤 root 계정 접속 시 발생한 Access denied 오류를 확인하고, 인증 플러그인과 비밀번호를 변경해 해결한 과정을 정리합니다."
date: "2023-05-30T06:23:36.472Z"
updated: "2026-11-12T05:52:11.338Z"
category: "백엔드·설계"
keywords: ["ec2", "mysql", "ubuntu"]
originalUrl: "https://velog.io/@hongchee/Error-Access-denied-for-user-rootlocalhost-EC2-ubuntu-mysql-%EC%84%A4%EC%B9%98-%ED%9B%84-%EC%A0%91%EC%86%8D%EC%8B%9C-%EC%97%90%EB%9F%AC"
originalPostId: "f2eab8e1-88cc-400a-bd9a-e5cd75e77ea7"
---

## Trouble Shooting

> EC2 Ubuntu에 MySQL 설치 후 접속 시 에러 해결

MySQL 설치 후 `mysql -u root -p`로 접속할 때 **Access denied for user 'root'@'localhost'** 에러가 발생한다.

### 해결 방법

```sql
sudo mysql -u root
```

-> `sudo`를 사용하여 root 계정으로 MySQL에 접속한다.

```sql
mysql> USE mysql;
mysql> SELECT User, Host, plugin FROM mysql.user;
```

-> User, Host, plugin을 확인하면 `root | localhost`가 `auth_socket`으로 되어 있는데, 이것을 `mysql_native_password`로 바꿔 줘야 한다.

```sql
mysql> UPDATE user SET plugin='mysql_native_password' WHERE User='root';
mysql> FLUSH PRIVILEGES;
mysql> SELECT User, Host, plugin FROM mysql.user;
```

-> 위 코드를 입력하여 `mysql_native_password`로 변경한다.

```sql
mysql> ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY '변경할-비밀번호';
mysql> FLUSH PRIVILEGES;
```

-> `root@localhost`의 비밀번호를 바꿔 주고, 나가서 다시 실행하면 된다.

### 참고 자료

https://velog.io/@shyuuuuni/Error-Access-denied-for-user-rootlocalhost-%EC%97%90%EB%9F%AC-%ED%95%B4%EA%B2%B0-%EC%82%AC%EB%A1%80-sqlState-28000

https://skycode.tistory.com/entry/Access-denied-for-user-rootlocalhost-%EC%97%90%EB%9F%AC-%ED%95%B4%EA%B2%B0%ED%95%98%EA%B8%B0
