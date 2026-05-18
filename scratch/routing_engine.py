import numpy as np
import networkx as nx
import xml.etree.ElementTree as ET
import math

def haversine(lat1, lon1, lat2, lon2):
    R = 6371000  # Earth radius in meters
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlambda = math.radians(lon2 - lon1)
    a = math.sin(dphi / 2)**2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2)**2
    return 2 * R * math.atan2(math.sqrt(a), math.sqrt(1 - a))
import struct

class ElevationReader:
    def __init__(self, hgt_file):
        self.hgt_file = hgt_file
        # SRTM3 is 1201x1201
        self.size = 1201
        self.data = self._load_hgt()

    def _load_hgt(self):
        with open(self.hgt_file, 'rb') as f:
            # Big-endian 16-bit signed integers
            data = np.fromfile(f, dtype='>i2', count=self.size*self.size)
            return data.reshape((self.size, self.size))

    def get_elevation(self, lat, lon):
        # N05E095 covers 5N-6N and 95E-96E
        # Calculate row and col
        lat_base = 5
        lon_base = 95
        
        row = int((lat_base + 1 - lat) * (self.size - 1))
        col = int((lon - lon_base) * (self.size - 1))
        
        if 0 <= row < self.size and 0 <= col < self.size:
            return self.data[row, col]
        return 0

def parse_osm(osm_file, elevation_reader):
    tree = ET.parse(osm_file)
    root = tree.getroot()
    
    G = nx.Graph()
    nodes = {}
    
    # Parse Nodes
    for node in root.findall('node'):
        node_id = node.get('id')
        lat = float(node.get('lat'))
        lon = float(node.get('lon'))
        elev = elevation_reader.get_elevation(lat, lon)
        nodes[node_id] = {'lat': lat, 'lon': lon, 'elev': elev}
        G.add_node(node_id, **nodes[node_id])
    
    # Parse Ways (Highways)
    for way in root.findall('way'):
        highway = False
        for tag in way.findall('tag'):
            if tag.get('k') == 'highway':
                highway = True
                break
        
        if highway:
            nd_refs = [nd.get('ref') for nd in way.findall('nd')]
            for i in range(len(nd_refs) - 1):
                u, v = nd_refs[i], nd_refs[i+1]
                if u in nodes and v in nodes:
                    dist = haversine(nodes[u]['lat'], nodes[u]['lon'], 
                                     nodes[v]['lat'], nodes[v]['lon'])
                    G.add_edge(u, v, weight=dist)
    
    return G

def calculate_safe_route(G, source_node, target_node):
    # Custom weight function for A* or Dijkstra
    def safety_weight(u, v, d):
        dist = d['weight']
        elev_v = G.nodes[v]['elev']
        lat_v = G.nodes[v]['lat']
        
        # Risk factor 1: Elevation
        if elev_v < 5:
            risk = 10.0
        elif elev_v < 15:
            risk = 3.0
        else:
            risk = 1.0
            
        # Risk factor 2: Coastline Proximity (North of Banda Aceh)
        # Avoid roads too close to the sea (lat > 5.57)
        if lat_v > 5.565:
            risk += (lat_v - 5.565) * 1000 
            
        return dist * risk

    try:
        path = nx.shortest_path(G, source=source_node, target=target_node, weight=safety_weight)
        return path
    except nx.NetworkXNoPath:
        return None

def find_nearest_node(G, target_lat, target_lon):
    min_dist = float('inf')
    nearest = None
    for node, data in G.nodes(data=True):
        dist = haversine(target_lat, target_lon, data['lat'], data['lon'])
        if dist < min_dist:
            min_dist = dist
            nearest = node
    return nearest

class SeulamatNavigator:
    def __init__(self, osm_path, hgt_path):
        print("Initializing Seulamat Offline Engine...")
        self.elev_reader = ElevationReader(hgt_path)
        self.G = parse_osm(osm_path, self.elev_reader)
        
        # Define Safe Hubs with their coordinates
        self.safe_hubs = [
            {"name": "Mata Ie (Bukit Selatan)", "pos": (5.495, 95.310), "min_elev": 20},
            {"name": "Darussalam / USK (Inland)", "pos": (5.570, 95.370), "min_elev": 15},
            {"name": "Ulee Kareng (Area Aman)", "pos": (5.550, 95.350), "min_elev": 10},
            {"name": "Gedung Evakuasi Lambung", "pos": (5.556, 95.312), "min_elev": 5}
        ]

    def get_recommendation(self, user_lat, user_lon):
        start_node = find_nearest_node(self.G, user_lat, user_lon)
        start_elev = self.G.nodes[start_node]['elev']
        
        print(f"\n[LOCATING] User at ({user_lat}, {user_lon}) | Elev: {start_elev}m")
        
        results = []
        for hub in self.safe_hubs:
            target_node = find_nearest_node(self.G, *hub['pos'])
            path = calculate_safe_route(self.G, start_node, target_node)
            
            if path:
                # Calculate simple distance
                total_dist = 0
                for i in range(len(path)-1):
                    u, v = path[i], path[i+1]
                    total_dist += self.G.edges[u, v]['weight']
                
                results.append({
                    "hub": hub,
                    "distance": total_dist,
                    "path": path
                })
        
        # Sort by distance (simplification for fastest)
        results.sort(key=lambda x: x['distance'])
        
        if results:
            best = results[0]
            print(f"[RECOMMENDED] Hub: {best['hub']['name']}")
            print(f"Estimation: {best['distance']/1.4:.1f} seconds to safety (walking 5km/h)")
            print(f"Safety Level: {'SECURE' if best['hub']['min_elev'] >= 20 else 'REFUGE'}")
            return best
        return None

if __name__ == "__main__":
    hgt_path = "data/elevation/N05E095.hgt"
    osm_path = "data/osm/banda_aceh_roads.osm"
    
    nav = SeulamatNavigator(osm_path, hgt_path)
    
    # Simulation for 3 different users
    test_locations = [
        {"name": "Turis di Ulee Lheue", "pos": (5.553, 95.285)},
        {"name": "Warga di Masjid Raya", "pos": (5.551, 95.317)},
        {"name": "Mahasiswa di Syiah Kuala", "pos": (5.590, 95.365)}
    ]
    
    for user in test_locations:
        print(f"\n>>> SCENARIO: {user['name']}")
        nav.get_recommendation(*user['pos'])
