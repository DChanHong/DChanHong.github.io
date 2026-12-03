---
track: agent
title: "[AI 에이전트] 1주차 : LLM 호출 테스트 및 고객 문의 구조화 실험"
description: "고객 문의 티켓 분류 실험을 통해 LLM API 호출 구조와 JSON 스키마 기반 데이터 추출을 학습하고, 모델·토큰·Few-shot 설정에 따른 성능과 비용 차이를 분석합니다.\n"
date: "2026-03-25T07:00:44.302Z"
updated: "2026-11-28T03:35:04.238Z"
category: "AI Agent"
keywords: ["AI Agent"]
originalUrl: "https://velog.io/@hongchee/AI-%EC%97%90%EC%9D%B4%EC%A0%84%ED%8A%B8-1%EC%A3%BC%EC%B0%A8-%EA%B3%BC%EC%A0%9C-%EA%B3%A0%EA%B0%9D-%EB%AC%B8%EC%9D%98-%EB%B6%84%EB%A5%98-LLM-%ED%98%B8%EC%B6%9C-%EC%8B%A4%ED%97%98"
originalPostId: "f19093d6-e40d-4fce-973a-6bfb08441569"
thumbnail: "/assets/images/llm-customer-inquiries/cabfe514669e53.jpeg"
preview: "/assets/images/llm-customer-inquiries/cabfe514669e53.preview.webp"
---

& 실험 링크
https://github.com/DChanHong/aiagent-repo/tree/week1/DChanHong/week-1/DChanHong

> ### 개념(용어) 정리

**토큰(Token)**: 토큰은 LLM이 텍스트를 처리하는 최소 단위입니다. 모델은 문자를 있는 그대로 이해하는 것이 아니라, 텍스트를 쪼개어 고유한 '숫자(ID)'로 치환한 뒤 연산합니다. 영어는 단어 단위에 가깝지만, 한글은 형태소나 음절 단위로 쪼개지기도 합니다. 따라서 토큰은 모델의 처리 속도, 비용, 그리고 한 번에 입력 가능한 정보량을 결정하는 절대적인 척도가 됩니다.

**컨텍스트 윈도우(Context Window)**: 모델이 한 번에 처리하고 기억할 수 있는 **입력 데이터의 전체 범위(흐름)**를 의미합니다.

**LLM**: Gemini 3.1 Flash와 같이 수조 개의 파라미터를 바탕으로 방대한 데이터를 학습한 거대 언어 모델을 뜻합니다.

> ### 개요 및 학습 목적

* 목적: LLM API 호출 구조 이해 및 JSON 스키마를 활용한 데이터 추출 기술 습득
* 핵심 Task: 고객 문의 티켓 12건을 분석하여 intent, urgency, needs_clarification, route_to 4개 필드로 분류

> ### 실행 환경 및 설정 비교

**설정 사유**

* Temperature=0.2: Gemini 3 모델의 권장값(1.0)보다 낮게 설정하여 분류 결과의 흔들림을 최소화함.
* Max Tokens=300: flash-lite 모델에서 150 이하로 설정할 경우 JSON 잘림 현상이 발생하여, 안정적인 파싱을 위해 300으로 조정.

| 항목                  | V1 (Baseline)              | V2 (Final Optimized)           |
| :------------------ | :------------------------- | :----------------------------- |
| **모델(Model)**       | gemini-3-flash-preview     | gemini-3.1-flash-lite-preview  |
| **SDK / API**       | OpenAI Python SDK          | Gemini OpenAI-compatible(동일)   |
| **Temperature**     | 0.2(일관성 위주 설정)             | 0.2(동일)                        |
| **Max Tokens**      | 2000                       | 300(안정성 및 효율 최적화)              |
| **Response Format** | Pydantic 기반 JSON Schema 강제 | Pydantic 기반 JSON Schema 강제(동일) |

> ### 프롬프트 설계(Request Structure)

**System Message**

분류 기준과 판단 규칙을 명시하고, V2에서는 Few-shot 기법을 도입하여 모델의 추론 방향을 가이드했습니다.

```text
당신은 전자상거래 고객 문의 분류 담당자입니다.
반드시 정해진 기준에 따라 JSON 형태로만 응답하세요.

[분류 기준]
1. intent: order_change, shipping_issue, payment_issue, refund_exchange, other
2. urgency: low, medium, high
... (중략)

[V2 추가: Few-shot 예시]
- 입력: "배송지를 변경하고 싶어요. 아직 출고 전인가요?"
- 응답: {"intent": "order_change", "urgency": "medium", "needs_clarification": false, "route_to": "order_ops"}
```

**User Message**

dataset.jsonl의 각 티켓 텍스트를 그대로 입력값으로 전달합니다.

> ### 실험 결과 분석(V1 vs V2)

| 지표                 | V1 (Baseline) | V2 (최종) | 비고                 |
| :----------------- | :------------ | :------ | :----------------- |
| **JSON 파싱 성공률**    | 100%          | 100%    | Pydantic 스키마 강제 효과 |
| **Exact Match 개수** | 9 / 12        | 10 / 12 | 모델 효율화 및 성능 향상     |
| **전체 필드 정확도**      | 93.8%         | 93.8%   | 정확도를 유지하며 비용 절감    |

**주요 개선 사항(V1 → V2)**

* Few-shot 도입: 배송지 변경, 중복 결제 등의 예시를 추가하여 urgency 판단 로직을 보정함(특히 ticket-08, 12).
* 모델 최적화: flash에서 flash-lite로 전환하여 정확도는 유지하거나 향상하면서도 추론 비용 효율을 극대화함.
* 토큰 관리: 완성 토큰 제한을 2000에서 300으로 줄여 불필요한 리소스 낭비를 방지.

> ### 실패 사례 분석 및 회고

**미해결 사례(Error Analysis)**

Ticket-09(Urgency 과소평가): 고객의 불만이 고조된 정황이 있으나, 명시적인 '결제'나 '분실' 키워드가 없어 모델이 medium으로 판단.

Ticket-12(모호성 탐지 실패): 고객이 환불과 교환 사이에서 고민하는 '상담형' 문의임에도 불구하고, needs_clarification=false로 판단하여 확정적 답변을 내놓음.

> ### 정리

구조화된 출력의 중요성: response_format과 Pydantic을 결합했을 때 파싱 에러 제로(Zero)를 달성할 수 있었습니다.

비용과 성능의 균형: 무조건 무거운 모델이 정답은 아니며, 적절한 프롬프트(Few-shot)와 설정값 조정을 통해 가벼운 모델(lite)로도 충분히 높은 성능을 낼 수 있음을 확인했습니다.

참고)

https://blog.aibox.today/ai-agent-ot/
