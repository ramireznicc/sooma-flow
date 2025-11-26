# Sooma Flow - AI Assistant Guide

This document provides comprehensive guidance for AI assistants working on the Sooma Flow codebase.

## Project Overview

**Sooma Flow** is a modern business management application built with React, TypeScript, and Vite. It provides dashboard analytics, product management, customer tracking, and billing functionality.

**Version:** 0.1.0 (Initial Release)

## Tech Stack

### Core Technologies
- **React 19.1.1** - UI library with latest features
- **TypeScript 5.9.3** - Type-safe JavaScript
- **Vite 7.1.7** - Fast build tool and dev server
- **React Router DOM 7.9.5** - Client-side routing

### UI & Styling
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Custom CSS Variables** - Theme system in `src/styles/theme.css`
- **Lucide React** - Icon library (0.553.0)
- **Radix UI** - Accessible component primitives

### Data Visualization
- **Recharts 3.4.1** - Chart library for analytics

### Development Tools
- **ESLint 9.36.0** - Linting with TypeScript support
- **PostCSS** - CSS processing with Autoprefixer

## Project Structure

```
sooma-flow/
├── public/                  # Static assets
│   ├── logo.svg            # Main logo
│   ├── logo-small.svg      # Collapsed sidebar logo
│   └── vite.svg            # Vite icon
├── src/
│   ├── assets/             # Images, fonts, etc.
│   ├── components/         # Reusable components
│   │   ├── ui/            # UI primitives (Button, Card, Input, etc.)
│   │   └── *.tsx          # Feature components
│   ├── config/            # Configuration files
│   │   └── menuEntries.ts # Sidebar navigation config
│   ├── contexts/          # React Context providers
│   │   ├── userContext.ts # User context definition
│   │   └── UserProvider.tsx # User context provider
│   ├── data/              # Mock/static data
│   │   ├── customers.ts   # Customer data
│   │   └── products.ts    # Product data
│   ├── hooks/             # Custom React hooks
│   │   └── useUser.ts     # User context hook
│   ├── layouts/           # Layout components
│   │   ├── Layout.tsx     # Main app layout
│   │   ├── Sidebar.tsx    # Navigation sidebar
│   │   ├── Header.tsx     # Page header
│   │   └── Footer.tsx     # Page footer
│   ├── lib/               # Utility functions
│   │   └── utils.ts       # Helper utilities
│   ├── pages/             # Page components (route targets)
│   │   ├── auth/          # Authentication pages
│   │   │   ├── Login.tsx
│   │   │   └── ForgotPassword.tsx
│   │   ├── dashboard/     # Dashboard page
│   │   ├── products/      # Products management
│   │   ├── customers/     # Customer management
│   │   └── settings/      # Settings page
│   ├── styles/            # Global styles
│   │   ├── globals.css    # Global CSS and Tailwind imports
│   │   └── theme.css      # CSS variables for theming
│   ├── App.tsx            # Root component with routing
│   └── main.tsx           # Application entry point
├── index.html             # HTML entry point
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── eslint.config.js       # ESLint configuration
└── postcss.config.js      # PostCSS configuration
```

## Path Aliases

The project uses TypeScript path aliases for cleaner imports. These are configured in both `tsconfig.json` and `vite.config.ts`:

```typescript
// Available aliases:
@/*          → ./src/*
@components/* → ./src/components/*
@pages/*     → ./src/pages/*
@hooks/*     → ./src/hooks/*
@utils/*     → ./src/utils/*
@types/*     → ./src/types/*
@services/*  → ./src/services/*
@layouts/*   → ./src/layouts/*
```

### Import Examples
```typescript
// ✅ Good - Using path aliases
import { Button } from "@components/ui/Button";
import { useUser } from "@hooks/useUser";
import { Dashboard } from "@pages/dashboard/Dashboard";

// ❌ Avoid - Relative paths when aliases exist
import { Button } from "../../../components/ui/Button";
```

## Routing Structure

The application uses React Router v7 with the following routes:

```typescript
/ → Login page (public)
/dashboard → Dashboard (protected)
/products → Products management (protected)
/customers → Customer management (protected)
/settings → Settings page (protected)
/billing → Billing page (planned, in menu but not implemented yet)
```

Protected routes are wrapped in the `<Layout>` component which includes:
- Collapsible sidebar navigation
- Header with page title
- Main content area
- Footer

## Styling System

### Tailwind + CSS Variables Architecture

The project uses a hybrid approach with Tailwind CSS and CSS custom properties for theming:

**Key Files:**
- `src/styles/globals.css` - Global styles, Tailwind directives, animations
- `src/styles/theme.css` - CSS variables for colors, spacing, transitions
- `tailwind.config.js` - Tailwind configuration extending with CSS variables

### Theme Variables

Colors are defined as CSS variables and referenced in Tailwind:

