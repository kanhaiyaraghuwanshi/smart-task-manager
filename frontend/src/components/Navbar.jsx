import { useDispatch, useSelector } from 'react-redux';
import { CheckSquare, LogOut, User } from 'lucide-react';
import { logout } from '../store/slices/authSlice.js';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-indigo-400">
            <CheckSquare className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg sm:text-xl tracking-tight text-white">
            Task<span className="text-indigo-400">Flow</span>
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/80 border border-slate-700/70 rounded-full text-xs sm:text-sm text-slate-300">
            <User className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span className="max-w-[110px] sm:max-w-[180px] truncate">
              {user?.name}
            </span>
          </div>

          <button
            onClick={() => dispatch(logout())}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;