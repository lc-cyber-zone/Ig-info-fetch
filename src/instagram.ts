// Create By https://t.me/TechMethod | @TribhujBhai
export interface Env {
  SESSIONID?: string;
}

export interface MediaChild {
  id: string | null;
  shortcode: string | null;
  type: string | null;
  media_type: "image" | "video" | "carousel" | null;
  is_video: boolean;
  display_url: string | null;
  video_url: string | null;
  width: number | null;
  height: number | null;
}

export interface Post {
  id: string | null;
  shortcode: string | null;
  url: string | null;
  post_url: string | null;
  reel_url: string | null;
  type: string | null;
  media_type: "image" | "video" | "carousel" | null;
  product_type: string | null;
  is_video: boolean;
  is_reel: boolean;
  caption: string | null;
  hashtags: string[];
  mentions: string[];
  likes: number | null;
  comments: number | null;
  commenters: number | null;
  views: number | null;
  plays: number | null;
  video_url: string | null;
  video_duration: number | null;
  display_url: string | null;
  thumbnail_url: string | null;
  display_resources: { src: string; width: number | null; height: number | null }[];
  width: number | null;
  height: number | null;
  aspect_ratio: number | null;
  taken_at: number | null;
  taken_at_iso: string | null;
  location: { id: string | null; name: string | null; slug: string | null; url: string | null } | null;
  coauthors: { id: string | null; username: string; is_verified: boolean; profile_pic_url: string | null; profile_url: string }[];
  is_paid_partnership: boolean;
  is_affiliate: boolean;
  is_pinned: boolean;
  accessibility_caption: string | null;
  children: MediaChild[];
  children_count: number;
  owner: { id: string | null; username: string | null } | null;
}

export interface Pagination {
  has_next: boolean | null;
  next_cursor: string | null;
  source: string;
  note: string | null;
}

export interface Profile {
  id: string | null;
  username: string;
  full_name: string | null;
  biography: string | null;
  external_url: string | null;
  profile_pic_url: string | null;
  profile_pic_url_hd: string | null;
  is_private: boolean | null;
  is_verified: boolean;
  is_business: boolean | null;
  category: string | null;
  followers: number | null;
  following: number | null;
  posts: number | null;
  videos: number | null;
  videos_total: number | null;
  highlights: number | null;
  has_public_story: boolean | null;
  pronouns: string[];
  profile_url: string;
  reels_url: string;
  source: "web_profile_info" | "embed";
  recent_posts: Post[];
  recent_videos: Post[];
  recent_reels: Post[];
  latest_post: Post | null;
  latest_video: Post | null;
  latest_reel: Post | null;
  post_links: string[];
  video_links: string[];
  reel_links: string[];
  pagination: Pagination;
}

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const IG_APP_ID = "936619743392459";

export function normalizeUsername(input: string): string | null {
  let s = (input || "").trim();
  if (!s) return null;
  const urlMatch = s.match(/instagram\.com\/([A-Za-z0-9._]+)/i);
  if (urlMatch) s = urlMatch[1];
  s = s.replace(/^@/, "").replace(/\/.*$/, "").trim().toLowerCase();
  if (!/^[a-z0-9._]{1,30}$/.test(s)) return null;
  if (["p", "reel", "reels", "stories", "explore", "accounts", "direct", "tv"].includes(s)) return null;
  return s;
}

function headers(sessionid?: string): Record<string, string> {
  const h: Record<string, string> = {
    "user-agent": UA,
    "x-ig-app-id": IG_APP_ID,
    "x-requested-with": "XMLHttpRequest",
    accept: "*/*",
    "accept-language": "en-US,en;q=0.9",
    referer: "https://www.instagram.com/",
  };
  if (sessionid) h.cookie = `sessionid=${sessionid}`;
  return h;
}

