export const metadata = {
  title: 'Verve Advisory ATS',
  description: 'Corporate Hiring Platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
