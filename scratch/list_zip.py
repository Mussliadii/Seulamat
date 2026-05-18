import requests
import zipfile
import io

def list_zip_contents(tile_name):
    url = f"http://viewfinderpanoramas.org/dem3/{tile_name}.zip"
    print(f"Listing contents of {url}...")
    headers = {'User-Agent': 'Mozilla/5.0'}
    
    try:
        response = requests.get(url, headers=headers, timeout=60)
        if response.status_code == 200:
            with zipfile.ZipFile(io.BytesIO(response.content)) as z:
                print("Files in zip:")
                for name in z.namelist():
                    print(f" - {name}")
        else:
            print(f"Error: {response.status_code}")
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    list_zip_contents("O46")
