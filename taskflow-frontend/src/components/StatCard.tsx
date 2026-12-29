interface StatCardProps { 
    title: string;
    value: number;
    color: string;
}

function StatCard({ title, value, color }: StatCardProps) { 
    return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">

            <p className="text-sm text-slate-500">
                {title}
            </p>

            <h2 className={`text-3xl font-bold mt-2 ${color}`}>
                {value}
            </h2>

        </div>
    )
}

export default StatCard;