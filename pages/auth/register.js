import Link from "next/link";
import Image from "next/image";

export default function Register() {
  return (
    <div className="min-h-screen flex" style={{ backgroundColor: 'var(--background)' }}>
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-gray-50 to-gray-100 items-center justify-center p-12">
        <div className="text-center max-w-md">
          <div className="flex items-center justify-center mb-8">
            <Image src="/logo.png" alt="logo" width={64} height={64} className="rounded-full" />
            <span className="ml-3 text-3xl font-bold" style={{ color: 'var(--primary)' }}>Idea-Board</span>
          </div>
          <h2 className="text-2xl font-semibold mb-4" style={{ color: 'var(--primary)' }}>
            Join our community
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Create an account to start discovering, saving, and organizing your favorite artworks.
          </p>
        </div>
      </div>

      {/* Right side - Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center mb-8">
            <Image src="/logo.png" alt="logo" width={48} height={48} className="rounded-full" />
            <span className="ml-2 text-2xl font-bold" style={{ color: 'var(--primary)' }}>Idea-Board</span>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--primary)' }}>Create account</h1>
            <p style={{ color: 'var(--text-muted)' }}>Join Idea-Board and start your creative journey.</p>
          </div>

          <form className="space-y-6">
            <div>
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Your full name" 
                required 
              />
            </div>

            <div>
              <label className="form-label">Email</label>
              <input 
                type="email" 
                className="form-input" 
                placeholder="you@example.com" 
                required 
              />
            </div>
            
            <div>
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="••••••••" 
                required 
              />
            </div>

            <div>
              <label className="form-label">Confirm Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="••••••••" 
                required 
              />
            </div>


            <button type="submit" className="w-full btn-accent">
              Create account
            </button>
          </form>


          <p className="mt-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link href="/auth/login" className="font-medium" style={{ color: 'var(--primary)' }}>
              Sign in
            </Link>
          </p>

          <div className="mt-6 text-center">
            <Link href="/" className="text-sm" style={{ color: 'var(--text-muted)' }}>
              ← Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


