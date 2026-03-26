# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## For New Learners: Key React Concepts Used in This Project

This project demonstrates fundamental React concepts that are essential for beginners. Here's what you'll learn and use:

### 1. **Components**
- **Functional Components**: The app uses modern functional components instead of class components
- **Component Composition**: The LoginForm component is imported and used in the main App component
- **JSX**: Writing HTML-like syntax directly in JavaScript for component rendering

### 2. **React Hooks**
- **useState**: Managing component state for form submission data, error messages, and UI state
- **useRef**: Accessing DOM elements directly (used for form inputs and auto-focusing)
- **useEffect**: Performing side effects like focusing an input when the component mounts

### 3. **Event Handling**
- **onClick handlers**: Responding to user interactions like button clicks
- **Form validation**: Checking user input and displaying appropriate error messages

### 4. **Conditional Rendering**
- **Dynamic UI**: Showing/hiding elements based on state (error messages, success feedback)
- **Logical operators**: Using && to conditionally render components

### 5. **State Management**
- **Local state**: Each component manages its own state independently
- **State updates**: Using setter functions to update state and trigger re-renders

### 6. **Form Handling**
- **Controlled inputs**: Managing form data through refs and state
- **Input validation**: Basic client-side validation for required fields

### 7. **Styling**
- **CSS classes**: Applying styles through className attributes
- **Component-specific styling**: Each component can have its own visual design

### Getting Started as a New Learner

1. **Explore the code**: Start by looking at src/App.jsx and src/component/LoginForm.jsx`n2. **Run the project**: Use 
pm run dev to see it in action
3. **Experiment**: Try modifying the form validation or adding new features
4. **Learn by doing**: Change the styling, add new inputs, or implement additional functionality

This project provides a solid foundation for understanding React's core concepts while building something practical!
