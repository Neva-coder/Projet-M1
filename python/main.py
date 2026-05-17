import streamlit as st
import cv2
import mediapipe as mp
import numpy as np
import requests
import time

# --- CONFIGURATION DE LA PAGE ---
st.set_page_config(page_title="Posture Vision - M1 ISPM", layout="wide")

URL_BACKEND = "http://localhost:5000"

# --- LE STYLE PREMIUM (CSS TAILWIND ET POLICES ACCESSIBLES) ---
# On réinjecte exactement les couleurs (slate-800, #1877f2, #00c853, #f0f2f5) de ton React
st.markdown("""
    <style>
    @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');
    
    .stApp { background-color: #f0f2f5; }
    label { display: none !important; }
    
    /* Bouton déconnexion en haut à droite */
    .logout-container {
        display: flex;
        justify-content: flex-end;
        padding-bottom: 10px;
    }
    
    /* Style de la carte de métrique (Premium React) */
    .metric-card {
        border-radius: 1rem;
        padding: 1.5rem;
        margin-bottom: 1.5rem;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        background: white;
    }
    .metric-blue { background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); }
    .metric-green { background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); }
    .metric-purple { background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%); }
    
    .metric-title {
        color: #4b5563;
        font-size: 1rem;
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }
    .metric-value {
        font-size: 3rem;
        font-weight: bold;
        margin-top: 1rem;
    }
    .text-blue { color: #1877f2; }
    .text-green { color: #00c853; }
    .text-purple { color: #9333ea; }
    
    /* Barre de progression de précision */
    .progress-bg {
        width: 100%;
        height: 1rem;
        background-color: #e5e7eb;
        border-radius: 9999px;
        overflow: hidden;
        margin-bottom: 0.75rem;
    }
    .progress-bar {
        height: 100%;
        background: linear-gradient(to right, #a855f7, #9333ea);
    }
    
    /* Bouton d'arrêt d'analyse (Style Pied de page React) */
    .fixed-footer {
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: white;
        border-top: 1px solid #e2e8f0;
        padding: 1rem 0;
        display: flex;
        justify-content: center;
        z-index: 999;
    }
    </style>
""", unsafe_allow_html=True)

# --- INITIALISATION DE LA SESSION ---
if 'auth' not in st.session_state:
    st.session_state['auth'] = False
if 'user_info' not in st.session_state:
    st.session_state['user_info'] = None
if 'start_time' not in st.session_state:
    st.session_state['start_time'] = None

# --- FONCTION MATHÉMATIQUE ---
def calculer_angle(a, b, c):
    a, b, c = np.array(a), np.array(b), np.array(c)
    radians = np.arctan2(c[1]-b[1], c[0]-b[0]) - np.arctan2(a[1]-b[1], a[0]-b[0])
    angle = np.abs(radians*180.0/np.pi)
    return 360 - angle if angle > 180.0 else angle

# --- ÉCRAN DE CONNEXION (Style d'origine conservé) ---
if not st.session_state['auth']:
    st.markdown("""
        <style>
        [data-testid="stImage"] { display: flex; justify-content: center; width: 100%; margin-bottom: 20px; }
        [data-testid="stImage"] img { display: block; margin-left: auto; margin-right: auto; border-radius: 10px; }
        .stTextInput > div > div > input { text-align: center; height: 50px; border-radius: 8px; border: 1px solid #dddfe2; }
        .stButton > button { width: 100%; border-radius: 8px; background-color: #1877f2; color: white; font-weight: bold; height: 50px; border: none; font-size: 18px; margin-top: 10px; }
        .stButton > button:hover { background-color: #166fe5; color: white; }
        .block-container { padding-top: 10vh; }
        </style>
    """, unsafe_allow_html=True)

    _, center_col, _ = st.columns([1, 1, 1])
    with center_col:
        st.image("image/logo.jpg", width=200)
        st.markdown("<h2 style='text-align: center; color: #1c1e21; margin-top: -10px;'>Connexion</h2>", unsafe_allow_html=True)
        
        email_input = st.text_input("Identifiant", placeholder="Email de l'utilisateur")
        pw_input = st.text_input("Mot de passe", type="password", placeholder="Mot de passe")
        
        if st.button("Se connecter"):
            try:
                payload = {"email": email_input, "password": pw_input}
                response = requests.post(f"{URL_BACKEND}/login", json=payload)
                if response.status_code == 200:
                    st.session_state['auth'] = True
                    st.session_state['user_info'] = response.json()['user']
                    st.session_state['start_time'] = time.time()  # Déclenchement du chrono
                    st.success("Connexion réussie !")
                    st.rerun()
                else:
                    st.error("Email ou mot de passe incorrect (BDD)")
            except requests.exceptions.ConnectionError:
                st.error("❌ Serveur Node.js (Port 5000) introuvable.")

