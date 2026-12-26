<!-- Create By https://t.me/TechMethod | @TribhujBhai -->
# Instagram Information API

Public Instagram profile information by username — full name, biography, profile picture, followers, following, posts, **total video count**, verified/private status, **latest post / latest video / latest reel**, and recent posts, videos and reels with a link and detailed metadata for every item, as clean JSON.

Vercel Serverless (Node.js) + TypeScript. No sign-up, no API key. The root page `/` is the full developer guide with a live tester.

**Developer:** Tribhuj Bhai · **Channel:** https://t.me/TechMethod

## Base URL

```
https://your-project.vercel.app
```

Replace it with your deployed Vercel URL (or your custom domain). Every JSON response ends with a `developer` block at the bottom: `{"name":"Tech Method","telegram":"https://t.me/TechMethod","username":"@TribhujBhai"}`.

## Endpoints

| Endpoint | Description |
| --- | --- |
| `GET /` | Full developer guide + live tester |
| `GET /docs` | Same full developer guide |
| `GET /api` | Service info + endpoint list |
| `GET /api/health` | Health check |
| `GET /api/info?username=instagram` | Full public profile info + recent posts |
| `POST /api/info` | Same, JSON body `{"username":"instagram"}` |
| `GET /api/profile?username=instagram` | Alias of `/api/info` |
| `GET /api/posts?username=instagram&limit=12&type=all` | Recent posts with detailed metadata (`type`: `all`, `video`, `reel`, `image`, `carousel`) |
| `GET /api/videos?username=instagram&limit=12` | Total video count + recent videos, each with its link |
| `GET /api/reels?username=instagram&limit=12` | Recent reels, each with its reel link |
| `GET /api/latest?username=instagram` | Latest post, latest video and latest reel (+ their URLs) |
| `GET /api/video?url=https://www.instagram.com/reel/XXXX/` | One video/reel/post link info: caption, hashtags, likes, comments, views/plays, duration, direct `video_url`, thumbnail, size, date, owner, music (aliases `/api/media`, `/api/post`; POST body `{"url":"..."}` also works; bare shortcode accepted) |
| `GET /api/avatar?username=instagram` | Profile picture image |
| `GET /api/avatar?username=instagram&download=1` | Profile picture as download |

## Parameters

| Parameter | Where | Description |
| --- | --- | --- |
| `username` | query / JSON body | Instagram username. Also accepts `@name` or a full profile URL like `https://www.instagram.com/instagram/` |
| `limit` | query (`/api/posts`, `/api/videos`, `/api/reels`) | Items to return, 1–50, default 12 (anonymous mode is capped by what Instagram returns: latest 6 via embed, 12 via full data) |
| `type` | query (`/api/posts`) | `all` (default), `video`, `reel`, `image` or `carousel` |
| `cursor` | query (`/api/posts`, `/api/videos`, `/api/reels`) | Next-page cursor from `pagination.next_cursor`. Needs your own `sessionid` (see Pagination) |
| `download` | query (`/api/avatar`) | `1` = attachment download |
| `cookie` | query / JSON body | Optional: your own Instagram `sessionid` value, for full data when Instagram rate-limits the server |

## Examples

### cURL

```bash
curl "https://your-project.vercel.app/api/info?username=instagram"
curl "https://your-project.vercel.app/api/posts?username=nasa&limit=12&type=all"
curl "https://your-project.vercel.app/api/videos?username=instagram&limit=12"
curl "https://your-project.vercel.app/api/reels?username=instagram&limit=12"
curl "https://your-project.vercel.app/api/latest?username=instagram"
curl "https://your-project.vercel.app/api/video?url=https://www.instagram.com/reel/DhTF1cXBg-z/"
curl -L -o avatar.jpg "https://your-project.vercel.app/api/avatar?username=instagram&download=1"
```

### JavaScript

```js
const API = "https://your-project.vercel.app";
const data = await (await fetch(`${API}/api/info?username=instagram`)).json();
console.log(data.data.username, data.data.followers_human, data.data.posts, data.data.videos);
console.log("latest video:", data.data.latest_video?.url);
console.log("video links:", data.data.video_links);
```

### Python

