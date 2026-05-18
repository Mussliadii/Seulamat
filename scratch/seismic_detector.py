import time
import random

class SeismicDetector:
    def __init__(self, threshold=7.0):
        self.threshold = threshold
        self.is_active = False
        self.event_triggered = False

    def simulate_sensor_stream(self, duration_sec=5):
        print("Monitoring sensors for seismic activity...")
        start_time = time.time()
        
        while time.time() - start_time < duration_sec:
            # Simulate accelerometer reading (m/s^2)
            # Normal gravity is ~9.8, but we look for changes/shaking
            shaking_intensity = random.uniform(0, 10)
            
            if shaking_intensity > self.threshold:
                print(f"[ALERT] High vibration detected: {shaking_intensity:.2f} m/s^2")
                self.event_triggered = True
                return True
            
            time.sleep(0.5)
            
        print("No significant activity detected.")
        return False

if __name__ == "__main__":
    detector = SeismicDetector(threshold=8.5)
    if detector.simulate_sensor_stream():
        print("!!! SEULAMAT EMERGENCY MODE ACTIVATED !!!")
        print("Initiating Gemma 4 Local Reasoning...")
