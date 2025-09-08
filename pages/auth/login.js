import Link from "next/link";
import Image from "next/image";

export default function Login() {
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
            Welcome back
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Sign in to discover, save, and organize your favorite artworks from around the world.
          </p>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center mb-8">
            <Image src="/logo.png" alt="logo" width={48} height={48} className="rounded-full" />
            <span className="ml-2 text-2xl font-bold" style={{ color: 'var(--primary)' }}>Idea-Board</span>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--primary)' }}>Sign in</h1>
            <p style={{ color: 'var(--text-muted)' }}>Welcome back! Please sign in to your account.</p>
          </div>

          <form className="space-y-6">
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

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                <span className="ml-2 text-sm" style={{ color: 'var(--text-muted)' }}>Remember me</span>
              </label>
              <a href="#" className="text-sm font-medium" style={{ color: 'var(--primary)' }}>
                Forgot password?
              </a>
            </div>

            <button type="submit" className="w-full btn-primary">
              Sign in
            </button>
          </form>


          <p className="mt-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            Don't have an account?{' '}
            <Link href="/auth/register" className="font-medium" style={{ color: 'var(--primary)' }}>
              Sign up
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


