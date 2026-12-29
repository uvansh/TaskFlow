import { useState, useEffect } from "react";
import type { DashboardResponse } from "../types/dashboard";
import { getDashboardStats } from "../api/dashboardApi";
import StatCard from "../components/StatCard";



function DashboardPage() { 
    const [stats, setStats] = useState<DashboardResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadDashboard() {
            try {
                const data = await getDashboardStats();
                setStats(data);
            } catch (error) {
                setError(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong"
                );
            } finally {
                setLoading(false);
            }
        }
        loadDashboard();
    }, []);

    if (loading) { 
        return <p> Loading dashboard...</p>
    }

    if (error) { 
        return <p className="text-red-600">{error}</p>
    }

    if (!stats) { 
        return <p>No dashboard data available.</p>;
    }


    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Dashboard
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                <StatCard
                    title="Total Tasks"
                    value={stats.totalTasks}
                    color="text-indigo-600"
                />

                <StatCard
                    title="Completed"
                    value={stats.completedTasks}
                    color="text-green-600"
                />

                <StatCard
                    title="In Progress"
                    value={stats.inProgressTasks}
                    color="text-amber-600"
                />

                <StatCard
                    title="Pending"
                    value={stats.pendingTasks}
                    color="text-slate-600"
                />

                <StatCard
                    title="Overdue"
                    value={stats.overdueTasks}
                    color="text-red-600"
                />

                <StatCard
                    title="Projects"
                    value={stats.totalProjects}
                    color="text-purple-600"
                />

            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 mt-6">

                <div className="flex justify-between items-center mb-4">

                    <h2 className="font-semibold">
                        Task Completion
                    </h2>

                    <span className="text-green-600 font-bold">
                        {stats.completionPercentage.toFixed(1)}%
                    </span>

                </div>

                <div className="w-full bg-slate-200 rounded-full h-3">

                    <div
                        className="bg-green-500 h-3 rounded-full transition-all"
                        style={{
                            width: `${stats.completionPercentage}%`
                        }}
                    />

                </div>

                <p className="text-sm text-slate-500 mt-3">
                    {stats.completedTasks} of {stats.totalTasks} tasks completed
                </p>

            </div>
        </div>
    );
}

export default DashboardPage;