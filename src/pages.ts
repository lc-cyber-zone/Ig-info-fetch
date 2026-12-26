// Create By https://t.me/TechMethod | @TribhujBhai
const CSS = `
*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,sans-serif;background:#fdf7fb;color:#2a1730}
.wrap{max-width:860px;margin:0 auto;padding:40px 18px 70px}
.badge{display:inline-block;background:#fde8f3;color:#c13584;padding:6px 12px;border-radius:999px;font-size:13px;font-weight:700}
h1{font-size:clamp(32px,6vw,52px);line-height:1.05;margin:16px 0 10px}
h1 span{background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);-webkit-background-clip:text;background-clip:text;color:transparent}
p{color:#6b5a72;line-height:1.65}
.card{background:#fff;border:1px solid #f3e0ee;border-radius:20px;padding:22px;margin-top:24px;box-shadow:0 12px 34px rgba(193,53,132,.08)}
input{width:100%;padding:15px 16px;border:1px solid #eecfe2;border-radius:13px;font-size:15px;outline:none}
input:focus{border-color:#c13584;box-shadow:0 0 0 4px #fde8f3}
.row{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}
button,a.btn{border:0;cursor:pointer;text-decoration:none;padding:13px 20px;border-radius:13px;font-weight:800;font-size:15px}
.primary{background:linear-gradient(45deg,#e6683c,#dc2743,#bc1888);color:#fff}.ghost{background:#fde8f3;color:#8a1c5c}
code{background:#2a1730;color:#ffd7ec;padding:2px 7px;border-radius:7px;word-break:break-all}
pre{background:#2a1730;color:#ffd7ec;padding:16px;border-radius:14px;overflow:auto;font-size:13px;line-height:1.6}
table{width:100%;border-collapse:collapse}td,th{padding:11px 8px;border-bottom:1px solid #f7e6f1;text-align:left;vertical-align:top}
#out{white-space:pre-wrap;word-break:break-word}
footer{margin-top:34px;color:#9a8296;font-size:14px}
`;


