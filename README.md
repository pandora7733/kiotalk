# kiotalk
<p>.env를 만들고 안에 ENCRYPTION_KEY=6e4f3a2b1c9d8e7f6a5b4c3d2e1f09oi 값을 넣음 (32글자 랜덤 문자열을 넣으면 됨)</p>
<br>
<p>GOOGLE_GENERAI_AI_KEY=안에 API키를 넣으면 됩니다.</p>
<br>
<p>ffmpeg를 설치해주세요 (whisper용)</p>
<br>
<code>npm install</code>
<br>
<code>npx tsx app/db/init.ts</code>
<br>
<code>npm run dev</code>
<br>
whisper 폴더 안에 있는 requirment.txt를 사용해서 파이썬 모듈을 설치해주세요
python3 server.py를 사용해서 파이썬 서버를 구동합니다