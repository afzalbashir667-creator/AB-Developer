import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
 metadataBase: new URL("https://ab-developer.vercel.app"),
 title: { default: "Afzal Bashir | AB Developer", template: "%s | AB Developer" },
 description: "Full-stack web and mobile app developer building responsive websites, applications, e-commerce experiences and practical digital solutions.",
 keywords: ["Afzal Bashir","AB Developer","Full-Stack Developer","Web Developer","Mobile App Developer","Next.js","React Native","Python","WordPress","E-commerce"],
 authors: [{name:"Afzal Bashir"}], creator:"Afzal Bashir",
 openGraph:{title:"Afzal Bashir | AB Developer",description:"Thoughtful digital products, from first idea to launch.",type:"website",locale:"en_US",siteName:"AB Developer"},
 twitter:{card:"summary_large_image",title:"Afzal Bashir | AB Developer",description:"Full-stack web and mobile app developer."},
 robots:{index:true,follow:true}
};
export const viewport: Viewport = { width:"device-width",initialScale:1,themeColor:"#0b1712" };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}