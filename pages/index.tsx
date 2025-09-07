
export default function Home() {
  return (
    <main style={{ minHeight: '100vh', backgroundColor: 'white', color: '#1f2937', fontFamily: 'serif' }}>
      <section style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.875rem', color: '#4b5563' }}>SAVE THE DATE</h1>
        <h2 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#be123c', marginTop: '1rem' }}>
          We are getting married!
        </h2>
        <p style={{ marginTop: '1.5rem', fontSize: '1.25rem', fontWeight: '300' }}>
          Ian Belfield Alexander & Lars Trygve
        </p>
        <p style={{ fontSize: '1rem', color: '#4b5563', marginTop: '0.5rem' }}>Edinburgh, Scotland</p>
        <p style={{ fontSize: '1rem', color: '#4b5563' }}>1 & 2 September 2026</p>
        <p style={{ marginTop: '1rem', fontSize: '0.875rem', fontStyle: 'italic', color: '#6b7280' }}>
          Invitation to follow
        </p>
      </section>

      <section style={{ backgroundColor: '#fecdd3', textAlign: 'center', padding: '2.5rem 1rem' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '600', letterSpacing: '0.05em' }}>EDI</div>
        <div style={{ fontSize: '1.25rem', marginTop: '0.25rem' }}>1 & 2</div>
        <div style={{ fontSize: '1.25rem' }}>09/26</div>
        <div style={{ marginTop: '1rem', fontSize: '1.875rem' }}>I & LT</div>
      </section>
    </main>
  );
}
