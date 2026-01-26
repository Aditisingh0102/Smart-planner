# Task Synchronization Flow Chart

## Real-Time Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    USER ACTIONS                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  Dashboard   │  │    Today     │  │  Upcoming    │       │
│  │  - Add Task  │  │  - Complete  │  │  - Restore   │       │
│  │  - Edit Task │  │  - Delete    │  │  - Delete    │       │
│  │  - Delete    │  │  - Edit      │  │              │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
│         ↓                  ↓                  ↓               │
└─────────────────────────────────────────────────────────────┘
           ↓                  ↓                  ↓
    ┌──────────────────────────────────────────────────┐
    │   Update React State                             │
    │   Update localStorage                            │
    │   Dispatch "tasksUpdated" Custom Event           │
    └──────────────────────────────────────────────────┘
           ↓                  ↓                  ↓
    ┌──────────────────────────────────────────────────┐
    │        EVENT LISTENERS (All Pages)               │
    │  window.addEventListener("tasksUpdated", ...)    │
    │  window.addEventListener("storage", ...)         │
    └──────────────────────────────────────────────────┘
           ↓                  ↓                  ↓
    ┌──────────────────────────────────────────────────┐
    │  Load Fresh Data from localStorage               │
    │  Update Component State                          │
    │  Re-render UI                                    │
    └──────────────────────────────────────────────────┘
           ↓                  ↓                  ↓
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  Dashboard   │  │    Today     │  │  Upcoming    │
│  ✅ Updated  │  │  ✅ Updated  │  │  ✅ Updated  │
│              │  │              │  │              │
│  Completed   │  │  Completed   │  │  Completed   │
│  ✅ Updated  │  │  ✅ Updated  │  │  ✅ Updated  │
└──────────────┘  └──────────────┘  └──────────────┘
```

---

## Detailed Flow Example

### Scenario: User completes a task in "Today" page

```
1. User clicks checkbox on task in Today page
   └─> toggleTask(taskId) function called

2. React State Updates
   ├─> todayTasks updated
   ├─> allTasks updated
   └─> Component re-renders

3. localStorage Updated
   └─> localStorage.setItem("tasks", JSON.stringify(updatedAllTasks))

4. Custom Event Dispatched
   └─> window.dispatchEvent(new Event("tasksUpdated"))

5. Event Listeners Triggered
   ├─> Dashboard's taskUpdated listener fires
   ├─> Upcoming's tasksUpdated listener fires
   └─> Completed's tasksUpdated listener fires

6. Components Load Fresh Data
   ├─> Dashboard: loads all tasks
   ├─> Upcoming: loads future tasks only
   └─> Completed: loads completed tasks only

7. Components Re-render
   ├─> Dashboard shows completed task as done
   ├─> Upcoming removes task (if it was there)
   └─> Completed shows task in completed list ✅
```

---

## Event Listener Pattern

### In Dashboard.jsx:
```javascript
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  // Dispatch event for real-time sync
  window.dispatchEvent(new Event("tasksUpdated"));
}, [tasks]);
```

### In Upcoming.jsx:
```javascript
useEffect(() => {
  loadTasks();

  // Listen for custom event
  window.addEventListener("tasksUpdated", handleTasksUpdate);
  // Listen for storage changes (cross-tab)
  window.addEventListener("storage", handleStorageChange);

  return () => {
    window.removeEventListener("tasksUpdated", handleTasksUpdate);
    window.removeEventListener("storage", handleStorageChange);
  };
}, []);
```

### In Completed.jsx:
```javascript
useEffect(() => {
  loadTasks();

  // Same listener pattern
  window.addEventListener("tasksUpdated", handleTasksUpdate);
  window.addEventListener("storage", handleStorageChange);

  return () => {
    window.removeEventListener("tasksUpdated", handleTasksUpdate);
    window.removeEventListener("storage", handleStorageChange);
  };
}, []);
```

---

## Data Structure

### Task Object:
```javascript
{
  id: 1234567890,              // Unique timestamp ID
  text: "Complete project",     // Task title
  priority: "High",             // "High", "Medium", or "Low"
  date: "2026-02-15",          // YYYY-MM-DD format
  time: "14:30",               // HH:MM format
  completed: false             // Boolean completion status
}
```

### localStorage Structure:
```javascript
// Key: "tasks"
// Value: JSON array of task objects
[
  { id: 1234567890, text: "...", priority: "High", date: "...", time: "...", completed: false },
  { id: 1234567891, text: "...", priority: "Medium", date: "...", time: "...", completed: true },
  ...
]
```

---

## Sync Triggers

| Action | Component | Event | Effect |
|--------|-----------|-------|--------|
| Add Task | Dashboard/Today | tasksUpdated | All pages refresh |
| Edit Task | Today | tasksUpdated | All pages refresh |
| Complete Task | Today | tasksUpdated | Task moves to Completed |
| Restore Task | Completed | tasksUpdated | Task returns to Upcoming |
| Delete Task | Any Page | tasksUpdated | Removed from all pages |
| Navigate Away | Any | storage (if different tab) | Page loads latest data |

---

## Performance Considerations

✅ **Efficient**: 
- Only loads tasks when needed
- Uses event listeners instead of polling
- No unnecessary re-renders

✅ **Real-time**:
- Instant updates within same tab
- Cross-tab sync via storage events
- No manual refresh needed

✅ **Persistent**:
- All changes saved to localStorage
- Data survives page refresh
- Data survives browser restart

---

## Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| addEventListener | ✅ | ✅ | ✅ | ✅ |
| Custom Events | ✅ | ✅ | ✅ | ✅ |
| Storage Events | ✅ | ✅ | ✅ | ✅ |
| localStorage | ✅ | ✅ | ✅ | ✅ |

---

## Conclusion

The task synchronization system uses a combination of:
1. **React State Management** - Fast local updates
2. **localStorage** - Persistent data storage
3. **Custom Events** - Same-tab real-time sync
4. **Storage Events** - Cross-tab real-time sync

This creates a seamless experience where all pages stay in sync automatically! 🚀