# --- INTERFACE "LIVE ANALYSIS" (Copie conforme de ton React) ---
else:
    # Header de page
    st.markdown("<h1 style='color: #1e293b; font-weight: bold; margin-bottom: 20px;'>Analyse en Direct</h1>", unsafe_allow_html=True)
    
    # Bouton Déconnexion discret
    col_header, col_logout = st.columns([8, 2])
    with col_logout:
        if st.button("Se déconnecter"):
            st.session_state['auth'] = False
            st.session_state['user_info'] = None
            st.rerun()

    # Initialisation de MediaPipe
    mp_pose = mp.solutions.pose
    mp_drawing = mp.solutions.drawing_utils
    pose = mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5)

    # Configuration des colonnes (Layout Max-W-7xl de ton React : 2/3 Vidéo, 1/3 Barre latérale)
    col_video, col_metrics = st.columns([2, 1])

    with col_video:
        # Configuration de l'exercice via un menu discret
        exercice = st.selectbox("Type d'Analyse", ["Flexion du bras", "Squat (Dos/Genoux)", "Ergonomie (Assis)"])
        seuil_alerte = st.slider("Seuil d'alerte (Degrés)", 0, 180, 90)
        
        # Le conteneur vidéo (Aspect ratio 16:9 géré par Streamlit)
        placeholder_video = st.empty()

    with col_metrics:
        st.markdown("<h2 style='color: #1e293b; font-size: 1.5rem; font-weight: 600; margin-bottom: 1rem;'>Métriques en Temps Réel</h2>", unsafe_allow_html=True)
        
        # Les emplacements (placeholders) HTML pour injecter le style premium React
        placeholder_html_angle = st.empty()
        placeholder_html_timer = st.empty()
        placeholder_html_precision = st.empty()

    # --- PIPELINE VIDÉO ---
    cap = cv2.VideoCapture(0)

    while cap.isOpened() and st.session_state['auth']:
        ret, frame = cap.read()
        if not ret:
            break

        # Miroir + conversion couleur
        frame = cv2.flip(frame, 1)
        image = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        image.flags.writeable = False
        results = pose.process(image)
        image.flags.writeable = True
        image = cv2.cvtColor(image, cv2.COLOR_RGB2BGR)

        # Variables par défaut pour l'interface
        angle = 0
        status_text = "Détection..."
        badge_color = "#64748b" # Slate gray par défaut
        precision_val = 100 # Précision de posture par défaut

        try:
            if results.pose_landmarks:
                landmarks = results.pose_landmarks.landmark
                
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
                    p1 = [landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].x, landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER.value].y]
                    p2 = [landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].x, landmarks[mp_pose.PoseLandmark.LEFT_HIP.value].y]
                    p3 = [landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].x, landmarks[mp_pose.PoseLandmark.LEFT_KNEE.value].y]
                    nom_angle = "Angle du Tronc"

                angle = int(calculer_angle(p1, p2, p3))

                # Calcul des statuts pour l'affichage des badges flottants (Style React)
                if exercice == "Ergonomie (Assis)":
                    if angle < 85 or angle > 110:
                        status_text, badge_color, precision_val = "⚠️ Posture Incorrecte", "#ef4444", 45
                    else:
                        status_text, badge_color, precision_val = "✅ Posture Correcte", "#00c853", 95
                else:
                    if angle > seuil_alerte:
                        status_text, badge_color, precision_val = "⚠️ Posture à Risque", "#ef4444", 30
                    else:
                        status_text, badge_color, precision_val = "✅ Mouvement Sécurisé", "#00c853", 98

                # Dessiner le squelette MediaPipe
                mp_drawing.draw_landmarks(image, results.pose_landmarks, mp_pose.POSE_CONNECTIONS)
        except Exception:
            pass

        # --- CALCUL DU CHRONO (SESSION TIME) ---
        elapsed_time = time.time() - st.session_state['start_time']
        timer_text = time.strftime("%H:%M:%S", time.gmtime(elapsed_time))

        # --- INCORPORATION DES BADGES FLOTTANTS DANS LE FLUX VIDÉO ---
        # On utilise OpenCV pour écrire directement sur l'image pour un rendu fluide
        cv2.rectangle(image, (15, 15), (260, 55), (0, 0, 0), -1) # Fond noir transparent pour l'état REC
        cv2.putText(image, f"REC - {timer_text}", (30, 42), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)

        # --- INJECTION DU CODE HTML DANS LA BARRE LATÉRALE ---
        # Carte Angle Actuel
        placeholder_html_angle.markdown(f"""
            <div class="metric-card metric-blue">
                <div class="metric-title"><i class="fa-solid fa-ruler text-blue"></i> Angle Actuel</div>
                <div class="metric-value text-blue">{angle}°</div>
            </div>
        """, unsafe_allow_html=True)

        # Carte Temps de Session
        placeholder_html_timer.markdown(f"""
            <div class="metric-card metric-green">
                <div class="metric-title"><i class="fa-solid fa-clock text-green"></i> Temps de Session</div>
                <div class="metric-value text-green">{timer_text}</div>
            </div>
        """, unsafe_allow_html=True)

        # Carte Précision de Posture avec sa barre de progression dynamique
        placeholder_html_precision.markdown(f"""
            <div class="metric-card metric-purple">
                <div class="metric-title"><i class="fa-solid fa-chart-line text-purple"></i> Précision de Posture</div>
                <div class="progress-bg" style="margin-top:1rem;">
                    <div class="progress-bar" style="width: {precision_val}%;"></div>
                </div>
                <div class="metric-value text-purple" style="font-size:2.5rem; margin-top:0;">{precision_val}%</div>
                <div style="color:{badge_color}; font-weight:bold; margin-top:0.5rem;">{status_text}</div>
            </div>
        """, unsafe_allow_html=True)

        # Affichage de l'image modifiée
        placeholder_video.image(image, channels="BGR", use_container_width=True)
        
        # Micro-pause pour alléger le processeur
        time.sleep(0.01)

    cap.release()