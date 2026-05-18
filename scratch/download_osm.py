import requests
import os

def download_osm_data(bbox, output_file):
    overpass_url = "https://overpass.kumi.systems/api/interpreter"
    overpass_query = f"""
    [out:xml][timeout:300];
    (
      way["highway"]({bbox});
      node(w);
    );
    out body;
    >;
    out skel qt;
    """
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
    }
    
    print(f"Downloading OSM data for bbox {bbox}...")
    response = requests.get(overpass_url, params={'data': overpass_query}, headers=headers)
    
    if response.status_code == 200:
        with open(output_file, 'wb') as f:
            f.write(response.content)
        print(f"Success! Saved to {output_file}")
    else:
        print(f"Error: {response.status_code}")
        print(response.text)

# Bounding box for Banda Aceh (South, West, North, East)
# Approximate values:
bbox = "5.4746,95.2754,5.6146,95.4254"
output_path = "data/osm/banda_aceh_roads.osm"

if __name__ == "__main__":
    download_osm_data(bbox, output_path)
