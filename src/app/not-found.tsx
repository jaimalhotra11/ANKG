import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-6">
      <div className="text-center">
        <div className="font-serif text-9xl font-bold text-gold/20 mb-4">404</div>
        <h1 className="font-serif text-3xl font-bold text-white mb-4">Page Not Found</h1>
        <p className="text-white/50 mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved. Let us help you find what you need.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/" className="btn-primary">Go Home <ArrowRight size={16} /></Link>
          <Link href="/contact" className="btn-outline-light">Contact Us</Link>
        </div>
      </div>
    </div>
  )
}
