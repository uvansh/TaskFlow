import { NavLink } from "react-router-dom";

function Sidebar() { 
    return (
        <aside className="w-64 bg-slate-900 text-white p-6">
            <h1 className="text-2xl font-bold mb-8">
                TaskFlow
            </h1>

            <nav className="flex flex-col gap-4">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive
                            ? "bg-indigo-600 text-white p-3 rounded-lg"
                            : "text-slate-400 hover:bg-slate-800 p-3 rounded-lg"
                    }
                end>
                    Dashboard
                </NavLink>
                <NavLink
                    to="/tasks"
                    className={({ isActive }) =>
                        isActive
                            ? "bg-indigo-600 text-white p-3 rounded-lg"
                            : "text-slate-400 hover:bg-slate-800 p-3 rounded-lg"
                    }
                >
                    Tasks
                </NavLink>

                <NavLink
                    to="/projects"
                    className={({ isActive }) =>
                        isActive
                            ? "bg-indigo-600 text-white p-3 rounded-lg"
                            : "text-slate-400 hover:bg-slate-800 p-3 rounded-lg"
                    }
                >
                    Projects
                </NavLink>
            </nav>
        </aside>
    );
}

export default Sidebar;