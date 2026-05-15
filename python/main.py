import streamlit as st

# --- CONFIGURATION DE LA PAGE ---
st.set_page_config(page_title="Posture Vision - M1 ISPM", layout="wide")

# --- LE CSS MAGIQUE POUR LE CENTRAGE RÉEL ---
st.markdown("""
    <style>
    /* 1. Fond de page */
    .stApp { 
        background-color: #f0f2f5; 
    }

    /* 2. FORCER LE CENTRAGE DE L'IMAGE (LOGO) */
    /* On cible le conteneur d'image spécifique de Streamlit */
    [data-testid="stImage"] {
        display: flex;
        justify-content: center;
        width: 100%;
        margin-bottom: 20px;
    }
    
    [data-testid="stImage"] img {
        display: block;
        margin-left: auto;
        margin-right: auto;
        border-radius: 10px;
    }

    /* 3. ALIGNEMENT PARFAIT DES CHAMPS (SANS DÉCALAGE) */
    /* On supprime l'espace réservé aux labels */
    label { 
        display: none !important; 
    }
    
    /* On centre le texte dans les inputs */
    .stTextInput > div > div > input {
        text-align: center;
        height: 50px;
        border-radius: 8px;
        border: 1px solid #dddfe2;
    }

    /* 4. LE BOUTON (STYLE PREMIUM) */
    .stButton > button {
        width: 100%;
        border-radius: 8px;
        background-color: #1877f2;
        color: white;
        font-weight: bold;
        height: 50px;
        border: none;
        font-size: 18px;
        margin-top: 10px;
    }

    .stButton > button:hover {
        background-color: #166fe5;
        color: white;
    }

    /* Centrage vertical du bloc complet */
    .block-container {
        padding-top: 10vh;
    }
    </style>
    """, unsafe_allow_html=True)

# --- INITIALISATION DE LA SESSION ---
if 'auth' not in st.session_state:
    st.session_state['auth'] = False

# --- ÉCRAN DE CONNEXION ---
if not st.session_state['auth']:
    # On utilise des colonnes vides sur les côtés pour "pousser" le contenu au milieu
    # Le ratio [1, 1, 1] signifie que la colonne du milieu fait 1/3 de la largeur
    _, center_col, _ = st.columns([1, 1, 1])

    with center_col:
        # L'image utilisera les règles CSS ci-dessus pour se centrer
        st.image("image/logo.jpg", width=200)
        
        st.markdown("<h2 style='text-align: center; color: #1c1e21; margin-top: -10px;'>Connexion</h2>", unsafe_allow_html=True)
        
        # Les labels sont cachés, donc l'ID et le PW sont parfaitement alignés
        user = st.text_input("Identifiant", placeholder="Nom d'utilisateur")
        pw = st.text_input("Mot de passe", type="password", placeholder="Mot de passe")
        
        if st.button("Se connecter"):
            if user == "admin" and pw == "ispm2026":
                st.session_state['auth'] = True
                st.rerun()
            else:
                st.error("Identifiants incorrects")

# --- PARTIE ANALYSE (APRÈS CONNEXION) ---
else:
    st.title("✅ Bienvenue sur Posture Vision")
    if st.sidebar.button("Se déconnecter"):
        st.session_state['auth'] = False
        st.rerun()