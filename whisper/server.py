from flask import Flask, request, jsonify
from flask_cors import CORS
import whisper
import os
from gtts import gTTS
import pygame

app = Flask(__name__)
CORS(app)

# pygame 믹서 초기화 (소리 재생용)
pygame.mixer.init()

# 1. 모델 로드 (base 모델은 가볍고 빠릅니다)
# 처음 실행 시 모델 다운로드가 진행되니 잠시 기다려주세요.
model = whisper.load_model("base")

@app.route('/transcribe', methods=['POST'])
def transcribe():
    if 'audio_file' not in request.files:
        return jsonify({"error": "파일이 없습니다."}), 400
    
    audio_file = request.files['audio_file']
    file_path = "temp_audio.webm"
    audio_file.save(file_path)

    try:
        # 2. Whisper로 텍스트 변환
        # initial_prompt를 주면 한국어 인식률이 더 좋아집니다.
        result = model.transcribe(file_path, language="ko")
        
        print(f"인식 결과: {result['text']}")
        return jsonify({"text": result['text'].strip()})
    
    except Exception as e:
        print(f"에러 발생: {e}")
        return jsonify({"error": str(e)}), 500
    
    finally:
        if os.path.exists(file_path):
            os.remove(file_path)

import time # 시간 지연을 위해 추가

@app.route('/tts', methods=['POST'])
def text_to_speech():
    try:
        data = request.json
        text = data.get("text", "")
        
        if not text:
            return jsonify({"error": "No text"}), 400

        print(f"[TTS 재생 시도]: {text}")

        # 1. 기존 재생 중인 음악 중지 및 언로드 (중요!)
        # 이렇게 해야 response.mp3 파일을 gTTS가 덮어쓸 수 있습니다.
        if pygame.mixer.music.get_busy():
            pygame.mixer.music.stop()
        pygame.mixer.music.unload() 

        # 2. 음성 파일 생성
        filename = "response.mp3"
        tts = gTTS(text=text, lang='ko')
        tts.save(filename)

        # 3. 재생
        pygame.mixer.music.load(filename)
        pygame.mixer.music.play()

        # 4. (선택 사항) 재생이 끝날 때까지 기다리고 싶다면:
        # while pygame.mixer.music.get_busy():
        #    pygame.time.Clock().tick(10)

        return jsonify({"success": True})
    
    except Exception as e:
        print(f"TTS 에러: {e}")
        return jsonify({"error": str(e)}), 500

        
if __name__ == '__main__':
    # 5001번 포트에서 실행
    app.run(host='0.0.0.0', port=5001)