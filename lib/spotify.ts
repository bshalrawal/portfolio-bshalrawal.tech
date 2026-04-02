const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID!;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET!;
const REFRESH_TOKEN = process.env.SPOTIFY_REFRESH_TOKEN!;

const TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token';
const NOW_PLAYING_ENDPOINT = 'https://api.spotify.com/v1/me/player/currently-playing';
const RECENTLY_PLAYED_ENDPOINT = 'https://api.spotify.com/v1/me/player/recently-played?limit=1';

async function getAccessToken() {
    const basic = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');
    const res = await fetch(TOKEN_ENDPOINT, {
        method: 'POST',
        headers: {
            Authorization: `Basic ${basic}`,
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
            grant_type: 'refresh_token',
            refresh_token: REFRESH_TOKEN,
        }),
        cache: 'no-store',
    });
    return res.json();
}

export async function getNowPlaying() {
    const { access_token } = await getAccessToken();

    const res = await fetch(NOW_PLAYING_ENDPOINT, {
        headers: { Authorization: `Bearer ${access_token}` },
        cache: 'no-store',
    });

    // 204 = nothing playing, 404 = no active device
    if (res.status === 204 || res.status > 400) {
        // Fall back to recently played
        const recentRes = await fetch(RECENTLY_PLAYED_ENDPOINT, {
            headers: { Authorization: `Bearer ${access_token}` },
            cache: 'no-store',
        });
        if (!recentRes.ok) return { isPlaying: false };
        const recent = await recentRes.json();
        const track = recent.items?.[0]?.track;
        if (!track) return { isPlaying: false };
        return {
            isPlaying: false,
            title: track.name,
            artist: track.artists.map((a: { name: string }) => a.name).join(', '),
            album: track.album.name,
            albumArt: track.album.images[0]?.url ?? null,
            songUrl: track.external_urls.spotify,
            progress: 0,
            duration: track.duration_ms,
        };
    }

    const song = await res.json();
    if (!song || !song.item) return { isPlaying: false };

    return {
        isPlaying: song.is_playing,
        title: song.item.name,
        artist: song.item.artists.map((a: { name: string }) => a.name).join(', '),
        album: song.item.album.name,
        albumArt: song.item.album.images[0]?.url ?? null,
        songUrl: song.item.external_urls.spotify,
        progress: song.progress_ms,
        duration: song.item.duration_ms,
    };
}
