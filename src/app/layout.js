
import Navbar from "@/Components/Navbar";
// import "../styles/global.css";
import Sidebar from "@/Components/Sidebar";
















import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/global.css'
import { ClerkProvider } from "@clerk/nextjs";
import BottomNavbar from "@/Components/BottomNavbar";





export default function RootLayout({ children }) {
  return (
    <ClerkProvider>

      <html lang="en" >
        <head>
          <link rel="stylesheet"
            href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" />
            <link rel="stylesheet" href="syles/bootstrap.min.css" />
        </head>
        <body
          className={`min-h-screen flex bg-black text-white    antialiased`}
        >
          {/* <Sidebar/> */}
          <main className=" min-h-screen flex-1 p-2">
            <div className="w-full  text-center  md:px-8 lg:px-16  xl:px-32 2xl:px-64">
              <Navbar />
            </div>
            <div className="w-full  text-center  md:px-8 lg:px-16  xl:px-32 2xl:px-64">
              {children}
            </div>
            <BottomNavbar/>
          </main>
        </body>
      </html>
    </ClerkProvider>
  );
}
