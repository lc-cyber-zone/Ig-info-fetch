# Create By https://t.me/TechMethod | @TribhujBhai
API="https://your-project.vercel.app"

curl "$API/api/info?username=instagram"
curl "$API/api/posts?username=nasa&limit=12&type=all"
curl "$API/api/videos?username=instagram&limit=12"
curl "$API/api/reels?username=instagram&limit=12"
curl "$API/api/latest?username=instagram"
curl -L -o avatar.jpg "$API/api/avatar?username=instagram&download=1"
