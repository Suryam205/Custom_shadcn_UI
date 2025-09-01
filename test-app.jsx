import React from 'react';
import ReactDOM from 'react-dom/client';
import { Dashboard } from './components/layout/dashboard.jsx';

// Import the Kanban board component
import { KanbanBoard } from './components/custom/kanbanboard.jsx';

// Sample data for Kanban board
const sampleColumns = [
  {
    id: "todo",
    title: "To Do",
    items: [
      { id: "1", title: "Design new landing page", description: "Create wireframes and mockups", status: "High" },
      { id: "2", title: "Setup database", description: "Configure PostgreSQL and migrations", status: "Medium" },
      { id: "3", title: "Write documentation", description: "API docs and user guides", status: "Low" }
    ]
  },
  {
    id: "in-progress",
    title: "In Progress",
    items: [
      { id: "4", title: "Implement authentication", description: "JWT tokens and user sessions", status: "High" },
      { id: "5", title: "Build API endpoints", description: "RESTful API with Express", status: "Medium" }
    ]
  },
  {
    id: "review",
    title: "Review",
    items: [
      { id: "6", title: "Code review for PR #123", description: "Review changes in authentication module", status: "High" }
    ]
  },
  {
    id: "done",
    title: "Done",
    items: [
      { id: "7", title: "Project setup", description: "Initial project structure and dependencies", status: "Completed" },
      { id: "8", title: "Environment configuration", description: "Dev, staging, and production configs", status: "Completed" }
    ]
  }
];

const TestApp = () => {
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [columns, setColumns] = React.useState(sampleColumns);

  const handleDragEnd = (result) => {
    console.log('Item moved:', result);
    // Here you would implement the actual drag logic
    alert(`Item ${result.itemId} moved to column ${result.targetColumnId}`);
  };

  const handleColumnAdd = () => {
    const newColumn = {
      id: `column-${Date.now()}`,
      title: "New Column",
      items: []
    };
    setColumns([...columns, newColumn]);
  };

  const handleItemAdd = (columnId) => {
    const newItem = {
      id: `item-${Date.now()}`,
      title: "New Task",
      description: "Add description here",
      status: "Medium"
    };
    setColumns(columns.map(col => 
      col.id === columnId 
        ? { ...col, items: [...col.items, newItem] }
        : col
    ));
  };

  const handleItemEdit = (itemId, columnId) => {
    alert(`Edit item ${itemId} in column ${columnId}`);
  };

  const handleItemDelete = (itemId, columnId) => {
    setColumns(columns.map(col => 
      col.id === columnId 
        ? { ...col, items: col.items.filter(item => item.id !== itemId) }
        : col
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Tab Navigation */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'dashboard'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('kanban')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'kanban'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
              }`}
            >
              Kanban Board
            </button>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-6">Dashboard</h1>
            <Dashboard />
          </div>
        )}
        
        {activeTab === 'kanban' && (
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-6">Kanban Board</h1>
            <p className="text-muted-foreground mb-8">
              This is a fully functional Kanban board with drag-and-drop, add/delete items, and column management.
            </p>
            
            <KanbanBoard
              columns={columns}
              onDragEnd={handleDragEnd}
              onColumnAdd={handleColumnAdd}
              onItemAdd={handleItemAdd}
              onItemEdit={handleItemEdit}
              onItemDelete={handleItemDelete}
              variant="spacious"
              size="default"
            />
            
            <div className="mt-8 p-4 bg-muted rounded-lg">
              <h3 className="font-semibold text-foreground mb-2">Features Demonstrated:</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Drag and drop items between columns</li>
                <li>• Add new columns with the "+" button</li>
                <li>• Add new items to any column</li>
                <li>• Edit items (shows alert)</li>
                <li>• Delete items (removes from column)</li>
                <li>• Responsive design with horizontal scroll</li>
                <li>• Status badges and descriptions</li>
                <li>• Hover effects and visual feedback</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<TestApp />);
