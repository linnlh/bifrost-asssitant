import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";

export const Navbar = async () => {
  // const [isDark, setIsDark] = useState(false)

  // useEffect(() => {
  //   // Check for saved theme preference or default to light mode
  //   const savedTheme = localStorage.getItem('theme')
  //   const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
  //   if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  //     setIsDark(true)
  //     document.documentElement.classList.add('dark')
  //   }
  // }, [])

  // const toggleTheme = () => {
  //   setIsDark(!isDark)
  //   if (!isDark) {
  //     document.documentElement.classList.add('dark')
  //     localStorage.setItem('theme', 'dark')
  //   } else {
  //     document.documentElement.classList.remove('dark')
  //     localStorage.setItem('theme', 'light')
  //   }
  // }

  return (
    <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black transition-colors duration-300">
      <nav className="container mx-auto p-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/">
              <img
                src="/logo.svg"
                alt="Bifrost Assistant Logo"
                className="h-8 w-auto"
              />
            </a>
          </div>

          <div className="hidden md:flex gap-x-24 -ml-10 pt-2">
            <Link href="/" className="text-lg font-medium relative pb-1 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">Dashboard</Link>
            <Link href="/" className="text-lg relative pb-1 text-blue-600 dark:text-blue-400 font-bold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-blue-600 after:dark:bg-blue-400">Chat</Link>
            <Link href="/" className="text-lg font-medium relative pb-1 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">Potofolio</Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <button
              // onClick={toggleTheme}
              className="p-2 rounded-full border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
              aria-label="Toggle theme"
            >
              <svg 
                className="size-5 text-gray-700 dark:text-gray-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" 
                />
              </svg>
            </button>
            <ConnectButton showBalance={false} />
          </div>
        </div>
      </nav>
    </header>
  );
};
