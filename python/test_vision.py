import streamlit as st
import cv2
import mediapipe as mp
import numpy as np

# --- CONFIGURATION DE LA PAGE ---
st.set_page_config(page_title="Métrologie Biométrique - ISPM", layout="wide")

# Initialisation de MediaPipe Pose
mp_pose = mp.solutions.pose
mp_drawing = mp.solutions.drawing_utils
pose = mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5)

# Fonction mathématique pour calculer l'angle (via NumPy)
def calculer_angle(a, b, c):
    a = np.array(a)
    b = np.array(b)
    c = np.array(c)
    
    radians = np.arctan2(c[1]-b[1], c[0]-b[0]) - np.arctan2(a[1]-b[1], a[0]-b[0])
    angle = np.abs(radians*180.0/np.pi)
    
    if angle > 180.0:
        angle = 360 - angle
    return angle

# --- INTERFACE STREAMLIT (GUI) ---
st.title("Système de Métrologie Biométrique 🏋️")
st.write("Analyse posturale en temps réel - Projet M1 ISPM")

# Barre latérale pour les réglages
with st.sidebar:
    st.header("Paramètres")
    exercice = st.selectbox("Choisir l'analyse", 
                            ["Flexion du bras", "Squat (Dos/Genoux)", "Ergonomie (Assis)"])
    seuil_alerte = st.slider("Seuil d'alerte (Degrés)", 0, 180, 90)
    st.info("Ce système utilise MediaPipe et NumPy pour un diagnostic immédiat.")

# Mise en page des colonnes
col1, col2 = st.columns([2, 1])
with col1:
    placeholder_video = st.empty() 
with col2:
    st.subheader("Métriques Biométriques")
    placeholder_angle = st.empty()
    placeholder_alerte = st.empty()

# --- PIPELINE DE TRAITEMENT VIDÉO ---
cap = cv2.VideoCapture(0)

while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        st.error("Impossible d'accéder à la webcam.")
        break

    # Prétraitement de l'image (RGB pour MediaPipe)
    image = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    image.flags.writeable = False
    results = pose.process(image)
    image.flags.writeable = True
    image = cv2.cvtColor(image, cv2.COLOR_RGB2BGR)

    try:
        if results.pose_landmarks:
            landmarks = results.pose_landmarks.landmark
            
            # --- LOGIQUE SELON L'EXERCICE ---
            if exercice == "Flexion du bras":
                p1 = [landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].x, landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].y]
                p2 = [landmarks[mp_pose.PoseLandmark.LEFT_ELBOW.value].x, landmarks[mp_pose.PoseLandmark.LEFT_ELBOW.value].y]
                p3 = [landmarks[mp_pose.PoseLandmark.LEFT_WRIST.value].x, landmarks[mp_pose.PoseLandmark.LEFT_WRIST.value].y]
                nom_angle = "Angle du Coude"
                
            elif exercice == "Squat (Dos/Genoux)":
                p1 = [landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].x, landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].y]
                p2 = [landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].y]
                p3 = [landmarks[mp_pose.PoseLandmark.LEFT_ANKLE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_ANKLE.value].y]
                nom_angle = "Angle du Genou"

            elif exercice == "Ergonomie (Assis)":
                # Calcul du dos par rapport aux cuisses
                p1 = [landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].x, landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].y]
                p2 = [landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].x, landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].y]
                p3 = [landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].y]
                nom_angle = "Angle du Tronc"

            # Calcul final
            angle = calculer_angle(p1, p2, p3)
            placeholder_angle.metric(nom_angle, f"{int(angle)}°")

            # --- DIAGNOSTIC EN TEMPS RÉEL ---
            if exercice == "Ergonomie (Assis)":
                if angle < 85:
                    placeholder_alerte.warning("⚠️ ATTENTION : Dos trop voûté !")
                elif angle > 110:
                    placeholder_alerte.warning("⚠️ ATTENTION : Trop incliné en arrière !")
                else:
                    placeholder_alerte.success("✅ POSTURE CORRECTE")
            else:
                if angle > seuil_alerte:
                    placeholder_alerte.error("⚠️ ALERTE : Posture à risque détectée")
                else:
                    placeholder_alerte.success("✅ MOUVEMENT SÉCURISÉ")

            # Dessin du squelette numérique
            mp_drawing.draw_landmarks(image, results.pose_landmarks, mp_pose.POSE_CONNECTIONS)

    except Exception as e:
        pass

    # Affichage dans l'interface Streamlit
    placeholder_video.image(image, channels="BGR", width=720)

cap.release()