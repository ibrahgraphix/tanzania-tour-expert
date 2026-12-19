# Tanzania Tour Expert

A responsive tourism website showcasing Tanzania's tour packages, destinations, and travel experiences. Built with React, TypeScript, and Vite, the application provides visitors with an interactive way to explore tour information and submit enquiries through WhatsApp.

**Repository:** [tanzania-tour-expert](https://github.com/ibrahgraphix/tanzania-tour-expert)

---

## 1. Project Overview

Tanzania Tour Expert is a frontend web application designed to present Tanzania's tourism offerings through a structured and responsive digital experience.

The platform allows visitors to explore available tour packages, discover destinations, learn about the company, review frequently asked questions, and contact the business.

The application focuses on clear information presentation, responsive layouts, interactive navigation, and a simplified enquiry process.

## 2. Core Features

### Tour Packages
- Displays available tour packages with descriptions and pricing information.
- Presents package duration, routes, and itineraries.
- Shows accommodation information.
- Separates included and excluded services.

### Destination Discovery
- Showcases selected destinations across Tanzania.
- Provides destination descriptions and detailed information.
- Uses destination imagery to support visual exploration.

### Interactive Navigation
- Provides navigation between the main website sections.
- Includes a responsive mobile navigation menu.
- Automatically scrolls to the top when switching views.

### Contact and Enquiry
- Collects visitor contact and travel information.
- Supports enquiries about tour interests and travel dates.
- Generates a formatted WhatsApp message from the submitted form.
- Opens WhatsApp with the enquiry message prefilled.

### Additional Functionality
- Frequently Asked Questions section with expandable answers.
- About and Contact sections.
- Scroll-aware navigation.
- Animated interface transitions and reveal effects.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based UI development |
| TypeScript | Static typing and maintainability |
| Vite 6 | Development server and build tooling |
| Tailwind CSS 4 | Responsive styling |
| Motion | UI animations and transitions |
| Lucide React | Interface icons |
| React DOM | Rendering React components |
| npm | Dependency management |

## 4. System Architecture

The application follows a frontend-focused architecture. React manages the interface, navigation state, page rendering, and user interactions.

Website content, including tour packages, destinations, and FAQs, is defined within the frontend application.

The contact workflow hands enquiries over to WhatsApp rather than submitting them to a custom backend.

```mermaid
flowchart TD
    A[Website Visitor] --> B[Browser]
    B --> C[React Application]
    C --> D[Navigation and UI State]
    D --> E[Page Components]
    E --> F[Tour Package Data]
    E --> G[Destination Data]
    E --> H[FAQ Data]
    E --> I[Local Image Assets]
    E --> J[Contact Form]
    J --> K[WhatsApp Message Generation]
    K --> L[WhatsApp]
```

## 5. Frontend Architecture

The application uses React components to organize the user interface and separate individual website sections.

### Application Entry Point

`src/main.tsx` is the application entry point. It initializes React, renders the main `App` component, and loads the global stylesheet.

### Main Application

`src/App.tsx` manages the main application interface and navigation state.

It handles:
- Current page selection.
- Selected destination details.
- Navigation between website sections.
- Scroll-to-top behaviour.
- Shared interface interactions.

### Styling

`src/index.css` contains global styles and styling configuration used throughout the application.

Tailwind CSS supports utility-based styling and responsive layouts.

## 6. Navigation and Page Management

The application manages navigation using React state rather than a dedicated routing library.

The main website views include:

- Home
- Tours
- Discoveries
- Discovery Details
- FAQs
- About
- Contact

The selected view determines which section is displayed.

Destination selection also uses application state to display the corresponding destination details.

## 7. Data Architecture

The website uses frontend-defined data structures to organize its tourism content.

### Tour Package Data

Tour information is represented through structured TypeScript data, including:

- Tour ID
- Name and subtitle
- Country
- Duration
- Route
- Price
- Tagline
- Detailed description
- Included services
- Excluded services
- Accommodation information
- Image references

### Destination Data

Destination information includes identifiers, titles, descriptions, detailed descriptions, visual styling information, and image references.

Destinations featured include:

- Arusha
- Chemka Hot Springs
- Tarangire National Park
- Ngorongoro Crater
- Mount Kilimanjaro
- Zanzibar

### FAQ Data

Frequently asked questions and their corresponding answers are defined within the frontend application and displayed through an expandable interface.

**Architecture note:** The inspected implementation uses frontend-defined content. A connected database or backend content-management system is not part of the documented application architecture.

## 8. Contact and WhatsApp Integration

The contact form provides a direct communication workflow between website visitors and the business.

### Enquiry Information

The form collects:
- Full name
- Email address
- Phone number
- Tour interest
- Travel dates
- Number of travellers
- Additional message

### Enquiry Workflow

1. The visitor completes the contact form.
2. The application collects the entered information.
3. A formatted enquiry message is generated.
4. The message is URL-encoded.
5. WhatsApp opens with the message prefilled.
6. The visitor can review and send the enquiry through WhatsApp.

This approach provides a lightweight enquiry process without requiring a custom enquiry API.

**Important:** The application does not implement a backend enquiry submission or database-based enquiry storage.

## 9. Responsive UI and User Experience

The application is designed to support different screen sizes, including desktop, tablet, and mobile devices.

User experience considerations include:

- Responsive page layouts.
- Mobile navigation.
- Consistent typography.
- Reusable interface components.
- Interactive navigation.
- Motion-based transitions.
- Scroll-triggered reveal animations.

The application uses the Cormorant Garamond and Inter font families to establish its visual typography.

Intersection Observer is used for scroll-based reveal behaviour.

## 10. Project Structure

The following is a high-level representation of the project structure:

```text
tanzania-tour-expert/
├── public/
│   └── logo.jpeg
├── src/
│   ├── assets/
│   │   └── images/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

The `src/assets/images/` directory contains the visual assets used throughout the website.

## 11. Environment Configuration

The project uses Vite for frontend development and build configuration.

The inspected application entry point does not establish a requirement for a backend service or database connection.

If environment-specific configuration is introduced in future development, sensitive values should be stored in environment variables rather than committed to the repository.

Any credentials exposed to browser-side code should be treated as public.

## 12. Local Development

### Prerequisites

Ensure the following are installed:

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/ibrahgraphix/tanzania-tour-expert.git
```

### Navigate to the Project

```bash
cd tanzania-tour-expert
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

The Vite development server is configured to use port `3000`.

Open the local address displayed in the terminal to access the application.

## 13. Testing, Build and Deployment

### TypeScript Validation

```bash
npm run lint
```

This runs TypeScript validation using the configured TypeScript compiler without emitting build files.

### Production Build

```bash
npm run build
```

Vite generates the production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

This starts a local preview of the generated production build.

### Deployment

The generated `dist/` directory can be deployed to a static hosting provider that supports Vite production builds.

No specific production hosting provider or automated CI/CD pipeline is documented here.

## 14. Engineering Considerations and Future Improvements

The current implementation provides a lightweight frontend experience with a direct WhatsApp enquiry workflow.

Potential improvements include:

- **Backend Integration:** Introduce an API for managing enquiries and business content.
- **Database Integration:** Store tour packages, destinations, and customer enquiries in a structured database.
- **Content Management:** Develop an administrative interface for updating tourism information without modifying frontend code.
- **Form Validation:** Introduce more comprehensive client-side and server-side validation.
- **Booking Management:** Develop a structured booking workflow with enquiry tracking and booking status management.
- **SEO Improvements:** Enhance metadata, structured data, and search engine visibility.
- **Automated Testing:** Introduce component and end-to-end testing.
- **Performance Optimization:** Optimize image delivery, loading strategies, and application performance.

These are proposed improvements, not features currently claimed as implemented.

## 15. Author

**Ibrahim Suphian Shelukindo**

Full-Stack Developer

- GitHub: [@ibrahgraphix](https://github.com/ibrahgraphix)
- LinkedIn: [@ibrahim-shelukindo](https://www.linkedin.com/in/ibrahim-shelukindo-a8a496225/)

---

*Building practical digital experiences that connect businesses with their customers.*
