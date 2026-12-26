// Create By https://t.me/TechMethod | @TribhujBhai
const API = "https://your-project.vercel.app";

const data = await (await fetch(`${API}/api/info?username=instagram`)).json();
console.log(data.data.username, data.data.followers_human, data.data.posts, data.data.videos);
console.log("latest video:", data.data.latest_video?.url);
console.log("video links:", data.data.video_links);

const videos = await (await fetch(`${API}/api/videos?username=instagram&limit=12`)).json();
console.log(videos.data.videos_total, videos.data.links);
