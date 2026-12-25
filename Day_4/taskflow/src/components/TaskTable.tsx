
import Button from './Button';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

interface TaskTableProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskTable = ({ tasks, onEdit, onDelete }: TaskTableProps) => {
  return (
    <div className="table-wrapper">
      <table className="task-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Task Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan={5} className="empty-state">
                No tasks found
              </td>
            </tr>
          ) : (
            tasks.map((task) => (
              <tr key={task.id}>
                <td>#{task.id}</td>
                <td className="task-title-cell">{task.title}</td>
                <td className="task-description-cell">
                  {task.description}
                </td>
                <td>
                  <span className={`status-badge ${
                    task.status === 'Completed'
                      ? 'completed'
                      : task.status === 'In Progress'
                      ? 'in-progress'
                      : 'pending'
                  }`}>
                    {task.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => onEdit(task)}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      onClick={() => onDelete(task.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;
