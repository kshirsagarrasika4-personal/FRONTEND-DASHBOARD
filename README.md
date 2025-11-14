Setup instructions :
1. Prerequisites
    Node.js (version you used)
    npm or yarn

2. Installation
   git clone 
   cd FrontEND-DASHBOARD
   npm install

3. Run the project
  npm run dev

4. Run the tests
   npm test


  Explanation of Technical Choices
1. React + Hooks

   -Lightweight

   -Good for modular dashboard logic

   -useEffect, useState simplify async + state management

2. lodash.debounce

   -For efficient search input handling

   -Prevents excessive API calls/re-renders

3. Axios / fetch wrapper (if applicable)

   -Clean separation of API logic

   -Easier to mock or replace later

4. Component-driven architecture

   -Dashboard is broken into reusable components (tables, search bar, theme toggle)

   -Helps maintainability and scaling

5. Vite

  -Faster dev server & build performance

  -Great for modern React apps

6. Jest + React Testing Library (optional mention)

  -Allows basic unit tests

AI Usage Notes

- Helped with initial boilerplate setup.
- Helped refine component patterns.


Scaling & Team Practices Overview

 1. Code Organization for Scaling

 2. Feature-based folder structure

 3. Separation of concerns (API / components)

 4. Debounced search improves performance

 5. API layer is easily replaceable with caching or pagination


 Future Enhancements


Add global state management (Zustand / Redux)

Add storybook for components

Add pagination from backend