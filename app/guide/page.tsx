import Link from 'next/link';

export const metadata = {
  title: 'Guide · Trailer Vision',
  description: 'How to use Trailer Vision',
};

const wrap: React.CSSProperties = { minHeight: '100vh', background: '#000', color: '#e5e5e5', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' };
const bar: React.CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: '1px solid #202024' };
const iconBtn: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 6, border: '1px solid #2a2a2e', background: '#151517', color: '#a1a1aa', borderRadius: 10, padding: '8px 12px', fontSize: 13, textDecoration: 'none' };
const main: React.CSSProperties = { maxWidth: 680, margin: '0 auto', padding: '56px 24px' };

export default function Guide() {
  return (
    <div style={wrap}>
      <div style={bar}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: '#fff' }}>Trailer Vision</span>
        </div>
        <Link href="/" style={iconBtn}>Open app ↗</Link>
      </div>
      <main style={main}>
        <h1 style={{ fontSize: 34, fontWeight: 700, color: '#fff', margin: 0 }}>User Guide</h1>
        <p style={{ fontSize: 18, color: '#a1a1aa', marginTop: 10 }}>TikTok-style, trailer-first movie and TV discovery</p>

        <div style={{ marginTop: 28, fontSize: 15.5, lineHeight: 1.7, color: '#d4d4d8' }}>
          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>Getting started</h2>
          <p>Open the app and a trailer starts playing immediately. Watch it, then rate the title:</p>
          <ul style={{ margin: '12px 0 12px 24px' }}>
            <li style={{ margin: '6px 0' }}><strong>Red stars</strong> — you have seen this title (and how much you liked it)</li>
            <li style={{ margin: '6px 0' }}><strong>Blue stars</strong> — you haven&apos;t seen it but are interested</li>
            <li style={{ margin: '6px 0' }}><strong>Skip</strong> — not interested, move on</li>
          </ul>
          <p>The next trailer plays automatically. The model learns your preferences and serves better recommendations over time.</p>

          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>Channels</h2>
          <p>Channels act as independent &ldquo;taste islands.&rdquo; Each channel has its own learned preferences, so you can explore different moods or genres without mixing signals.</p>

          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>Filtering</h2>
          <p>Narrow your feed by genre, era, language, format (movie vs. TV), or streaming service — Netflix, Prime, Apple TV+, Disney+, HBO Max, Hulu, Paramount+, and Peacock are supported.</p>

          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>Hands-free mode</h2>
          <p>Toggle <strong>Auto</strong> so trailers play one after another without interaction. Combine with <strong>Fullscreen</strong> for a lean-back experience.</p>

          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>Search and Coming Soon</h2>
          <p>Use the search box to find a specific title and drop it into your queue. The <strong>Coming Soon</strong> channel pulls upcoming titles from TMDB so you can discover what&apos;s ahead.</p>

          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>Constellations graph</h2>
          <p>An embedded Constellations graph maps the cast, directors, and related films for the title you are watching — a visual way to explore connections and find your next pick.</p>

          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>Privacy</h2>
          <p>Everything lives in your browser — no accounts, no server database, no ads.</p>
        </div>

        <div style={{ marginTop: 36, paddingTop: 22, borderTop: '1px solid #202024', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20, fontSize: 14 }}>
          <Link href="/" style={{ background: '#f4f4f5', color: '#18181b', fontWeight: 600, borderRadius: 10, padding: '10px 18px', textDecoration: 'none' }}>Open Trailer Vision ↗</Link>
          <Link href="/about" style={{ color: '#a1a1aa', textDecoration: 'none' }}>About</Link>
        </div>
      </main>
    </div>
  );
}
