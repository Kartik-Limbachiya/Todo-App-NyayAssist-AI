# Todo List App

A comprehensive Todo List application built with Next.js, Redux Toolkit, and TypeScript. This app allows users to efficiently manage their tasks with advanced features like real-time search, filtering, sorting, and task grouping.

## 🚀 Features

### Core Features
- ✅ **Add New Task** - Create tasks with title, description, due date, priority, and status
- ✅ **Edit/Delete Tasks** - Modal-based editing with confirmation prompts for deletion
- ✅ **Real-time Search** - Search tasks by title or description
- ✅ **Advanced Filtering** - Filter by status (All, Pending, In Progress, Completed) and priority (All, High, Medium, Low)
- ✅ **Flexible Sorting** - Sort by due date, priority, or creation time (ascending/descending)
- ✅ **State Management** - Redux Toolkit for efficient state management
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile devices
- ✅ **User Feedback** - Toast notifications for all user actions

### Bonus Features
- 🎯 **Task Grouping** - Group tasks by status for better organization
- 🌙 **Dark Mode Toggle** - Switch between light and dark themes
- ⚠️ **Overdue Detection** - Visual indicators for overdue tasks
- 📱 **Mobile-First Design** - Optimized for mobile devices

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Theme**: next-themes

## 📦 Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd todo-list-app
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

\`\`\`
src/
├── app/                    # Next.js App Router pages
├── components/             # React components
│   ├── ui/                # shadcn/ui components
│   ├── task-form.tsx      # Task creation/editing form
│   ├── task-item.tsx      # Individual task display
│   ├── task-list.tsx      # Task list with grouping
│   ├── search-and-filters.tsx # Search and filter controls
│   └── theme-toggle.tsx   # Dark mode toggle
├── hooks/                 # Custom React hooks
├── store/                 # Redux store and slices
├── types/                 # TypeScript type definitions
└── lib/                   # Utility functions
\`\`\`

## 🎯 Key Implementation Details

### State Management
- **Redux Toolkit** for predictable state management
- **Typed hooks** for type-safe Redux usage
- **Slice-based architecture** for organized code structure

### Task Management
- **CRUD Operations** - Create, Read, Update, Delete tasks
- **Data Validation** - Form validation with user feedback
- **Optimistic Updates** - Immediate UI updates with error handling

### Search & Filtering
- **Real-time Search** - Instant results as you type
- **Multiple Filters** - Combine status and priority filters
- **Advanced Sorting** - Multiple sort criteria with direction control

### User Experience
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Accessibility** - ARIA labels, keyboard navigation, screen reader support
- **Visual Feedback** - Loading states, success/error messages, hover effects
- **Dark Mode** - System preference detection with manual toggle

## 🚀 Deployment

### Build for Production
\`\`\`bash
npm run build
npm start
\`\`\`

### Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## 🧠 Development Approach

### Architecture Decisions
1. **Redux Toolkit** - Chosen for its excellent TypeScript support and reduced boilerplate
2. **Component Composition** - Modular components for reusability and maintainability
3. **Custom Hooks** - Abstracted Redux logic for cleaner components
4. **Type Safety** - Comprehensive TypeScript coverage for better developer experience

### Code Organization
- **Feature-based structure** - Related files grouped together
- **Separation of concerns** - UI, state, and business logic separated
- **Reusable components** - DRY principle applied throughout
- **Consistent naming** - Clear, descriptive names for better readability

### Performance Optimizations
- **Memoized selectors** - Prevent unnecessary re-renders
- **Efficient filtering** - Client-side filtering for instant results
- **Lazy loading** - Components loaded only when needed
- **Optimized bundle** - Tree shaking and code splitting

## 📝 Future Enhancements

- [ ] **Data Persistence** - Local storage or database integration
- [ ] **Task Categories** - Organize tasks into custom categories
- [ ] **Drag & Drop** - Reorder tasks with drag and drop
- [ ] **Task Templates** - Save and reuse common task structures
- [ ] **Export/Import** - Backup and restore task data
- [ ] **Collaboration** - Share tasks with team members
- [ ] **Notifications** - Reminders for due dates
- [ ] **Analytics** - Task completion statistics and insights

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: \`git checkout -b feature/new-feature\`
3. Commit your changes: \`git commit -am 'Add new feature'\`
4. Push to the branch: \`git push origin feature/new-feature\`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

Built with ❤️ using Next.js, Redux Toolkit, and TypeScript
\`\`\`