```css
/* CSS Variable (in theme.css) */
--color-primary: #6366f1;

/* Tailwind utility (in tailwind.config.js) */
bg-primary → var(--color-primary)
```

### Common Utility Classes

```css
.surface         → Background + border surface style
.border-subtle   → 1px solid border using theme color
.custom-scrollbar → Styled scrollbar
.fade-in         → Fade in animation
.animate-slide-in → Slide in from right animation
```

### Dark Mode Support

Dark mode is configured with `darkMode: "class"` in Tailwind config. The theme can be toggled by adding/removing the `dark` class on the root element.

## Component Patterns

### UI Components Location

All reusable UI primitives are in `src/components/ui/`:
- `Button.tsx` - Button component with variants
- `Card.tsx` - Card container component
- `Input.tsx` - Form input component
- `Checkbox.tsx` - Checkbox input
- `SearchBar.tsx` - Search input with icon
- `Toast.tsx` - Toast notification component
- `Logo.tsx` - Main logo component
- `LogoSmall.tsx` - Small logo for collapsed sidebar
- `UserBadge.tsx` - User profile badge
- `StatCard.tsx` - Statistics display card
- `ProductTable.tsx` - Product data table

### Component File Structure

Components should follow this pattern:

```typescript
// src/components/ui/Button.tsx
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  // ... other props
}

export function Button({ children, onClick, variant = "primary" }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`transition-colors duration-200 ${variant === "primary" ? "bg-primary" : "bg-surface"}`}
    >
      {children}
    </button>
  );
}
```

### Page Components

Page components are in `src/pages/[feature]/[PageName].tsx`:
- Named exports (e.g., `export function Dashboard()`)
- Should be imported in `App.tsx` for routing
- Use Layout component for consistent structure

## State Management

### Context API Pattern

The project uses React Context for global state:

**User Context Example:**
```typescript
// 1. Define context type (src/contexts/userContext.ts)
interface UserContextType {
  name: string;
  role: string;
  updateUser: (name: string, role: string) => void;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

// 2. Create provider (src/contexts/UserProvider.tsx)
export function UserProvider({ children }) {
  const [name, setName] = useState("User");
  const [role, setRole] = useState("Admin");

  const updateUser = (newName: string, newRole: string) => {
    setName(newName);
    setRole(newRole);
  };

  return (
    <UserContext.Provider value={{ name, role, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

// 3. Create custom hook (src/hooks/useUser.ts)
export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
}
```

### Adding New Context

When adding new global state:
1. Create context definition in `src/contexts/[name]Context.ts`
2. Create provider in `src/contexts/[Name]Provider.tsx`
3. Create hook in `src/hooks/use[Name].ts`
4. Wrap App in the provider in `src/App.tsx`

## Development Workflows

### Available Scripts

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Type check and build for production
npm run lint     # Run ESLint on all files
npm run preview  # Preview production build locally
```

### Development Server

The Vite dev server runs on `http://localhost:5173` with:
- Hot Module Replacement (HMR)
- Fast refresh for React components
- TypeScript type checking
- ESLint integration

### Build Process

Production builds are created with:
```bash
npm run build
```

This runs:
1. TypeScript type checking (`tsc -b`)
2. Vite bundling and optimization
3. Output to `dist/` directory

## TypeScript Configuration

### Strict Mode Enabled

The project uses TypeScript strict mode:
- `strict: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- `noFallthroughCasesInSwitch: true`

### Type Safety Guidelines

1. Always define interfaces for component props
2. Use type annotations for function returns
3. Avoid `any` type - use `unknown` if type is truly unknown
4. Use union types for variants/options

## ESLint Configuration

The project uses ESLint v9 with flat config:
- `@eslint/js` - Core JavaScript rules
- `typescript-eslint` - TypeScript-specific rules
- `eslint-plugin-react-hooks` - React Hooks rules
- `eslint-plugin-react-refresh` - Fast Refresh rules

### Running Linter

```bash
npm run lint  # Check for errors
```

## Git Workflow

### Branch Naming

When working on tasks, use Claude-specific branches:
- Format: `claude/claude-md-[session-id]`
- Example: `claude/claude-md-migg8xjd394281b7-01STSCH9w1GxvwcJi2guLpXq`

### Commit Messages

Write clear, concise commit messages:
```
✅ Good:
- "Add customer search functionality"
- "Fix sidebar collapse animation"
- "Update theme colors for better contrast"

