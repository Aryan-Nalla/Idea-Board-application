import Link from "next/link";
import Image from "next/image";

export default function Boards() {
  // Sample board data - in a real app, this would come from an API
  const boards = [
    { 
      id: 1, 
      name: "Digital Art Inspiration", 
      pinCount: 24, 
      coverImages: [
        "from-pink-200 to-purple-300",
        "from-blue-200 to-cyan-300", 
        "from-green-200 to-emerald-300"
      ]
    },
    { 
      id: 2, 
      name: "Nature Photography", 
      pinCount: 18, 
      coverImages: [
        "from-emerald-200 to-teal-300",
        "from-green-200 to-lime-300",
        "from-blue-200 to-indigo-300"
      ]
    },
    { 
      id: 3, 
      name: "Abstract Paintings", 
      pinCount: 32, 
      coverImages: [
        "from-red-200 to-pink-300",
        "from-yellow-200 to-orange-300",
        "from-purple-200 to-indigo-300"
      ]
    },
    { 
      id: 4, 
      name: "Street Art Collection", 
      pinCount: 15, 
      coverImages: [
        "from-gray-200 to-slate-300",
        "from-orange-200 to-red-300",
        "from-teal-200 to-blue-300"
      ]
    },
    { 
      id: 5, 
      name: "Minimalist Design", 
      pinCount: 28, 
      coverImages: [
        "from-slate-200 to-gray-300",
        "from-stone-200 to-neutral-300",
        "from-zinc-200 to-slate-300"
      ]
    },
    { 
      id: 6, 
      name: "Portrait Studies", 
      pinCount: 21, 
      coverImages: [
        "from-rose-200 to-pink-300",
        "from-amber-200 to-yellow-300",
        "from-violet-200 to-purple-300"
      ]
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
      {/* Pinterest-style Navigation */}
      <nav className="mainnav">
        <ul>
          <li>
            <Link href="/" className="flex items-center">
              <Image src="/logo.png" alt="logo" width={32} height={32} className="rounded-full" />
              <span className="ml-2 text-xl font-bold" style={{ color: 'var(--primary)' }}>Idea-Board</span>
            </Link>
          </li>
          <li>
            <div className="search-container">
              <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search for ideas" 
              />
            </div>
          </li>
          <li>
            <div className="flex items-center gap-3">
              <Link href="/gallery" className="btn-secondary">Gallery</Link>
              <Link href="/auth/login" className="btn-primary">Login</Link>
            </div>
          </li>
        </ul>
      </nav>

      {/* Boards Header */}
      <div className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--primary)' }}>Your Boards</h1>
            <p style={{ color: 'var(--text-muted)' }}>Organize your favorite artworks into collections</p>
          </div>
          <button className="btn-accent flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Create Board
          </button>
        </div>
      </div>

      {/* Pinterest-style Board Grid */}
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {boards.map((board) => (
            <div key={board.id} className="group">
              <div className="pinterest-card">
                {/* Board Cover - Collage of 3 images */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1">
                    <div className={`bg-gradient-to-br ${board.coverImages[0]} rounded-tl-lg`}></div>
                    <div className={`bg-gradient-to-br ${board.coverImages[1]} rounded-tr-lg`}></div>
                    <div className={`bg-gradient-to-br ${board.coverImages[2]} col-span-2 rounded-b-lg`}></div>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                      <button className="bg-white rounded-full p-2 hover:bg-gray-100 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button className="bg-white rounded-full p-2 hover:bg-gray-100 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Board Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{board.name}</h3>
                  <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
                    {board.pinCount} pins
                  </p>
                  
                  {/* Board Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                      <span className="text-sm font-medium">You</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="text-sm px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                        View
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Create New Board Card */}
          <div className="group">
            <div className="pinterest-card border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors">
              <div className="h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-lg mb-1">Create Board</h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Start organizing your ideas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}


