import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className={`${geistSans.className} ${geistMono.className} scroll-container`} style={{ backgroundColor: 'var(--background)' }}>
        {/* Pinterest-style Navigation */}
        <nav className="mainnav">
          <div className="flex items-center justify-between w-full px-3 sm:px-6">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <Image src="/logo.png" alt="logo" width={48} height={48} className="rounded-full sm:w-16 sm:h-16" />
                <span className="ml-2 sm:ml-3 text-xl sm:text-3xl font-bold" style={{ color: 'var(--primary)' }}>Idea-Board</span>
              </Link>
            </div>
            
            {/* Search Bar - Center */}
            <div className="search-container hidden sm:block">
              <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search for ideas" 
              />
            </div>
            
            {/* Login Button - Right with moderate gap */}
            <div className="flex items-center">
              <Link href="/auth/login" className="btn-primary text-sm sm:text-base px-3 sm:px-6 py-2 sm:py-3">Log in</Link>
            </div>
          </div>
      </nav>

      {/* Full Page Scroll Sections */}
      <main className="relative">
        {/* Section 1: Hero with Pinterest-style overlay */}
        <section className="scroll-section relative overflow-hidden">
          {/* Background Image Grid - Masonry Style */}
          <div className="absolute inset-0 p-2 sm:p-4 z-0">
            <div className="h-full grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-3">
              {/* Column 1 */}
              <div className="space-y-2 sm:space-y-3">
                <div className="bg-gradient-to-br from-pink-200 to-purple-300 rounded-lg h-24 sm:h-32"></div>
                <div className="bg-gradient-to-br from-blue-200 to-cyan-300 rounded-lg h-36 sm:h-48"></div>
                <div className="bg-gradient-to-br from-green-200 to-emerald-300 rounded-lg h-32 sm:h-40"></div>
                <div className="bg-gradient-to-br from-yellow-200 to-orange-300 rounded-lg h-28 sm:h-36"></div>
                <div className="bg-gradient-to-br from-red-200 to-pink-300 rounded-lg h-36 sm:h-44"></div>
              </div>
              
              {/* Column 2 */}
              <div className="space-y-2 sm:space-y-3">
                <div className="bg-gradient-to-br from-indigo-200 to-purple-300 rounded-lg h-36 sm:h-44"></div>
                <div className="bg-gradient-to-br from-teal-200 to-blue-300 rounded-lg h-28 sm:h-36"></div>
                <div className="bg-gradient-to-br from-rose-200 to-pink-300 rounded-lg h-40 sm:h-52"></div>
                <div className="bg-gradient-to-br from-amber-200 to-yellow-300 rounded-lg h-32 sm:h-40"></div>
                <div className="bg-gradient-to-br from-violet-200 to-purple-300 rounded-lg h-24 sm:h-32"></div>
              </div>
              
              {/* Column 3 */}
              <div className="space-y-2 sm:space-y-3">
                <div className="bg-gradient-to-br from-slate-200 to-gray-300 rounded-lg h-32 sm:h-40"></div>
                <div className="bg-gradient-to-br from-emerald-200 to-teal-300 rounded-lg h-28 sm:h-36"></div>
                <div className="bg-gradient-to-br from-orange-200 to-red-300 rounded-lg h-36 sm:h-48"></div>
                <div className="bg-gradient-to-br from-cyan-200 to-blue-300 rounded-lg h-36 sm:h-44"></div>
                <div className="bg-gradient-to-br from-lime-200 to-green-300 rounded-lg h-32 sm:h-40"></div>
              </div>
              
              {/* Column 4 */}
              <div className="space-y-2 sm:space-y-3">
                <div className="bg-gradient-to-br from-fuchsia-200 to-pink-300 rounded-lg h-28 sm:h-36"></div>
                <div className="bg-gradient-to-br from-purple-200 to-indigo-300 rounded-lg h-40 sm:h-52"></div>
                <div className="bg-gradient-to-br from-blue-200 to-teal-300 rounded-lg h-24 sm:h-32"></div>
                <div className="bg-gradient-to-br from-green-200 to-lime-300 rounded-lg h-36 sm:h-48"></div>
                <div className="bg-gradient-to-br from-yellow-200 to-amber-300 rounded-lg h-32 sm:h-40"></div>
              </div>
              
              {/* Column 5 - Hidden on small screens */}
              <div className="hidden sm:block space-y-2 sm:space-y-3">
                <div className="bg-gradient-to-br from-red-200 to-orange-300 rounded-lg h-36 sm:h-48"></div>
                <div className="bg-gradient-to-br from-pink-200 to-rose-300 rounded-lg h-24 sm:h-32"></div>
                <div className="bg-gradient-to-br from-indigo-200 to-blue-300 rounded-lg h-36 sm:h-44"></div>
                <div className="bg-gradient-to-br from-teal-200 to-emerald-300 rounded-lg h-28 sm:h-36"></div>
                <div className="bg-gradient-to-br from-violet-200 to-purple-300 rounded-lg h-40 sm:h-52"></div>
              </div>
              
              {/* Column 6 - Hidden on small screens */}
              <div className="hidden lg:block space-y-2 sm:space-y-3">
                <div className="bg-gradient-to-br from-gray-200 to-slate-300 rounded-lg h-32 sm:h-40"></div>
                <div className="bg-gradient-to-br from-cyan-200 to-blue-300 rounded-lg h-28 sm:h-36"></div>
                <div className="bg-gradient-to-br from-lime-200 to-green-300 rounded-lg h-36 sm:h-48"></div>
                <div className="bg-gradient-to-br from-amber-200 to-yellow-300 rounded-lg h-24 sm:h-32"></div>
                <div className="bg-gradient-to-br from-rose-200 to-pink-300 rounded-lg h-36 sm:h-44"></div>
              </div>
            </div>
          </div>
          
          
          {/* Central Call to Action */}
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="text-center max-w-2xl mx-auto px-4 sm:px-8">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8" style={{ color: 'var(--primary)' }}>
                Get your ideas
              </h1>
              <div className="flex gap-4 justify-center">
                <Link href="/auth/register" className="btn-accent text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4">Get started</Link>
              </div>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--primary)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* Section 2: Pinterest-style Layout */}
        <section className="scroll-section relative overflow-hidden">
          <div className="absolute inset-0 flex z-0">
            {/* Left Side - Text Content */}
            <div className="w-1/2 flex items-center justify-center p-16 z-20">
              <div className="max-w-md">
                <h2 className="text-5xl font-bold mb-6" style={{ color: 'var(--primary)' }}>
                  Save ideas you like
                </h2>
                <p className="text-xl mb-8" style={{ color: 'var(--text-muted)' }}>
                  Collect your favourites so you can get back to them later.
                </p>
                <Link href="/gallery" className="btn-accent text-lg px-8 py-4">Explore</Link>
              </div>
            </div>
            
            {/* Right Side - Pinterest Cards */}
            <div className="w-1/2 p-8 z-10">
              <div className="relative h-full">
                {/* Card 1 - Large (Top Left) */}
                <div className="absolute top-0 left-0 w-48 h-64 group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-200 to-emerald-300 rounded-2xl z-0"></div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-2xl z-10"></div>
                  <div className="absolute bottom-4 left-4 text-white z-20">
                    <h3 className="text-lg font-bold">Fern future home vibes</h3>
                  </div>
                </div>
                
                {/* Card 2 - Medium (Top Right) */}
                <div className="absolute top-8 right-0 w-40 h-52 group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-cyan-300 rounded-2xl z-0"></div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-2xl z-10"></div>
                  <div className="absolute bottom-4 left-4 text-white z-20">
                    <h3 className="text-sm font-bold">My Scandinavian bedroom</h3>
                  </div>
                </div>
                
                {/* Card 3 - Small (Middle Right) */}
                <div className="absolute top-40 right-8 w-32 h-40 group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-200 to-blue-300 rounded-2xl z-0"></div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-2xl z-10"></div>
                  <div className="absolute bottom-3 left-3 text-white z-20">
                    <h3 className="text-xs font-bold">The decking of my dreams</h3>
                  </div>
                </div>
                
                {/* Card 4 - Medium (Bottom Left) */}
                <div className="absolute bottom-8 left-8 w-40 h-52 group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-200 to-red-300 rounded-2xl z-0"></div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-2xl z-10"></div>
                  <div className="absolute bottom-4 left-4 text-white z-20">
                    <h3 className="text-sm font-bold">Serve my drinks in style</h3>
                  </div>
                </div>
                
                {/* Card 5 - Medium (Bottom Right) */}
                <div className="absolute bottom-0 right-0 w-40 h-52 group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-200 to-pink-300 rounded-2xl z-0"></div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-2xl z-10"></div>
                  <div className="absolute bottom-4 left-4 text-white z-20">
                    <h3 className="text-sm font-bold">Our bathroom upgrade</h3>
                  </div>
                </div>
              </div>
            </div>
        </div>
        </section>

      </main>

    </div>
  );
}
