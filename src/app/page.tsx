import Link from "next/link";
import { ArrowRight, CheckCircle, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-6 h-16 flex items-center justify-between border-b dark:border-gray-800">
        <div className="flex items-center gap-2 font-bold text-xl">
          <Zap className="text-indigo-600" />
          <span>TaskMaster</span>
        </div>
        <nav className="flex gap-4">
          <Link
            href="/login"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="text-sm font-medium bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
          >
            Get Started
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="w-full py-24 md:py-32 lg:py-48 flex flex-col items-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
            Organize your work <br className="hidden sm:inline" />
            <span className="text-indigo-600">without the stress</span>
          </h1>
          <p className="max-w-[700px] text-lg text-gray-500 md:text-xl dark:text-gray-400 mb-8">
            Finally, a simple way to keep track of your tasks. No clutter, no
            confusion—just a clean space to help you get things done.
          </p>

          <div className="flex gap-4">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition text-lg"
            >
              Start for Free <ArrowRight size={20} />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 border border-gray-300 bg-white text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition text-lg dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-700"
            >
              Log In
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
