import "./globals.css";
export const metadata = { title: "FinSight", description: "Understand every transaction." };
const theme = `try{if(localStorage.theme==="dark")document.documentElement.classList.add("dark")}catch{}`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" suppressHydrationWarning><body>
    <script dangerouslySetInnerHTML={{ __html: theme }} />{children}
  </body></html>);
}
