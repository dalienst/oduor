import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>
          Dalienst Oduor | Strategic Business Growth & Technology Consultant
        </title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta
          name="description"
          content="Dalienst Oduor offers strategic business consulting, digital transformation expertise, and technology solutions to drive growth, efficiency, and innovation. With a passion for impactful solutions, Dalienst provides guidance for businesses navigating modern challenges."
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
