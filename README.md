# soheechae.github.io

개인 포트폴리오 웹사이트.

## 프로젝트 이미지 넣기

`projects/` 안의 폴더 하나가 프로젝트 하나입니다. 폴더 이름의 숫자 순서대로 화면에 나옵니다.

```
projects/03-project/
  info.txt     제목, 연도, 비율, 역할, 설명
  thumb.png    상단 인덱스에 쓰는 작은 이미지 (없으면 첫 이미지 사용)
  01.jpg       드래그로 넘겨 볼 이미지, 파일 이름 순서대로
  02.jpg
```

- 이미지가 한 장도 없는 프로젝트에만 임시 솔리드 박스가 나옵니다.
- JPG, PNG, WebP, AVIF, GIF, SVG를 지원합니다. 가로 2000px, 1MB 이하를 권장합니다.
- `info.txt`의 `ratio`는 이미지 틀의 비율입니다 (예: `942 / 610`). 이미지는 틀에 맞춰 잘립니다.

## 미리보기

```bash
python3 build.py --serve
```

http://localhost:4173 을 열면 되고, 새로고침할 때마다 폴더를 다시 읽습니다.
배포하기 전에는 `python3 build.py`를 한 번 실행해 `projects/manifest.js`를 갱신한 뒤 함께 커밋하세요.

## 문구, 위치, 연락처

모두 `config.js`에 있습니다. `currentCity` 한 줄을 바꾸면 현재 위치와 시간이 함께 바뀝니다.
