# 홈페이지 진료실

웹퍼블리셔 김영빈의 자기소개 포트폴리오입니다. HTML, CSS, JavaScript만 사용하며 빌드 과정이 없습니다.

## 폴더

```
index.html          시안 비교용 첫 페이지
redline/            A. 교정지
medical/            B. 메디컬 미니멀
  index.html        내용과 구조
  css/style.css     디자인
  js/clinic.js      진료실: 처방, 건강검진표, 심전도, 움직임 멈추기
  js/chat.js        첫 화면 질문과 답변, 전체 화면 이동
```

두 시안은 서로 독립되어 있어 하나를 지워도 다른 하나는 그대로 동작합니다.

## 실행

`index.html`을 브라우저로 열면 됩니다. 글꼴(Pretendard)은 인터넷에서 불러오며, 연결이 없으면 기기 기본 글꼴로 보입니다.

## GitHub에 올리기

GitHub에서 빈 저장소를 만든 뒤 이 폴더에서 실행합니다.

```bash
git init
git add .
git commit -m "홈페이지 진료실 포트폴리오 추가"
git branch -M main
git remote add origin https://github.com/huynsolm/homepage-clinic.git
git push -u origin main
```

## 배포

- **GitHub Pages:** 저장소의 Settings > Pages에서 Branch를 `main`, 폴더를 `/ (root)`로 고르고 저장합니다.
- **Vercel:** 저장소를 가져온 뒤 Framework Preset을 Other로 두고 배포합니다.

## 시안을 하나로 정한 뒤

고른 폴더의 `index.html`, `css`, `js`를 맨 위로 옮기고 나머지 시안 폴더를 지웁니다.
