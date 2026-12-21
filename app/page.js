import Link from 'next/link';

export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #2563eb, #1e40af)',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: '20px',
      boxSizing: 'border-box',
    }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>🛍️ متجري</h1>
      <p style={{ fontSize: '24px', marginBottom: '30px' }}>أفضل المنتجات بأسعار رائعة</p>
      <Link href="/products" style={{
        background: 'white',
        color: '#2563eb',
        padding: '15px 30px',
        borderRadius: '8px',
        fontSize: '18px',
        fontWeight: 'bold',
        textDecoration: 'none',
      }}>
        ابدأ التسوق
      </Link>
    </main>
  );
}