```python
import requests

API = "https://your-project.vercel.app"
data = requests.get(f"{API}/api/info", params={"username": "instagram"}, timeout=30).json()
profile = data["data"]
print(profile["username"], profile["full_name"], profile["followers"], profile["posts"], profile["videos"])
print("latest video:", (profile["latest_video"] or {}).get("url"))
print("video links:", profile["video_links"])
```

Ready-made examples are in the `examples/` folder (`browser.js`, `server.py`, `curl.sh`).

## Response format

Success:

```json
{
  "ok": true,
  "data": {
    "id": "25025320",
    "username": "instagram",
    "full_name": "Instagram",
    "biography": "...",
    "external_url": "https://...",
    "profile_pic_url": "https://scontent...jpg",
    "profile_pic_url_hd": "https://scontent...jpg",
    "is_private": false,
    "is_verified": true,
    "is_business": true,
    "category": "...",
    "followers": 684070356,
    "following": 0,
    "posts": 8692,
    "videos": 1236,
    "videos_total": 1236,
    "highlights": 0,
    "has_public_story": false,
    "pronouns": [],
    "profile_url": "https://www.instagram.com/instagram/",
    "source": "web_profile_info",
    "recent_posts": [
      {
        "id": "4058613352006815667",
        "shortcode": "DhTF1cXBg-z",
        "url": "https://www.instagram.com/p/DhTF1cXBg-z/",
        "post_url": "https://www.instagram.com/p/DhTF1cXBg-z/",
        "reel_url": "https://www.instagram.com/reel/DhTF1cXBg-z/",
        "type": "GraphVideo",
        "media_type": "video",
        "product_type": null,
        "is_video": true,
        "is_reel": true,
        "caption": "...",
        "hashtags": ["..."],
        "mentions": ["..."],
        "likes": 0,
        "comments": 0,
        "commenters": 0,
        "views": null,
        "plays": null,
        "video_url": null,
        "video_duration": null,
        "display_url": "https://scontent...jpg",
        "thumbnail_url": "https://scontent...jpg",
        "width": 720,
        "height": 1280,
        "aspect_ratio": 0.5625,
        "taken_at": 0,
        "taken_at_iso": "2026-12-27T00:00:00.000Z",
        "location": null,
        "coauthors": [],
        "is_paid_partnership": false,
        "is_pinned": false,
        "children": [],
        "children_count": 0
      }
    ],
    "recent_videos": [ "...same shape, videos only..." ],
    "recent_reels": [ "...same shape, reels only..." ],
    "latest_post": { "...": "newest item" },
    "latest_video": { "...": "newest video" },
    "latest_reel": { "...": "newest reel" },
    "post_links": ["https://www.instagram.com/p/.../"],
    "video_links": ["https://www.instagram.com/reel/.../"],
    "reel_links": ["https://www.instagram.com/reel/.../"],
    "pagination": { "has_next": null, "next_cursor": null, "source": "embed", "note": "..." },
    "followers_human": "684.07M",
    "following_human": "0",
    "posts_human": "8.7K",
    "videos_human": "1.2K",
    "avatar_url": "https://your-project.vercel.app/api/avatar?username=instagram"
  }
}
```

Error:

```json
{ "ok": false, "error": { "message": "Missing or invalid username. Example: /api/info?username=instagram", "status": 400 } }
```

### Field notes

- `source` tells where the data came from: `web_profile_info` = full data (biography, following, external URL, category, HD picture); `embed` = basic public data (name, followers, posts, verified, picture, recent posts) used automatically as fallback.
- Fields that Instagram does not return in the current mode are `null` — the shape never changes.
- `videos` / `videos_total` is the account's **total video count** (all timeline videos/reels), not just the returned page.
- `recent_posts` returns up to 12 latest public posts (6 in embed fallback). `recent_videos` / `recent_reels` are the video/reel items inside that page, `latest_post` / `latest_video` / `latest_reel` the newest of each, and `post_links` / `video_links` / `reel_links` are plain link lists. Every item also has `url`, `post_url` and (for videos) `reel_url`.
- Every post/video/reel item carries detailed metadata when Instagram returns it: `media_type`, `product_type`, `is_reel`, caption, `hashtags`, `mentions`, likes, comments, `commenters`, `views`/`plays`, `video_url`, `video_duration`, thumbnail + `display_resources`, width/height/`aspect_ratio`, `taken_at` + `taken_at_iso`, `location`, `coauthors`, paid-partnership/affiliate/pinned flags, and carousel `children` (each child with its own type, image/video URL and size). Fields Instagram does not return in the current mode are `null`.
- `is_reel` is exact when `product_type` is present (`clips`); in embed fallback it is detected from a vertical video shape, which is how reels appear there.
- Private accounts return profile basics only, with no posts.

