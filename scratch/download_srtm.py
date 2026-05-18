import requests
import zipfile
import io
import os

def download_srtm_data(tile_name, output_dir):
    # Working ArduPilot firmware mirror
    url = f"https://firmware.ardupilot.org/SRTM3/Eurasia/{tile_name}.hgt.zip"
    
    print(f"Downloading SRTM data for {tile_name}...")
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
    
    try:
        response = requests.get(url, headers=headers, timeout=60)
        if response.status_code == 200:
            print("Download successful. Unzipping...")
            with zipfile.ZipFile(io.BytesIO(response.content)) as z:
                z.extractall(output_dir)
            print(f"Success! Extracted to {output_dir}")
        else:
            print(f"Error: {response.status_code}")
            # Try ArduPilot mirror
            print("Trying mirror...")
            mirror_url = f"https://ardupilot.org/terrain/files/SRTM3/Eurasia/{tile_name}.hgt.zip"
            response = requests.get(mirror_url, headers=headers, timeout=60)
            if response.status_code == 200:
                with zipfile.ZipFile(io.BytesIO(response.content)) as z:
                    z.extractall(output_dir)
                print(f"Success! Extracted from mirror to {output_dir}")
            else:
                print(f"Mirror also failed: {response.status_code}")
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    download_srtm_data("N05E095", "data/elevation")