function guideHtml(origin: string): string {
  return `
<section class="card"><h2>Developer Guide</h2>
<p>Base URL: <code>${origin}</code> · No sign-up, no API key. Every JSON response ends with a <code>developer</code> block: Tech Method, <a href="https://t.me/TechMethod">https://t.me/TechMethod</a>, @TribhujBhai.</p>
<h3>Endpoints</h3><table>
<tr><th>Endpoint</th><th>Description</th></tr>
<tr><td><code>GET /</code></td><td>This full developer guide + live tester</td></tr>
<tr><td><code>GET /docs</code></td><td>Same developer guide</td></tr>
<tr><td><code>GET /api</code></td><td>Service info + endpoint list</td></tr>
<tr><td><code>GET /api/health</code></td><td>Health check</td></tr>
<tr><td><code>GET /api/info?username=instagram</code></td><td>Full public profile info + recent posts, total videos, latest video/reel and links</td></tr>
<tr><td><code>POST /api/info</code></td><td>Same, JSON body <code>{"username":"instagram"}</code></td></tr>
<tr><td><code>GET /api/profile?username=instagram</code></td><td>Alias of /api/info</td></tr>
<tr><td><code>GET /api/posts?username=instagram&amp;limit=12&amp;type=all</code></td><td>Recent posts with full metadata. <code>type</code>: all, video, reel, image, carousel</td></tr>
<tr><td><code>GET /api/videos?username=instagram&amp;limit=12</code></td><td>Total video count + recent videos, each with its link</td></tr>
<tr><td><code>GET /api/reels?username=instagram&amp;limit=12</code></td><td>Recent reels, each with its reel link</td></tr>
<tr><td><code>GET /api/latest?username=instagram</code></td><td>Latest post, latest video and latest reel (+ URLs)</td></tr>
<tr><td><code>GET /api/video?url=https://www.instagram.com/reel/XXXX/</code></td><td>One video/reel/post link: caption, hashtags, mentions, likes, comments, views/plays, duration, direct <code>video_url</code>, thumbnail, size, date, location, owner, music. Aliases <code>/api/media</code>, <code>/api/post</code>; POST <code>{"url":"..."}</code> and bare shortcode also work</td></tr>
<tr><td><code>GET /api/avatar?username=instagram</code></td><td>Profile picture image (add <code>&amp;download=1</code> to download)</td></tr>
</table></section>
<section class="card"><h2>Parameters</h2><table>
<tr><th>Parameter</th><th>Description</th></tr>
<tr><td><code>username</code></td><td>Query or JSON body. Also accepts <code>@name</code> or a full profile URL</td></tr>
<tr><td><code>url</code></td><td>For /api/video: reel/post/TV link or bare shortcode</td></tr>
<tr><td><code>limit</code></td><td>1-50, default 12 (anonymous mode returns only what Instagram gives: latest 6 via embed, 12 via full data)</td></tr>
<tr><td><code>type</code></td><td>For /api/posts: all, video, reel, image, carousel</td></tr>
<tr><td><code>cursor</code></td><td>Next page: pass <code>pagination.next_cursor</code> back as <code>?cursor=</code>. Needs your own sessionid</td></tr>
<tr><td><code>cookie</code></td><td>Optional: your own Instagram <code>sessionid</code> value for full data + pagination. On Vercel you can set env <code>SESSIONID</code> instead</td></tr>
<tr><td><code>download</code></td><td><code>1</code> on /api/avatar = attachment download</td></tr>
</table></section>
<section class="card"><h2>Examples</h2>
<p>cURL</p><pre>curl "${origin}/api/info?username=instagram"
curl "${origin}/api/videos?username=instagram&amp;limit=12"
curl "${origin}/api/video?url=https://www.instagram.com/reel/DhTF1cXBg-z/"
curl -X POST "${origin}/api/info" -H "content-type: application/json" -d '{"username":"instagram"}'</pre>
<p>JavaScript</p><pre>const res = await fetch("${origin}/api/info?username=instagram");
const json = await res.json();
console.log(json.data.followers, json.data.latest_video?.url);</pre>
<p>Python</p><pre>import requests
data = requests.get("${origin}/api/info", params={"username": "instagram"}).json()["data"]
print(data["followers"], data["videos"], data["latest_video"])</pre>
</section>
<section class="card"><h2>Response</h2>
<pre>{
  "ok": true,
  "data": {
    "username": "instagram",
    "full_name": "Instagram",
    "followers": 684070356,
    "posts": 8692,
    "videos": 1236,
    "latest_video": { "shortcode": "...", "url": "https://www.instagram.com/reel/.../" },
    "video_links": ["https://www.instagram.com/reel/.../"],
    "is_verified": true,
    "profile_pic_url": "https://scontent...jpg",
    "recent_posts": [ { "shortcode": "...", "url": "https://www.instagram.com/p/.../" } ]
  },
  "developer": {
    "name": "Tech Method",
    "telegram": "https://t.me/TechMethod",
    "username": "@TribhujBhai"
  }
}</pre>
<p>Errors use the same shape: <code>{"ok":false,"error":{"message":"...","status":400},"developer":{...}}</code></p>
</section>
<section class="card"><h2>Notes, limits &amp; errors</h2>
<p>Public data only: private accounts return basic profile fields, not their posts. Anonymous requests use Instagram embed fallback when the full endpoint rate-limits (biography/following/video_url may be null then); setting your own <code>SESSIONID</code> on Vercel gives full data and pagination. Pagination without a session returns HTTP 401 instead of repeating page 1.</p>
<table><tr><th>Status</th><th>Meaning</th></tr>
<tr><td>400</td><td>Missing or invalid username / video link</td></tr>
<tr><td>401</td><td>Cursor pagination used without a sessionid</td></tr>
<tr><td>404</td><td>User, route or profile picture not found</td></tr>
<tr><td>502</td><td>Instagram could not be reached or is rate-limiting this server</td></tr></table>
</section>
<section class="card"><h2>Deploy on Vercel</h2>
<pre>npm install
npx vercel --prod</pre>
<p>Or import this project in the Vercel dashboard (Framework: Other, no build command needed). Optional environment variable: <code>SESSIONID</code> = your own Instagram sessionid cookie value. Local: <code>npx vercel dev</code>.</p>
</section>`;
}

export function landingPage(origin: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Instagram Information API — Public Profile Info by Username</title><style>${CSS}</style></head>
<body><main class="wrap">
<span class="badge">✦ Instagram Information API · Version 1.3.0</span>
<h1>Any public Instagram profile,<br><span>one clean API.</span></h1>
<p>Give a username and get full name, biography, profile picture, followers, following, posts, total videos, verified/private status, latest video and every recent post/reel link as JSON. No sign-up, no API key.</p>
<section class="card">
<input id="user" placeholder="instagram" autocomplete="off">
<div class="row">
<button class="primary" onclick="go()">Get Profile Info</button>
<a class="btn ghost" href="/docs">Developer Docs</a>
</div>
<pre id="out">GET ${origin}/api/info?username=instagram</pre>
</section>
${guideHtml(origin)}
<footer>Developed by Tribhuj Bhai · <a href="https://t.me/TechMethod">Tech Method</a> · @TribhujBhai</footer>
</main><script>
async function go(){
  var u=document.getElementById('user').value.trim()||'instagram';
  var out=document.getElementById('out');out.textContent='Loading...';
  try{
    var r=await fetch('/api/info?username='+encodeURIComponent(u));
    out.textContent=JSON.stringify(await r.json(),null,2);
  }catch(e){out.textContent=String(e)}
}
</script></body></html>`;
}

export function docsPage(origin: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Instagram Information API — Developer Guide</title><style>${CSS}</style></head>
<body><main class="wrap">
<span class="badge">✦ Developer Guide · Version 1.3.0</span>
<h1>Instagram Information <span>API</span></h1>
<p>Public profile information by username, plus video/reel link information.</p>
${guideHtml(origin)}
<footer>Developed by Tribhuj Bhai · <a href="https://t.me/TechMethod">Tech Method</a> · @TribhujBhai</footer>
</main></body></html>`;
}