❌ Avoid:
- "Update files"
- "Fix bug"
- "Changes"
```

### Push Requirements

Always push with upstream tracking:
```bash
git push -u origin <branch-name>
```

Branch must start with `claude/` and end with matching session ID.

## Key Files Reference

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and npm scripts |
| `tsconfig.json` | TypeScript configuration with path aliases |
| `vite.config.ts` | Vite bundler configuration |
| `tailwind.config.js` | Tailwind CSS customization |
| `eslint.config.js` | Linting rules |
| `postcss.config.js` | PostCSS plugins (Autoprefixer) |

### Core Application Files

| File | Purpose |
|------|---------|
| `src/main.tsx` | Application entry point |
| `src/App.tsx` | Root component with routing setup |
| `src/styles/globals.css` | Global styles and Tailwind directives |
| `src/styles/theme.css` | CSS variables for theming |
| `src/config/menuEntries.ts` | Sidebar navigation configuration |

### Layout Files

| File | Purpose |
|------|---------|
| `src/layouts/Layout.tsx` | Main layout wrapper with sidebar |
| `src/layouts/Sidebar.tsx` | Collapsible navigation sidebar |
| `src/layouts/Header.tsx` | Page header component |
| `src/layouts/Footer.tsx` | Page footer component |

## Best Practices for AI Assistants

### When Making Changes

1. **Read Before Writing**
   - Always read files before modifying them
   - Understand existing patterns and conventions
   - Check related files for context

2. **Follow Existing Patterns**
   - Match the coding style of surrounding code
   - Use the same component patterns as existing components
   - Maintain consistency with existing naming conventions

3. **Use Path Aliases**
   - Always use path aliases (`@components`, `@pages`, etc.)
   - Avoid relative paths when aliases exist

4. **Type Safety**
   - Define TypeScript interfaces for all props
   - Avoid using `any` type
   - Ensure strict type checking passes

5. **Styling Approach**
   - Use Tailwind utility classes for styling
   - Reference CSS variables for theme colors
   - Add custom utilities to `globals.css` if needed
   - Never use inline styles unless absolutely necessary

6. **Component Organization**
   - Put reusable UI components in `src/components/ui/`
   - Put page-specific components in the page directory
   - Keep components small and focused

7. **Testing Changes**
   - Run `npm run lint` after making changes
   - Run `npm run build` to ensure no type errors
   - Test in development mode with `npm run dev`

### Common Tasks

#### Adding a New Page

1. Create page component in `src/pages/[feature]/[Name].tsx`
2. Add route to `src/App.tsx`
3. Add menu entry to `src/config/menuEntries.ts` if needed
4. Use Layout wrapper for consistent structure

#### Adding a New UI Component

1. Create component in `src/components/ui/[Name].tsx`
2. Define TypeScript interface for props
3. Use Tailwind classes for styling
4. Export as named export

#### Modifying Styles

1. For theme colors: Edit `src/styles/theme.css`
2. For global utilities: Edit `src/styles/globals.css`
3. For Tailwind config: Edit `tailwind.config.js`
4. For component styles: Use Tailwind classes in JSX

#### Adding Dependencies

```bash
npm install [package-name]
```

Update package.json automatically. Avoid installing packages that conflict with existing ones.

### What NOT to Do

❌ Don't create files without reading existing ones first
❌ Don't use relative paths when aliases exist
❌ Don't add dependencies without justification
❌ Don't modify build configuration without understanding impact
❌ Don't commit directly to main branch
❌ Don't use inline styles without good reason
❌ Don't ignore TypeScript errors
❌ Don't skip linting checks

### Debugging Tips

1. **TypeScript Errors**: Check `tsconfig.json` path aliases match imports
2. **Import Errors**: Verify path aliases in both `tsconfig.json` and `vite.config.ts`
3. **Styling Issues**: Check CSS variable definitions in `theme.css`
4. **Routing Issues**: Verify route paths in `App.tsx` and menu entries
5. **Build Errors**: Run `npm run build` to see detailed error messages

## Additional Notes

### Font Family

The project uses **Ubuntu** as the primary font family, loaded from Google Fonts:
```css
font-family: "Ubuntu", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
```

### Icons

Icons are from **Lucide React**. Import from `lucide-react`:
```typescript
import { LayoutDashboard, Package, Users } from "lucide-react";
```

### Responsive Design

The application is built with responsive design in mind:
- Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`)
- Test on different screen sizes
- Sidebar collapses on smaller screens

### Browser Support

Target browsers specified in TypeScript config:
- ES2020 features
- Modern browsers with DOM support
- No legacy browser support needed

## Questions or Issues?

When uncertain about:
- **Code patterns**: Look at existing similar components
- **Styling approach**: Check `src/styles/globals.css` and existing components
- **Project structure**: Refer to this document's structure section
- **Dependencies**: Check `package.json` for versions and what's already installed

## Version History

- **v0.1.0** (Initial Release) - Basic dashboard, products, customers, and settings functionality
  - Commit: bd2ab7d "Initial commit: Sooma Flow v0.1.0"
  - Recent updates: Header and sidebar logo with hover effects

---

**Last Updated**: 2025-11-26
**Document Version**: 1.0.0
