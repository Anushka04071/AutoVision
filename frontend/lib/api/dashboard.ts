const API = "http://127.0.0.1:8000";

export async function getDashboardData() {
  const res = await fetch(`${API}/dashboard-data`, {
    cache: "no-store",
  });

  return res.json();
}

export const VIDEO_FEED = `${API}/video_feed`;