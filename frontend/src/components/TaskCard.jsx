import { Calendar, CheckCircle2, Circle, Pencil, Trash2 } from 'lucide-react';

const priorityStyles = {
  High: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  Medium: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Low: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
};

const TaskCard = ({ task, onToggleStatus, onEdit, onDelete }) => {
  const isCompleted = task.status === 'Completed';

  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : null;

  return (
    <div
      className={`bg-slate-900 border rounded-xl p-4 sm:p-5 flex flex-col justify-between transition ${
        isCompleted
          ? 'border-slate-800/70 opacity-75'
          : 'border-slate-800 hover:border-slate-700'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <button
            onClick={() => onToggleStatus(task)}
            className="mt-0.5 text-slate-400 hover:text-indigo-400 transition shrink-0 cursor-pointer"
            title={isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <Circle className="w-5 h-5" />
            )}
          </button>

          <h3
            className={`flex-1 font-semibold text-base leading-snug break-words ${
              isCompleted ? 'line-through text-slate-500' : 'text-slate-100'
            }`}
          >
            {task.title}
          </h3>

          <span
            className={`text-xs font-medium px-2.5 py-0.5 rounded-full border shrink-0 ${
              priorityStyles[task.priority] || priorityStyles.Medium
            }`}
          >
            {task.priority}
          </span>
        </div>

        {task.description && (
          <p className="text-sm text-slate-400 mt-2.5 pl-8 line-clamp-3 break-words">
            {task.description}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/80 pl-8">
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          {formattedDate ? (
            <>
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>{formattedDate}</span>
            </>
          ) : (
            <span className="text-slate-500">No due date</span>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition cursor-pointer"
            title="Edit task"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition cursor-pointer"
            title="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;