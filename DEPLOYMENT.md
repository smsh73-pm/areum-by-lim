# 배포 가이드

Areum By Lim 홈페이지를 무료 클라우드 플랫폼에 배포하는 방법입니다.

## 무료 배포 옵션

### 1. Netlify (추천)

**장점:**
- 자동 HTTPS 지원
- 자동 빌드 및 배포
- Git 연동 자동 배포
- 무료 플랜 제공
- 사용하기 쉬움

**배포 방법:**

#### 방법 1: 드래그 앤 드롭 (가장 간단)
1. [Netlify](https://www.netlify.com/) 접속
2. 회원가입 (GitHub 계정으로 로그인 가능)
3. "Add new site" → "Deploy manually"
4. `/Users/seungminlee/Downloads/ABL` 폴더 전체를 드래그 앤 드롭
5. 자동으로 배포 완료!

#### 방법 2: Netlify CLI
```bash
# Netlify CLI 설치
npm install -g netlify-cli

# 로그인
netlify login

# 프로젝트 폴더로 이동
cd /Users/seungminlee/Downloads/ABL

# 배포
netlify deploy --prod
```

### 2. Vercel (추천)

**장점:**
- 매우 빠른 배포 속도
- 자동 HTTPS 및 CDN
- Git 연동 자동 배포
- 무료 플랜 제공

**배포 방법:**

#### 방법 1: 웹 인터페이스
1. [Vercel](https://vercel.com/) 접속
2. GitHub 계정으로 로그인
3. "Add New Project" 클릭
4. GitHub 저장소 연결 (또는 드래그 앤 드롭)
5. 배포 완료!

#### 방법 2: Vercel CLI
```bash
# Vercel CLI 설치
npm install -g vercel

# 프로젝트 폴더로 이동
cd /Users/seungminlee/Downloads/ABL

# 배포
vercel --prod
```

### 3. GitHub Pages

**장점:**
- 완전 무료
- GitHub와 완벽 통합
- 무제한 대역폭

**배포 방법:**

1. GitHub에 저장소 생성
2. 프로젝트 업로드:
```bash
cd /Users/seungminlee/Downloads/ABL
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/사용자명/저장소명.git
git push -u origin main
```

3. GitHub 저장소 설정:
   - Settings → Pages
   - Source: main branch
   - Save
4. `https://사용자명.github.io/저장소명` 으로 접속 가능

**주의:** GitHub Pages는 기본적으로 루트 디렉토리를 기준으로 하므로, 모든 파일이 루트에 있어야 합니다.

### 4. Surge.sh

**장점:**
- 매우 빠른 배포
- 커스텀 도메인 무료 지원
- CLI 기반 간단한 배포

**배포 방법:**
```bash
# Surge 설치
npm install -g surge

# 프로젝트 폴더로 이동
cd /Users/seungminlee/Downloads/ABL

# 배포
surge

# 처음 사용 시 이메일/비밀번호 입력
# 도메인 선택 (예: areumbylim.surge.sh)
```

### 5. Firebase Hosting

**장점:**
- Google 인프라
- 빠른 속도
- 무료 플랜 제공
- HTTPS 자동

**배포 방법:**
```bash
# Firebase CLI 설치
npm install -g firebase-tools

# 로그인
firebase login

# 프로젝트 폴더로 이동
cd /Users/seungminlee/Downloads/ABL

# 초기화
firebase init hosting

# 배포
firebase deploy
```

## 추천 배포 순서

1. **가장 빠르고 쉬움**: Netlify (드래그 앤 드롭)
2. **Git 연동 원함**: Vercel 또는 Netlify
3. **GitHub 사용 중**: GitHub Pages
4. **CLI 선호**: Surge.sh 또는 Firebase

## 배포 전 체크리스트

- [ ] 모든 파일이 프로젝트 폴더에 있는지 확인
- [ ] 이미지 경로가 올바른지 확인 (외부 URL 사용 중이면 괜찮음)
- [ ] 브라우저에서 로컬 테스트 완료
- [ ] 다국어 기능 테스트
- [ ] 반응형 디자인 테스트

## 커스텀 도메인 연결

대부분의 무료 플랫폼에서 커스텀 도메인을 연결할 수 있습니다:
- Netlify: Settings → Domain management
- Vercel: Settings → Domains
- GitHub Pages: Settings → Pages → Custom domain
- Surge: `surge --domain yourdomain.com`

## 참고 사항

- 모든 플랫폼에서 HTTPS가 자동으로 제공됩니다
- 이미지는 현재 외부 URL을 사용 중이므로 별도 업로드 불필요
- 다국어 기능은 JavaScript로 구현되어 있어 추가 설정 불필요

