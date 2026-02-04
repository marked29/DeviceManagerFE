import { Outlet, NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ComputerDesktopIcon, CommandLineIcon, FolderIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';

export default function Layout() {
  const { state, dispatch } = useAppContext();

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${state.theme === 'dark' ? 'dark' : ''}`}>
      <div className="dark:bg-gray-900 min-h-screen">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex">
                <div className="flex-shrink-0 flex items-center">
                  <ComputerDesktopIcon className="h-8 w-8 text-blue-600" />
                  <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">X-Ray</span>
                </div>
                <nav className="hidden md:ml-6 md:flex md:space-x-8">
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                        isActive
                          ? 'border-blue-500 text-gray-900 dark:text-white'
                          : 'border-transparent text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-white hover:border-gray-300'
                      }`
                    }
                  >
                    <ComputerDesktopIcon className="mr-2 h-4 w-4" />
                    Agents
                  </NavLink>
                  <NavLink
                    to="/execute"
                    className={({ isActive }) =>
                      `inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                        isActive
                          ? 'border-blue-500 text-gray-900 dark:text-white'
                          : 'border-transparent text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-white hover:border-gray-300'
                      }`
                    }
                  >
                    <CommandLineIcon className="mr-2 h-4 w-4" />
                    Execute
                  </NavLink>
                </nav>
              </div>
              <div className="flex items-center space-x-4">
                <button onClick={toggleTheme} className="p-2 rounded-md text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
                  {state.theme === 'dark' ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
