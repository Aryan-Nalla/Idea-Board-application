import Link from "next/link";
import Image from "next/image";

export default function Gallery() {
  // Sample artwork data - in a real app, this would come from an API
  const artworks = [
    { id: 1, title: "Sunset Dreams", category: "Digital Art", height: 320, color: "from-pink-200 to-purple-300" },
    { id: 2, title: "Ocean Waves", category: "Photography", height: 280, color: "from-blue-200 to-cyan-300" },
    { id: 3, title: "Abstract Flow", category: "Painting", height: 400, color: "from-green-200 to-emerald-300" },
    { id: 4, title: "Urban Life", category: "Street Art", height: 240, color: "from-yellow-200 to-orange-300" },
    { id: 5, title: "Portrait Study", category: "Drawing", height: 360, color: "from-red-200 to-pink-300" },
    { id: 6, title: "Nature's Beauty", category: "Photography", height: 300, color: "from-indigo-200 to-purple-300" },
    { id: 7, title: "Geometric Patterns", category: "Digital Art", height: 260, color: "from-teal-200 to-blue-300" },
    { id: 8, title: "Sculpture Form", category: "Sculpture", height: 340, color: "from-gray-200 to-slate-300" },
    { id: 9, title: "Colorful Chaos", category: "Abstract", height: 220, color: "from-rose-200 to-pink-300" },
    { id: 10, title: "Minimalist Design", category: "Design", height: 380, color: "from-slate-200 to-gray-300" },
    { id: 11, title: "Vibrant Energy", category: "Painting", height: 300, color: "from-orange-200 to-red-300" },
    { id: 12, title: "Serene Landscape", category: "Photography", height: 320, color: "from-emerald-200 to-teal-300" },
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
              <Link href="/boards" className="btn-secondary">Boards</Link>
              <Link href="/auth/login" className="btn-primary">Login</Link>
            </div>
          </li>
        </ul>
      </nav>

      {/* Gallery Header */}
      <div className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--primary)' }}>Gallery</h1>
            <p style={{ color: 'var(--text-muted)' }}>Discover and save inspiring artworks from around the world</p>
          </div>
          <div className="flex gap-3">
            <button className="btn-secondary">Filter</button>
            <button className="btn-accent">Upload</button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['All', 'Digital Art', 'Photography', 'Painting', 'Street Art', 'Drawing', 'Sculpture', 'Abstract', 'Design'].map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                category === 'All' 
                  ? 'btn-primary' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Pinterest-style Masonry Grid */}
      <div className="masonry-grid">
        {artworks.map((artwork) => (
          <div key={artwork.id} className="masonry-item">
            <div className="pinterest-card group">
              <div 
                className={`h-${artwork.height} bg-gradient-to-br ${artwork.color} relative overflow-hidden`}
                style={{ height: `${artwork.height}px` }}
              >
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex gap-2">
                    <button className="bg-white rounded-full p-2 hover:bg-gray-100 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                    <button className="bg-white rounded-full p-2 hover:bg-gray-100 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                    </button>
                    <button className="bg-white rounded-full p-2 hover:bg-gray-100 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-1 text-lg">{artwork.title}</h3>
                <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>{artwork.category}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                    <span className="text-sm font-medium">Artist Name</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {Math.floor(Math.random() * 100) + 10}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                      {Math.floor(Math.random() * 50) + 5}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="container py-12 text-center">
        <button className="btn-secondary">Load More</button>
      </div>
    </div>
  );
}


