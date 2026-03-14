import json
import urllib.request
import urllib.parse
import urllib.error
import sys
import os

def load_api_key():
    try:
        # Try to locate skillmp-apikey.json in obvious locations
        candidates = [
            "skillmp-apikey.json", # Current dir
            os.path.join("..", "..", "..", "..", "skillmp-apikey.json"), # Relative to script in .agent/skills/name/scripts
            os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "..", "skillmp-apikey.json") # Absolute relative
        ]
        
        key_path = None
        for c in candidates:
            if os.path.exists(c):
                key_path = c
                break
        
        if not key_path:
            # Fallback: search in typical project roots if we are deep
            # But let's just abort if not found
            print("Error: skillmp-apikey.json not found in project root.")
            sys.exit(1)
                
        with open(key_path, 'r') as f:
            data = json.load(f)
            return data.get("APIKEY")
    except Exception as e:
        print(f"Error loading API Key: {e}")
        sys.exit(1)

def search_skills(query, api_key):
    url = "https://skillsmp.com/api/v1/skills/ai-search"
    params = urllib.parse.urlencode({
        "q": query,
        "limit": 5
    })
    full_url = f"{url}?{params}"
    
    req = urllib.request.Request(full_url)
    req.add_header("Authorization", f"Bearer {api_key}")
    req.add_header("Content-Type", "application/json")
    req.add_header("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36")
    
    try:
        with urllib.request.urlopen(req) as response:
            if response.status != 200:
                print(f"Error: API returned status {response.status}")
                return
            
            data = json.loads(response.read().decode())
            
            print(f"# Search Results for: {query}\n")
            
            # Debug output
            # print(f"DEBUG: Data type: {type(data)}")
            # print(f"DEBUG: Data content: {str(data)[:500]}")

            items = []
            
            # Helper to find a list in a dict (shallow)
            def find_list(d):
                for k, v in d.items():
                    if isinstance(v, list):
                        return v
                return []

            if isinstance(data, list):
                items = data
            elif isinstance(data, dict):
                # Level 1 check
                if 'data' in data:
                    if isinstance(data['data'], list):
                        items = data['data']
                    elif isinstance(data['data'], dict):
                        # Level 2 check (e.g. data['data']['items'])
                        items = find_list(data['data'])
                elif 'skills' in data and isinstance(data['skills'], list):
                    items = data['skills']
                else:
                    items = find_list(data)
            
            # Debugging keys if still not found
            if not items and isinstance(data, dict):
                 print(f"DEBUG: Root Keys: {list(data.keys())}")
                 if 'data' in data and isinstance(data['data'], dict):
                     print(f"DEBUG: Data['data'] Keys: {list(data['data'].keys())}")
            
            if not items:
                print("No skills found or unknown format.")
                if isinstance(data, dict):
                    print(f"Data Keys: {list(data.keys())}")
                print(f"Response start: {str(data)[:200]}")
                return

            for i, item in enumerate(items):
                if isinstance(item, str):
                    print(f"## {item} (String Result)")
                    continue
                
                # Check for nested skill object (common in search results with scores)
                skill_obj = item.get('skill', item)
                if not isinstance(skill_obj, dict):
                    skill_obj = item # Fallback

                name = skill_obj.get('name', skill_obj.get('title', 'Unknown'))
                desc = skill_obj.get('description', skill_obj.get('summary', 'No description'))
                stars = skill_obj.get('stars', skill_obj.get('likes', 'N/A'))
                install_cmd = skill_obj.get('installCommand', skill_obj.get('command', None))
                
                # If name is still Unknown, maybe use filename
                if name == 'Unknown' and 'filename' in item:
                    name = item['filename']

                # Print raw JSON for the first result to debug
                if i == 0:
                    try:
                        print("\n--- RAW JSON START ---")
                        print(json.dumps(item, indent=2))
                        print("--- RAW JSON END ---\n")
                    except Exception as e:
                        print(f"Error printing raw JSON: {e}")

                print(f"## {name} (Stars: {stars})")
                print(f"{desc}\n")
                if install_cmd:
                    print(f"**Install:** `{install_cmd}`")
                
                print("-" * 30 + "\n")

    except urllib.error.HTTPError as e:
        print(f"HTTP Error: {e.code} - {e.reason}")
        # Try to print body for debugging
        try:
            print(e.read().decode())
        except:
            pass
    except urllib.error.URLError as e:
        print(f"Connection Error: {e.reason}")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python search_skills.py <query>")
        sys.exit(1)
        
    query = " ".join(sys.argv[1:])
    key = load_api_key()
    if not key:
        print("Error: API Key is empty in json file.")
        sys.exit(1)
        
    search_skills(query, key)
