import 'antd/dist/reset.css';
import './globals.css';

export const metadata = {
  title: 'Quiz 7 - Advanced Components',
  description: 'Modal, Tabs, Collapse, Message'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
