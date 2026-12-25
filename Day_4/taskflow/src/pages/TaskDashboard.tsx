
import { useState, type FormEvent } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import SearchBar from '../components/SearchBar';
import TaskTable, { type Task } from '../components/TaskTable';

const TaskDashboard = () => {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: 'Learn React',
      description: 'Practice reusable components',
      status: 'Pending',
    },
    {
      id: 2,
      title: 'Complete Assignment',
      description: 'Finish Day 4 assignment',
      status: 'In Progress',
    },
  ]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Task['status']>('Pending');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [editingId, setEditingId] = useState<number | null>(null);

  const [errors, setErrors] = useState({
    title: '',
    description: '',
  });

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setStatus('Pending');
    setEditingId(null);
    setErrors({ title: '', description: '' });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      title: title.trim() ? '' : 'Task title is required',
      description: description.trim()
        ? ''
        : 'Description is required',
    };

    setErrors(newErrors);

    if (newErrors.title || newErrors.description) return;

    if (editingId !== null) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId
            ? {
                ...task,
                title: title.trim(),
                description: description.trim(),
                status,
              }
            : task
        )
      );
    } else {
      setTasks((prev) => [
        ...prev,
        {
          id: Date.now(),
          title: title.trim(),
          description: description.trim(),
          status,
        },
      ]);
    }

    resetForm();
  };

  const handleEdit = (task: Task) => {
    setTitle(task.title);
    setDescription(task.description);
    setStatus(task.status);
    setEditingId(task.id);
    setErrors({ title: '', description: '' });
  };

  const handleDelete = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));

    if (editingId === id) resetForm();
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filter === 'All' || task.status === filter;

    return matchesSearch && matchesStatus;
  });

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(
    (task) => task.status === 'Pending'
  ).length;
  const progressTasks = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length;
  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">✓</span>
          <span>TaskFlow</span>
        </div>

        <p className="sidebar-heading">MENU</p>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="nav-link active">
            <span>▦</span> Dashboard
          </a>
          <a href="#tasks" className="nav-link">
            <span>☷</span> All Tasks
          </a>
          <a
            href="#tasks"
            className="nav-link"
            onClick={() => setFilter('Pending')}
          >
            <span>◷</span> Pending
          </a>
          <a
            href="#tasks"
            className="nav-link"
            onClick={() => setFilter('Completed')}
          >
            <span>✓</span> Completed
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">K</div>
          <div>
            <strong>My Workspace</strong>
            <small>Personal Account</small>
          </div>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="main-content" id="dashboard">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Manage your tasks and stay productive.</p>
          </div>
          <div className="topbar-profile">
            <span className="notification">♧</span>
            <div className="profile-avatar">K</div>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="welcome-banner">
          <div>
            <span className="welcome-tag">YOUR WORKSPACE</span>
            <h2>Welcome back!</h2>
            <p>Stay focused, organize your work and achieve your goals.</p>
          </div>
          <div className="welcome-icon">✦</div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">▦</div>
            <p>Total Tasks</p>
            <h2>{totalTasks}</h2>
            <small>All your tasks</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">◷</div>
            <p>Pending</p>
            <h2>{pendingTasks}</h2>
            <small>Waiting to start</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">↗</div>
            <p>In Progress</p>
            <h2>{progressTasks}</h2>
            <small>Currently working</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Completed</p>
            <h2>{completedTasks}</h2>
            <small>Successfully finished</small>
          </div>
        </section>

        {/* Add Task Form */}
        <section className="content-card form-section">
          <div className="section-heading">
            <div>
              <h2>{editingId !== null ? 'Edit Task' : 'Create New Task'}</h2>
              <p>Add and organize your daily activities.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="task-form" noValidate>
            <div className="form-fields">
              <Input
                label="Task Title"
                placeholder="Enter task title"
                value={title}
                onChange={setTitle}
                error={errors.title}
                required
              />

              <Input
                label="Description"
                placeholder="Enter task description"
                value={description}
                onChange={setDescription}
                error={errors.description}
                required
              />

              <div className="form-group">
                <label htmlFor="task-status">Status</label>
                <select
                  id="task-status"
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as Task['status'])
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <Button type="submit">
                {editingId !== null ? 'Update Task' : '+ Add Task'}
              </Button>

              {editingId !== null && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={resetForm}
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </section>

        {/* Task List */}
        <section className="content-card task-section" id="tasks">
          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>View and manage all your activities.</p>
            </div>
            <span className="task-count">{filteredTasks.length} Tasks</span>
          </div>

          <div className="task-toolbar">
            <SearchBar
              value={search}
              onChange={setSearch}
            />

            <div className="filter-group">
              <label htmlFor="status-filter">Status:</label>
              <select
                id="status-filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Tasks</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <TaskTable
            tasks={filteredTasks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>

        <footer className="dashboard-footer">
          TaskFlow © 2026 | Stay organized. Stay productive.
        </footer>

      </main>
    </div>
  );
};

export default TaskDashboard;
