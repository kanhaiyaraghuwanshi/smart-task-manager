import { ListTodo, Clock, CheckCircle2, Flame } from 'lucide-react';

const TaskStats = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'Completed').length;
  const pending = total - completed;
  const highPriority = tasks.filter(
    (t) => t.priority === 'High' && t.status === 'Pending'
  ).length;

  const stats = [
    {
      label: 'Total Tasks',
      value: total,
      icon: ListTodo,
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    },
    {
      label: 'Pending',
      value: pending,
      icon: Clock,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    },
    {
      label: 'Completed',
      value: completed,
      icon: CheckCircle2,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    },
    {
      label: 'High Priority',
      value: highPriority,
      icon: Flame,
      color: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between"
        >
          <div>
            <p className="text-xs sm:text-sm text-slate-400">{label}</p>
            <p className="text-xl sm:text-2xl font-bold text-white mt-1">
              {value}
            </p>
          </div>
          <div className={`p-2.5 rounded-xl border ${color}`}>
            <Icon className="w-5 h-5" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskStats;