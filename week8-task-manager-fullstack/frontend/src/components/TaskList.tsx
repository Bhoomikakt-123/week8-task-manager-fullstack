import { DndContext, DragEndEvent, useDraggable, useDroppable } from '@dnd-kit/core';
import { Link } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { Task, TaskStatus } from '../types/task';

const columns: { title: string; status: TaskStatus }[] = [
  { title: 'Todo', status: 'TODO' },
  { title: 'In Progress', status: 'IN_PROGRESS' },
  { title: 'Completed', status: 'COMPLETED' },
];

function TaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: String(task.id), data: { taskId: task.id } });
  const style = transform ? { transform: `translate(${transform.x}px, ${transform.y}px)` } : undefined;
  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes} className="task-card">
      <Link to={`/tasks/${task.id}`}><strong>{task.title}</strong></Link>
      <p>{task.description || 'No description'}</p>
      <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
    </div>
  );
}

function Column({ title, status, tasks }: { title: string; status: TaskStatus; tasks: Task[] }) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  return (
    <div ref={setNodeRef} className={`board-column ${isOver ? 'over' : ''}`}>
      <h3>{title}</h3>
      {tasks.map((task) => <TaskCard key={task.id} task={task} />)}
    </div>
  );
}

export default function TaskList() {
  const { tasks, updateTaskStatus } = useTasks();

  const handleDragEnd = async (event: DragEndEvent) => {
    const taskId = Number(event.active.id);
    const targetStatus = event.over?.id as TaskStatus | undefined;
    if (taskId && targetStatus) await updateTaskStatus(taskId, targetStatus);
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="board-grid">
        {columns.map((column) => (
          <Column
            key={column.status}
            title={column.title}
            status={column.status}
            tasks={tasks.filter((task) => task.status === column.status)}
          />
        ))}
      </div>
    </DndContext>
  );
}
