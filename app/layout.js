export const metadata = {
  title: 'متجري',
  description: 'متجر إلكتروني بسيط',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, fontFamily: 'Tahoma, Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