function num(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function tags(caption: string | null, re: RegExp): string[] {
  if (!caption) return [];
  return [...new Set([...caption.matchAll(re)].map((m) => m[1]))];
}

function mediaTypeOf(m: any, isVideo: boolean): Post["media_type"] {
  if (m?.media_type === 8 || m?.__typename === "GraphSidecar" || m?.product_type === "carousel_container") return "carousel";
  if (m?.media_type === 2 || isVideo) return "video";
  if (m?.media_type === 1 || m?.__typename === "GraphImage") return "image";
  return isVideo ? "video" : "image";
}

function normalizeChild(c: any): MediaChild {
  const isVideo = !!(c?.is_video || c?.media_type === 2 || c?.video_versions?.length);
  const shortcode = c?.shortcode ?? c?.code ?? null;
  return {
    id: c?.id ? String(c.id) : c?.pk ? String(c.pk) : null,
    shortcode,
    type: c?.__typename ?? null,
    media_type: mediaTypeOf(c, isVideo),
    is_video: isVideo,
    display_url: c?.display_url ?? c?.image_versions2?.candidates?.[0]?.url ?? null,
    video_url: c?.video_url ?? c?.video_versions?.[0]?.url ?? null,
    width: num(c?.dimensions?.width ?? c?.original_width),
    height: num(c?.dimensions?.height ?? c?.original_height),
  };
}

export function normalizePost(m: any): Post {
  const caption =
    m?.edge_media_to_caption?.edges?.[0]?.node?.text ?? m?.caption?.text ?? (typeof m?.caption === "string" ? m.caption : null);
  const shortcode = m?.shortcode ?? m?.code ?? null;
  const width = num(m?.dimensions?.width ?? m?.original_width);
  const height = num(m?.dimensions?.height ?? m?.original_height);
  const productType: string | null = m?.product_type ?? null;
  const isVideo = !!(m?.is_video || m?.media_type === 2 || m?.video_versions?.length || m?.video_url);
  const isReel =
    isVideo &&
    (productType === "clips" ||
      productType === "reel" ||
      (!productType && width !== null && height !== null && height >= width * 1.2));
  const takenAt = num(m?.taken_at_timestamp ?? m?.taken_at);
  const childEdges = m?.edge_sidecar_to_children?.edges ?? [];
  const childrenRaw = childEdges.length ? childEdges.map((e: any) => e.node) : (m?.carousel_media ?? []);
  const children = (Array.isArray(childrenRaw) ? childrenRaw : []).map(normalizeChild);
  const loc = m?.location ?? null;
  const coauthorsRaw = Array.isArray(m?.coauthor_producers) ? m.coauthor_producers : [];
  return {
    id: m?.id ? String(m.id) : m?.pk ? String(m.pk) : null,
    shortcode,
    url: shortcode ? `https://www.instagram.com/${isReel ? "reel" : "p"}/${shortcode}/` : null,
    post_url: shortcode ? `https://www.instagram.com/p/${shortcode}/` : null,
    reel_url: shortcode && isVideo ? `https://www.instagram.com/reel/${shortcode}/` : null,
    type: m?.__typename ?? (isVideo ? "GraphVideo" : children.length ? "GraphSidecar" : "GraphImage"),
    media_type: mediaTypeOf(m, isVideo),
    product_type: productType,
    is_video: isVideo,
    is_reel: isReel,
    caption,
    hashtags: tags(caption, /#([\p{L}\p{N}_]+)/gu),
    mentions: tags(caption, /@([A-Za-z0-9._]+)/g),
    likes: num(m?.edge_liked_by?.count ?? m?.edge_media_preview_like?.count ?? m?.like_count),
    comments: num(m?.edge_media_to_comment?.count ?? m?.comment_count),
    commenters: num(m?.commenter_count),
    views: num(m?.video_view_count ?? m?.view_count ?? m?.ig_play_count),
    plays: num(m?.play_count ?? m?.ig_play_count ?? m?.video_play_count),
    video_url: m?.video_url ?? m?.video_versions?.[0]?.url ?? null,
    video_duration: num(m?.video_duration),
    display_url: m?.display_url ?? m?.image_versions2?.candidates?.[0]?.url ?? null,
    thumbnail_url: m?.thumbnail_src ?? m?.display_url ?? m?.image_versions2?.candidates?.[0]?.url ?? null,
    display_resources: (Array.isArray(m?.display_resources) ? m.display_resources : [])
      .filter((r: any) => r?.src)
      .map((r: any) => ({ src: r.src, width: num(r.config_width), height: num(r.config_height) })),
    width,
    height,
    aspect_ratio: width && height ? Math.round((width / height) * 10000) / 10000 : null,
    taken_at: takenAt,
    taken_at_iso: takenAt ? new Date(takenAt * 1000).toISOString() : null,
    location: loc
      ? {
          id: loc.id ? String(loc.id) : loc.pk ? String(loc.pk) : null,
          name: loc.name ?? null,
          slug: loc.slug ?? null,
          url: loc.id || loc.pk ? `https://www.instagram.com/explore/locations/${loc.id ?? loc.pk}/${loc.slug ?? ""}` : null,
        }
      : null,
    coauthors: coauthorsRaw
      .filter((c: any) => c?.username)
      .map((c: any) => ({
        id: c.id ? String(c.id) : null,
        username: c.username,
        is_verified: !!c.is_verified,
        profile_pic_url: c.profile_pic_url ?? null,
        profile_url: `https://www.instagram.com/${c.username}/`,
      })),
    is_paid_partnership: !!m?.is_paid_partnership,
    is_affiliate: !!m?.is_affiliate,
    is_pinned: Array.isArray(m?.pinned_for_users) && m.pinned_for_users.length > 0,
    accessibility_caption: m?.accessibility_caption ?? null,
    children,
    children_count: children.length,
    owner: m?.owner || m?.user ? { id: (m.owner ?? m.user)?.id ? String((m.owner ?? m.user).id) : (m.owner ?? m.user)?.pk ? String((m.owner ?? m.user).pk) : null, username: (m.owner ?? m.user)?.username ?? null } : null,
  };
}

function withMedia(base: Omit<Profile, "recent_videos" | "recent_reels" | "latest_post" | "latest_video" | "latest_reel" | "post_links" | "video_links" | "reel_links" | "videos_total" | "reels_url">): Profile {
  const posts = base.recent_posts;
  const videos = posts.filter((p) => p.is_video);
  const reels = posts.filter((p) => p.is_reel);
  const byDate = (a: Post, b: Post) => (b.taken_at ?? 0) - (a.taken_at ?? 0);
  return {
    ...base,
    videos_total: base.videos,
    reels_url: `https://www.instagram.com/${base.username}/reels/`,
    recent_videos: videos,
    recent_reels: reels,
    latest_post: [...posts].sort(byDate)[0] ?? null,
    latest_video: [...videos].sort(byDate)[0] ?? null,
    latest_reel: [...reels].sort(byDate)[0] ?? null,
    post_links: posts.map((p) => p.post_url).filter((x): x is string => !!x),
    video_links: videos.map((p) => p.url).filter((x): x is string => !!x),
    reel_links: reels.map((p) => p.reel_url).filter((x): x is string => !!x),
  };
}

async function fromWebProfileInfo(username: string, sessionid?: string): Promise<Profile | null> {
  const res = await fetch(
    `https://www.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(username)}`,
    { headers: headers(sessionid) },
  );
  if (res.status === 404) throw Object.assign(new Error("User not found"), { status: 404 });
  if (!res.ok) return null;
  const data: any = await res.json().catch(() => null);
  const u = data?.data?.user;
  if (!u?.username) return null;
  const timeline = u.edge_owner_to_timeline_media ?? {};
  const edges = timeline.edges ?? [];
  const pageInfo = timeline.page_info ?? {};
  return withMedia({
    id: u.id ? String(u.id) : null,
    username: u.username,
    full_name: u.full_name || null,
    biography: u.biography || null,
    external_url: u.external_url || null,
    profile_pic_url: u.profile_pic_url || null,
    profile_pic_url_hd: u.profile_pic_url_hd || u.profile_pic_url || null,
    is_private: typeof u.is_private === "boolean" ? u.is_private : null,
    is_verified: !!u.is_verified,
    is_business: typeof u.is_business_account === "boolean" ? u.is_business_account : null,
    category: u.category_name || null,
    followers: num(u.edge_followed_by?.count),
    following: num(u.edge_follow?.count),
    posts: num(timeline.count),
    videos: num(
      u.edge_owner_to_timeline_video_media?.count ??
        u.edge_felix_video_timeline?.count ??
        edges[0]?.node?.owner?.edge_owner_to_timeline_video_media?.count,
    ),
    highlights: num(u.highlight_reel_count),
    has_public_story: null,
    pronouns: Array.isArray(u.pronouns) ? u.pronouns : [],
    profile_url: `https://www.instagram.com/${u.username}/`,
    source: "web_profile_info",
    recent_posts: edges.map((e: any) => normalizePost(e.node)).slice(0, 12),
    pagination: {
      has_next: typeof pageInfo.has_next_page === "boolean" ? pageInfo.has_next_page : null,
      next_cursor: pageInfo.end_cursor ?? null,
      source: "web_profile_info",
      note: "Use this cursor as ?cursor= on /api/posts, /api/videos or /api/reels. Loading the next page needs your own SESSIONID (Instagram requires login for timeline pagination).",
    },
  });
}

function extractContext(html: string): any | null {
  const key = '"contextJSON":';
  const i = html.indexOf(key);
  if (i < 0) return null;
  let j = i + key.length;
  while (j < html.length && html[j] !== '"') j++;
  let k = j + 1;
  while (k < html.length) {
    if (html[k] === "\\") k += 2;
    else if (html[k] === '"') break;
    else k++;
  }
  try {
    const raw = JSON.parse(html.slice(j, k + 1));
    const parsed = JSON.parse(raw);
    return parsed?.context ?? parsed;
  } catch {
    return null;
  }
}

async function fromEmbed(username: string, sessionid?: string): Promise<Profile | null> {
  const res = await fetch(`https://www.instagram.com/${encodeURIComponent(username)}/embed/`, {
    headers: { "user-agent": "Mozilla/5.0", "accept-language": "en-US,en;q=0.9", ...(sessionid ? { cookie: `sessionid=${sessionid}` } : {}) },
  });
  if (!res.ok) return null;
  const ctx = extractContext(await res.text());
  if (!ctx?.username || ctx.username.toLowerCase() !== username) return null;
  const media = Array.isArray(ctx.graphql_media) ? ctx.graphql_media : [];
  const posts = media.map((m: any) => normalizePost(m.shortcode_media ?? m)).slice(0, 12);
  const owner = (media[0]?.shortcode_media ?? media[0])?.owner ?? {};
  return withMedia({
    id: ctx.owner_id ? String(ctx.owner_id) : null,
    username: ctx.username,
    full_name: ctx.full_name || null,
    biography: ctx.biography || null,
    external_url: null,
    profile_pic_url: ctx.profile_pic_url || null,
    profile_pic_url_hd: ctx.profile_pic_url || null,
    is_private: typeof ctx.is_private === "boolean" ? ctx.is_private : null,
    is_verified: !!(ctx.is_verified ?? ctx.verified),
    is_business: null,
    category: null,
    followers: num(ctx.followers_count),
    following: num(ctx.following_count),
    posts: num(ctx.posts_count ?? owner.edge_owner_to_timeline_media?.count),
    videos: num(owner.edge_owner_to_timeline_video_media?.count),
    highlights: null,
    has_public_story: typeof ctx.has_public_story === "boolean" ? ctx.has_public_story : null,
    pronouns: Array.isArray(ctx.pronouns) ? ctx.pronouns : [],
    profile_url: `https://www.instagram.com/${ctx.username}/`,
    source: "embed",
    recent_posts: posts,
    pagination: {
      has_next: null,
      next_cursor: null,
      source: "embed",
      note: "Embed fallback returns the latest posts only (no cursor). Set your own SESSIONID secret (or pass ?cookie=...) to paginate with ?cursor= on /api/posts, /api/videos and /api/reels.",
    },
  });
}

export async function getProfile(username: string, sessionid?: string): Promise<Profile> {
  let firstError: unknown = null;
  try {
    const full = await fromWebProfileInfo(username, sessionid);
    if (full) return full;
  } catch (e: any) {
    if (e?.status === 404) throw e;
    firstError = e;
  }
  const basic = await fromEmbed(username, sessionid).catch((e) => {
    firstError = firstError ?? e;
    return null;
  });
  if (basic) return basic;
  throw Object.assign(
    new Error(
      "Profile could not be loaded. The username may not exist, or Instagram is rate-limiting this server. Set a SESSIONID secret for full data.",
    ),
    { status: 502, detail: firstError ? String((firstError as Error).message ?? firstError) : undefined },
  );
}

export interface MediaPage {
  items: Post[];
  pagination: Pagination;
}

async function feedPage(userId: string, sessionid: string, count: number, cursor?: string): Promise<MediaPage | null> {
  const qs = new URLSearchParams({ count: String(count) });
  if (cursor) qs.set("max_id", cursor);
  const res = await fetch(`https://i.instagram.com/api/v1/feed/user/${encodeURIComponent(userId)}/?${qs}`, {
    headers: headers(sessionid),
  }).catch(() => null);
  if (!res?.ok) return null;
  const data: any = await res.json().catch(() => null);
  if (!Array.isArray(data?.items)) return null;
  return {
    items: data.items.map(normalizePost),
    pagination: {
      has_next: typeof data.more_available === "boolean" ? data.more_available : !!data.next_max_id,
      next_cursor: data.next_max_id ? String(data.next_max_id) : null,
      source: "feed",
      note: null,
    },
  };
}

async function clipsPage(userId: string, sessionid: string, count: number, cursor?: string): Promise<MediaPage | null> {
  const body = new URLSearchParams({
    target_user_id: userId,
    page_size: String(count),
    include_feed_video: "true",
  });
  if (cursor) body.set("max_id", cursor);
  const res = await fetch("https://i.instagram.com/api/v1/clips/user/", {
    method: "POST",
    headers: { ...headers(sessionid), "content-type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  }).catch(() => null);
  if (!res?.ok) return null;
  const data: any = await res.json().catch(() => null);
  const raw = data?.items ?? data?.clips ?? null;
  if (!Array.isArray(raw)) return null;
  const items = raw.map((it: any) => normalizePost(it?.media ?? it)).filter((p: Post) => p.shortcode);
  if (!items.length) return null;
  const next = data?.paging_info?.max_id ?? data?.next_max_id ?? null;
  return {
    items,
    pagination: {
      has_next: typeof data?.paging_info?.more_available === "boolean" ? data.paging_info.more_available : !!next,
      next_cursor: next ? String(next) : null,
      source: "clips",
      note: null,
    },
  };
}

export async function getMediaPage(
  profile: Profile,
  kind: "all" | "video" | "reel" | "image" | "carousel",
  limit: number,
  cursor: string | undefined,
  sessionid?: string,
): Promise<MediaPage> {
  const matches = (p: Post) =>
    kind === "all" ? true : kind === "video" ? p.is_video : kind === "reel" ? p.is_reel : p.media_type === kind;
  if (sessionid && profile.id) {
    if (kind === "video" || kind === "reel") {
      const clips = await clipsPage(profile.id, sessionid, Math.max(limit, 12), cursor);
      if (clips) return { items: clips.items.filter(matches).slice(0, limit), pagination: clips.pagination };
    }
    let pageCursor = cursor;
    const collected: Post[] = [];
    let pagination: Pagination | null = null;
    for (let page = 0; page < 5; page++) {
      const feed = await feedPage(profile.id, sessionid, 33, pageCursor);
      if (!feed) break;
      pagination = feed.pagination;
      collected.push(...feed.items.filter(matches));
      if (collected.length >= limit || !feed.pagination.has_next || !feed.pagination.next_cursor) break;
      pageCursor = feed.pagination.next_cursor;
    }
    if (pagination && collected.length) return { items: collected.slice(0, limit), pagination };
    if (pagination && cursor) return { items: [], pagination };
  }
  if (cursor && !sessionid) {
    throw Object.assign(
      new Error("Pagination needs your own Instagram sessionid. Set the SESSIONID secret or pass ?cookie=<sessionid>, then retry with the same cursor."),
      { status: 401 },
    );
  }
  return {
    items: profile.recent_posts.filter(matches).slice(0, limit),
    pagination: profile.pagination,
  };
}

export interface MediaInfo {
  input_url: string;
  shortcode: string;
  source: string;
  owner_detail: any;
  music: any;
  video: Post;
  post: Post;
}

export function parseMediaUrl(input: string): { shortcode: string; kind: string } | null {
  const s = (input || "").trim();
  if (!s) return null;
  const m = s.match(/instagram\.com\/(?:[^/?#]+\/)?(p|reel|reels|tv)\/([A-Za-z0-9_-]+)/i);
  if (m) return { kind: m[1].toLowerCase(), shortcode: m[2] };
  if (/^[A-Za-z0-9_-]{5,30}$/.test(s)) return { kind: "p", shortcode: s };
  return null;
}

function extractFullContext(html: string): any | null {
  const key = '"contextJSON":';
  const i = html.indexOf(key);
  if (i < 0) return null;
  let j = i + key.length;
  while (j < html.length && html[j] !== '"') j++;
  let k = j + 1;
  while (k < html.length) {
    if (html[k] === "\\") k += 2;
    else if (html[k] === '"') break;
    else k++;
  }
  try { return JSON.parse(JSON.parse(html.slice(j, k + 1))); } catch { return null; }
}

export async function getMediaByUrl(input: string, sessionid?: string): Promise<MediaInfo> {
  const parsed = parseMediaUrl(input);
  if (!parsed) throw Object.assign(new Error("Missing or invalid Instagram video/post link. Example: /api/video?url=https://www.instagram.com/reel/XXXX/"), { status: 400 });
  const { shortcode } = parsed;
  const res = await fetch(`https://www.instagram.com/p/${encodeURIComponent(shortcode)}/embed/`, {
    headers: { "user-agent": "Mozilla/5.0", "accept-language": "en-US,en;q=0.9", ...(sessionid ? { cookie: `sessionid=${sessionid}` } : {}) },
  }).catch(() => null);
  if (res?.ok) {
    const full = extractFullContext(await res.text());
    const media = full?.gql_data?.shortcode_media ?? full?.context?.shortcode_media ?? null;
    if (media?.shortcode) {
      const post = normalizePost(media);
      const o = media.owner ?? {};
      return {
        input_url: input, shortcode, source: "embed",
        owner_detail: o.username ? { id: o.id ? String(o.id) : null, username: o.username, full_name: o.full_name ?? null, is_verified: !!o.is_verified, is_private: typeof o.is_private === "boolean" ? o.is_private : null, profile_pic_url: o.profile_pic_url ?? null, followers: num(o.edge_followed_by?.count), profile_url: `https://www.instagram.com/${o.username}/` } : null,
        music: media.clips_music_attribution_info ?? null,
        video: post, post,
      };
    }
  }
  throw Object.assign(new Error("Video/post could not be loaded. It may be private, deleted, or Instagram is rate-limiting this server. Set a SESSIONID secret and retry."), { status: 502 });
}
