import numpy as np
import xml.etree.ElementTree as ET
import struct

# Reuse the ElevationReader logic
class ElevationReader:
    def __init__(self, hgt_file):
        self.hgt_file = hgt_file
        self.size = 1201
        with open(self.hgt_file, 'rb') as f:
            self.data = np.fromfile(f, dtype='>i2', count=self.size*self.size).reshape((self.size, self.size))

    def get_elevation(self, lat, lon):
        lat_base = 5
        lon_base = 95
        row = int((lat_base + 1 - lat) * (self.size - 1))
        col = int((lon - lon_base) * (self.size - 1))
        if 0 <= row < self.size and 0 <= col < self.size:
            return self.data[row, col]
        return 0

def scan_safe_zones(osm_file, hgt_file):
    elev_reader = ElevationReader(hgt_file)
    tree = ET.parse(osm_file)
    root = tree.getroot()
    
    safe_nodes = []
    danger_nodes = []
    
    for node in root.findall('node'):
        lat = float(node.get('lat'))
        lon = float(node.get('lon'))
        elev = elev_reader.get_elevation(lat, lon)
        
        if elev >= 20:
            safe_nodes.append((lat, lon, elev))
        elif elev <= 3:
            danger_nodes.append((lat, lon, elev))
            
    print(f"Total nodes scanned: {len(root.findall('node'))}")
    print(f"Safe nodes (>= 20m): {len(safe_nodes)}")
    print(f"High-risk nodes (<= 3m): {len(danger_nodes)}")
    
    # Cluster some safe zones (average coordinates of high-elevation groups)
    # Simple logic: find top 5 areas with most high-elevation nodes
    if safe_nodes:
        # Sort by latitude and longitude to see spread
        safe_nodes.sort()
        print("\nSample Safe Areas (Elev >= 20m):")
        # Just show some representative coordinates
        for i in range(0, len(safe_nodes), len(safe_nodes)//5 if len(safe_nodes)>5 else 1):
            print(f" - Lat: {safe_nodes[i][0]:.4f}, Lon: {safe_nodes[i][1]:.4f}, Elevation: {safe_nodes[i][2]}m")

if __name__ == "__main__":
    scan_safe_zones("data/osm/banda_aceh_roads.osm", "data/elevation/N05E095.hgt")
