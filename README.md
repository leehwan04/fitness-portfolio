# SOLID Cheongdam — Fitness Portfolio (Neptus Lab)

Apple 웹 디자인 시스템 토큰(`apple.com` 마케팅 · Store · HIG 문서 크롬)을 기반으로 설계·구현한 프리미엄 퍼포먼스 스튜디오 **SOLID 청담 플래그십** 포트폴리오 웹 애플리케이션입니다.

## 주요 특징

- **Apple 웹 디자인 시스템 준수**: `#0071e3` 44px/36px 필 버튼, `#000000` 다크 캔버스, `#f5f5f7` 포그 캔버스, 그림자 없는 `18px` 플랫 카드, `53px` 공간 갤러리 탭, `1fr auto 1fr` Liquid Glass 3단 헤더
- **7개 독립 라우트 (React Router)**:
  - `/` 홈 (다크 히어로 · 실시간 쾌적도 텔레메트리 · 2x2 마케팅 타일)
  - `/spaces` 공간 안내 (B1–3F `53px` 탭 & 다각도 썸네일 스위처)
  - `/programs` 맞춤 프로그램 진단기 (3단계 세그먼트 + SVG 3-Ring 밸런스 지표)
  - `/schedule` 주간 GX 시간표 (요일·카테고리 필터 & 실시간 잔여석 연동)
  - `/coaches` 코치진 소개 (포트레이트 카드 & 상세 프로필 시트)
  - `/membership` 멤버십 플랜 (월간/연간 -15% 토글 · 비교표 · FAQ 아코디언)
  - `/case-study` Neptus Lab 포트폴리오 케이스 스터디 (클릭 복사 컬러 스와치 & 컴포넌트 시편)
- **회복 가능한 예약 UX**: `SLD-26-XXXX` 예약 생성·수정·취소 및 6초 **실행 취소(Undo)** 토스트로 예약과 GX 잔여석 즉시 복구

## 로컬 실행

```bash
npm install
npm run dev
```

## GitHub 업로드 (`leehwan04/fitness-portfolio`)

압축을 푼 프로젝트 폴더 안에서 아래 명령어를 실행하세요.

```bash
git init
git add .
git commit -m "feat: SOLID Cheongdam fitness portfolio (Vite + React + Cloudflare Workers)"
git branch -M main
git remote add origin https://github.com/leehwan04/fitness-portfolio.git
git push -u origin main
```

## Cloudflare Workers 배포

`wrangler.jsonc`에 SPA 라우팅 폴백(`not_found_handling: "single-page-application"`)이 이미 설정되어 있습니다.

### 방법 1: Cloudflare 대시보드 GitHub 연동 (권장)
1. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Workers** → **Import a repository**
2. `leehwan04/fitness-portfolio` 선택
3. **Build command**: `npm run build`
4. **Deploy command**: `npx wrangler deploy`
5. 저장 후 자동 빌드 및 배포 완료

### 방법 2: 로컬 CLI 직접 배포
```bash
npm install
npx wrangler login
npm run deploy
```
