# Create By https://t.me/TechMethod | @TribhujBhai
import requests

API = "https://your-project.vercel.app"

data = requests.get(f"{API}/api/info", params={"username": "instagram"}, timeout=30).json()
profile = data["data"]
print(profile["username"], profile["full_name"], profile["followers"], profile["posts"], profile["videos"])
print("latest video:", (profile["latest_video"] or {}).get("url"))
print("video links:", profile["video_links"])

videos = requests.get(f"{API}/api/videos", params={"username": "instagram", "limit": 12}, timeout=30).json()
print(videos["data"]["videos_total"], videos["data"]["links"])
