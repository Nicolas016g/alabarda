const GRAPH = "https://graph.instagram.com";
const REVALIDATE_SECONDS = 3600;

export type InstagramProfile = {
  followers: number;
  posts: number;
};

export async function getInstagramProfile(): Promise<InstagramProfile | null> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch(
      `${GRAPH}/me?fields=followers_count,media_count&access_token=${token}`,
      { next: { revalidate: REVALIDATE_SECONDS } },
    );
    if (!res.ok) return null;
    const me: { followers_count?: number; media_count?: number } =
      await res.json();
    if (me.followers_count === undefined || me.media_count === undefined) {
      return null;
    }
    return { followers: me.followers_count, posts: me.media_count };
  } catch {
    return null;
  }
}
