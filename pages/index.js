export default function Home() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem', textAlign: 'center' }}>
      <h1>Deploy Notif Test 🚀</h1>
      <p>Push to GitHub → Vercel deploys → Telegram notif</p>
      <p style={{ color: '#888', fontSize: '0.9rem' }}>Last deployed: {new Date().toISOString()}</p>
    </div>
  )
}
