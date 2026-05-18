import time

class SeulamatGemmaAgent:
    def __init__(self, navigator):
        self.navigator = navigator
        self.user_name = "Agam"
        print(f"Gemma 4 Agent Initialized for {self.user_name}.")

    def generate_instruction(self, recommendation):
        """Simulasi LLM Generating Text based on Routing Data"""
        hub_name = recommendation['hub']['name']
        distance = recommendation['distance']
        elev = recommendation['hub']['min_elev']
        
        # Skenario Prompting Gemma:
        # "You are Seulamat AI. Give a calm, firm evacuation instruction in Indonesian/Acehnese."
        
        instruction = f"\n[GEMMA VOICE]: {self.user_name}, tetap tenang. Saya telah menemukan rute teraman."
        instruction += f"\nSegera bergerak ke arah {hub_name}."
        
        if elev >= 20:
            instruction += f"\nWilayah itu adalah perbukitan yang sangat aman dari jangkauan air."
        else:
            instruction += f"\nItu adalah gedung evakuasi vertikal terdekat. Kamu harus sampai dalam waktu cepat!"
            
        instruction += f"\nJarak tempuh sekitar {distance/1000:.1f} km. Saya akan terus memandu Anda langkah demi langkah."
        
        return instruction

    def handle_visual_obstacle(self, image_description):
        """Simulasi Multimodal: Gemma 'melihat' rintangan dan mengambil keputusan"""
        print(f"\n[ANALYZING IMAGE] User sent photo: {image_description}")
        
        # Logika Reasoning Gemma:
        if "rubble" in image_description.lower() or "blocked" in image_description.lower() or "flood" in image_description.lower():
            print("Gemma Reasoning: 'Jalan di depan terblokir secara fisik. Saya harus memerintahkan navigasi untuk memblokir ruas jalan ini.'")
            return True # Signal to recalculate
        return False

# Simulasi Integrasi End-to-End
if __name__ == "__main__":
    from routing_engine import SeulamatNavigator
    
    # 1. Setup Engine & Agent
    nav = SeulamatNavigator("data/osm/banda_aceh_roads.osm", "data/elevation/N05E095.hgt")
    agent = SeulamatGemmaAgent(nav)
    
    # 2. Trigger Bencana & Deteksi Lokasi
    current_pos = (5.553, 95.285) # Ulee Lheue
    print("\n--- GEMPA TERDETEKSI (SIMULASI) ---")
    
    # 3. Routing Engine merekomendasikan rute
    rec = nav.get_recommendation(*current_pos)
    
    # 4. Gemma memberikan instruksi suara
    voice_output = agent.generate_instruction(rec)
    print(voice_output)
    
    # 5. Skenario Multimodal: User melihat jalan runtuh
    time.sleep(1)
    print("\n--- SKENARIO: USER MELIHAT RINTANGAN ---")
    obs_desc = "Building rubble blocking the entire street"
    
    if agent.handle_visual_obstacle(obs_desc):
        print("[ACTION] Gemma memanggil recalculate_safe_route() dengan rintangan baru.")
        # Di aplikasi asli, koordinat rintangan diambil dari GPS saat foto diambil
        print("Gemma Voice: 'Saya mengerti, jalan di depan tidak bisa dilewati. Jangan panik, saya sedang mencari jalan tikus yang aman...'")
        new_rec = nav.get_recommendation(*current_pos) # Mencari rute lain
        print(f"Gemma Voice: 'Sekarang, belok kanan ke arah gang di depan Anda untuk menghindari reruntuhan.'")
