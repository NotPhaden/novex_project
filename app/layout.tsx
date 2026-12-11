import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "NOVEX | FiveM Staff Panel",
 description: "NOVEX — interfață premium pentru administrarea echipei FiveM.",
 icons: { icon: "/novex-mark.png", shortcut: "/novex-mark.png", apple: "/novex-mark.png" },
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="ro"><body>{children}</body></html>;
}
