import requests
import zipfile
import io
import os

def download_viewfinder_srtm(tile_name, output_dir):
    # Viewfinder Panoramas dem3 (90m)
    url = f"http://viewfinderpanoramas.org/dem3/{tile_name}.zip"
    
    print(f"Downloading SRTM data from Viewfinder ({tile_name})...")
    headers = {'User-Agent': 'Mozilla/5.0'}
    
    try:
        response = requests.get(url, headers=headers, timeout=60)
        if response.status_code == 200:
            print("Download successful. Unzipping...")
            with zipfile.ZipFile(io.BytesIO(response.content)) as z:
                # Extract only relevant files (N05E095.hgt)
                for file in z.namelist():
                    if "N05E095" in file:
                        z.extract(file, output_dir)
                        print(f"Extracted {file}")
            print(f"Success! Done.")
        else:
            print(f"Error: {response.status_code}")
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    download_viewfinder_srtm("B46", "data/elevation")
