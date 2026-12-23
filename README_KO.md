# Rokid Navi Korea — 스마트폰용 시작 프로젝트

이 프로젝트는 Android 스마트폰에서 실행할 수 있는 **내비게이션 HUD 화면 시제품**입니다.
현재 포함된 기능은 방향/거리 안내 화면과 데모 단계 전환뿐입니다.

## 아직 구현되지 않은 기능
- 실제 GPS 추적 및 경로 계산
- 카카오모빌리티 API 연동 및 API 키 설정
- Rokid Glasses 2 / CXR-L SDK 연결
- Hi Rokid를 통한 글래스 화면 송출
- 실시간 교통정보 및 음성 길안내

따라서 현재 APK를 설치해도 스마트폰 화면 시제품만 실행됩니다. 글래스에 자동 표시되거나 실제 길을 안내한다고 보장하지 않습니다.

## 스마트폰만으로 APK 빌드하기 (GitHub Actions)
1. 휴대폰 브라우저에서 https://github.com 에 로그인하거나 계정을 만듭니다.
2. 새 저장소(repository)를 만들고 이름을 `RokidNaviKorea`로 지정합니다.
3. 이 ZIP을 압축 해제한 뒤 안의 파일과 폴더를 저장소 최상위에 업로드합니다.
   - `README_KO.md`, `settings.gradle.kts`, `build.gradle.kts`, `gradle.properties`, `app/`, `.github/`
   - ZIP 파일 자체를 저장소에 올리는 것만으로는 빌드되지 않습니다.
4. 업로드 후 저장소의 **Actions** 탭을 엽니다.
5. `Build Android APK` 워크플로를 선택하고 **Run workflow**를 누릅니다.
6. 빌드가 성공하면 해당 실행 기록 아래 **Artifacts**에서 `RokidNaviKorea-debug-apk`를 다운로드합니다.
7. ZIP 아티팩트 안의 `app-debug.apk`를 갤럭시에서 열어 설치합니다. 설치 차단 메시지가 나오면 해당 브라우저/파일 앱에 대해 '이 출처 허용'을 켜야 할 수 있습니다.

## 빌드 설정
- Android Gradle Plugin 8.7.3
- Kotlin 2.0.21
- Gradle 8.9
- JDK 17
- compileSdk 35 / minSdk 26

## 다음 개발 단계
Rokid Glasses 2 모델에 맞는 공식 Android SDK와 개발자 문서를 확인하고, SDK 라이선스/배포 조건 및 연결 샘플을 검증한 뒤 통합해야 합니다. 카카오모빌리티 개발자 계정과 승인된 API 키도 별도로 필요합니다.
