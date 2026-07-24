import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = { title: 'FlowAgent', description: 'Policy-controlled onchain fund operations' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi"><body>{children}</body></html>; }
