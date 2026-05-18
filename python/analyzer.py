import sys
import json
import cv2
import mediapipe as mp
import numpy as np
import base64

# Initialisation de MediaPipe
mp_pose = mp.solutions.pose
pose = mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5)

def calculer_angle(a, b, c):
    a, b, c = np.array(a), np.array(b), np.array(c)
    radians = np.arctan2(c[1]-b[1], c[0]-b[0]) - np.arctan2(a[1]-b[1], a[0]-b[0])
    angle = np.abs(radians * 180.0 / np.pi)
    return 360 - angle if angle > 180.0 else angle

# Boucle principale à l'écoute de Node.js
for line in sys.stdin:
    try:
        # Réception des données envoyées par Node.js
        data = json.loads(line)
        image_data = data.get('image')
        exercice = data.get('exercice', 'Flexion du bras')
        seuil_alerte = int(data.get('seuil', 90))

        # Décodage de l'image Base64
        encoded_data = image_data.split(',')[1] if ',' in image_data else image_data
        nparr = np.frombuffer(base64.b64decode(encoded_data), np.uint8)
        frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        image = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        results = pose.process(image)

        angle = 0
        status_text = "Détection..."
        is_correct = True

        if results.pose_landmarks:
            landmarks = results.pose_landmarks.landmark
            
            if exercice == "Flexion du bras":
                p1 = [landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].x, landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].y]
                p2 = [landmarks[mp_pose.PoseLandmark.LEFT_ELBOW.value].x, landmarks[mp_pose.PoseLandmark.LEFT_ELBOW.value].y]
                p3 = [landmarks[mp_pose.PoseLandmark.LEFT_WRIST.value].x, landmarks[mp_pose.PoseLandmark.LEFT_WRIST.value].y]
            elif exercice == "Squat (Dos/Genoux)":
                p1 = [landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].x, landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].y]
                p2 = [landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].y]
                p3 = [landmarks[mp_pose.PoseLandmark.LEFT_ANKLE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_ANKLE.value].y]
            elif exercice == "Ergonomie (Assis)":
                p1 = [landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].x, landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].y]
                p2 = [landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].x, landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].y]
                p3 = [landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].y]

            angle = int(calculer_angle(p1, p2, p3))

            if exercice == "Ergonomie (Assis)":
                is_correct = (85 <= angle <= 110)
                status_text = "✅ Posture Correcte" if is_correct else "⚠️ Posture Incorrecte"
            else:
                is_correct = (angle <= seuil_alerte)
                status_text = "✅ Mouvement Sécurisé" if is_correct else "⚠️ Posture à Risque"

        # Envoi de la réponse à Node.js via stdout
        response = {
            "success": True,
            "angle": angle,
            "status": status_text,
            "isCorrect": is_correct
        }
        print(json.dumps(response))
        sys.stdout.flush() # Force l'envoi immédiat du message

    except Exception as e:
        error_response = {"success": False, "error": str(e)}
        print(json.dumps(error_response))
        sys.stdout.flush()