## Pagination

Anonymous requests get the latest page only — Instagram requires login for timeline pagination, so there is no anonymous next page. With your own `sessionid` (Worker secret `SESSIONID`, or `?cookie=` per request):

```bash
curl "$API/api/videos?username=instagram&limit=12"
curl "$API/api/videos?username=instagram&limit=12&cursor=<next_cursor_from_previous_response>"
```

`/api/posts`, `/api/videos` and `/api/reels` all accept `cursor` (alias `max_id`) and return `pagination: { has_next, next_cursor, source, note }`. With a session, videos/reels come from Instagram's clips feed (falling back to scanning feed pages), so you can page through far more than the latest 6–12. Passing a `cursor` without a session returns HTTP 401 with an explanation instead of silently repeating page 1.
- Profile picture URLs are Instagram CDN links and expire after some time; fetch fresh info when you need a new link, or use `/api/avatar`.

## How it works

1. First it asks Instagram's public `web_profile_info` endpoint for the username — this gives the full profile.
2. If Instagram rate-limits the server IP (HTTP 429 is common on datacenter IPs), it automatically falls back to the public profile embed page, which still returns name, followers, posts, verified status, profile picture and recent posts.
3. If you set your own `sessionid` (Worker secret `SESSIONID`, or `?cookie=` per request), the full-data path works reliably. Use your own account only.

## Limits

- **Public data only.** Private account posts, stories, followers/following lists, emails and phone numbers are not available and are not bypassed.
- **Rate limits:** Instagram may throttle the Worker IP. The embed fallback keeps basic info working; a `SESSIONID` secret gives full data.
- **Latest video depth:** anonymously, `latest_video` is the newest video inside the latest posts page. If that page has no video, it is `null` with a note — with a `SESSIONID`, `/api/latest` and `/api/videos` search deeper pages automatically.
- **No caching** is done by the API itself — every request fetches fresh data. Add your own cache if you call it heavily.
- Vercel plan limits (function duration, bandwidth) apply as usual; `vercel.json` sets `maxDuration: 60` for the API function.

## Errors

| Status | Meaning |
| --- | --- |
| 400 | Missing or invalid username |
| 401 | `cursor` pagination used without a `sessionid` |
| 404 | User not found / route not found / no profile picture |
| 502 | Instagram could not be reached or is rate-limiting this server |

## Run locally

```bash
npm install
npx vercel dev
```

Then open `http://localhost:3000/` (full developer guide) or call `http://localhost:3000/api/info?username=instagram`.

Typecheck:

```bash
npm run typecheck
```

## Deploy to Vercel

Option 1, dashboard: import this project (or its GitHub repo) in Vercel. Framework Preset: **Other**. No build command or output directory needed; `vercel.json` routes every path to the `api/index.ts` serverless function.

Option 2, CLI:

```bash
npm install
npx vercel --prod
```

Optional, for full data and pagination: add environment variable `SESSIONID` in Vercel Project Settings → Environment Variables, with your own Instagram `sessionid` cookie value, then redeploy.

Custom domain: Vercel Project → Settings → Domains.

## Project layout

```
instagram-info-api/
  api/
    index.ts       Vercel serverless entry (routes every path to src/index.ts)
  src/
    index.ts       routes
    instagram.ts   profile fetching (web_profile_info + embed fallback)
    pages.ts       landing + docs pages
    http.ts        JSON/CORS helpers
  examples/
    browser.js
    server.py
    curl.sh
  vercel.json      rewrites + function maxDuration
  .env.example     SESSIONID placeholder
  package.json
  tsconfig.json
  README.md
  example-response.json   real saved /api/info response (instagram)
```

## Verified

Tested 2026-12-27 with public profiles (`instagram`, `nasa`, `cristiano`): profile info, followers/posts counts, total video count, latest video, per-video/reel links, detailed post metadata, verified status and profile picture returned correctly; invalid username and cursor-without-session return clean errors. A real saved response is in `example-response.json`.
