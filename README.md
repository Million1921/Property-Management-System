# Property Management System

A comprehensive and professional web application designed to streamline the management of properties, tenants, payments, and maintenance requests. Built with modern web technologies to ensure a fast, responsive, and intuitive user experience.

## 🚀 Features

*   **Authentication**: Secure login system to protect your data.
*   **Dashboard**: Get a real-time overview of your properties, occupancy rates, and recent activities.
*   **Property Management**: Easily add, edit, and list properties with detailed information.
*   **Tenant Management**: Manage tenant profiles, lease agreements, and contact details.
*   **Financials & Payments**: Track rent payments, generate invoices, and view financial summaries.
*   **Maintenance Tracking**: Log and monitor maintenance requests to ensure timely resolution.
*   **Reports**: Generate detailed reports for analytics and record-keeping (exportable to CSV).
*   **Settings**: Customize application preferences, including theme selection (Dark/Light mode).
*   **Responsive Design**: Fully responsive interface that works seamlessly on desktop and tablet devices.

## 🛠️ Tech Stack

This project is built using the following technologies:

*   **Frontend**: [React](https://react.dev/) (v19)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Routing**: [React Router](https://reactrouter.com/)
*   **Linting**: [ESLint](https://eslint.org/)

## 📂 Project Structure

```bash
src/
├── assets/         # Static assets like images and icons
├── components/     # Reusable UI components (Sidebar, Header, Cards, etc.)
├── pages/          # Main application pages (Dashboard, Properties, Login, etc.)
├── utils/          # Helper functions and contexts (ThemeContext)
├── App.jsx         # Main application component with routing logic
└── main.jsx        # Entry point of the application
```

## ⚡ Getting Started

Follow these steps to set up the project locally.

### Prerequisites

*   Node.js (v16 or higher recommended)
*   npm (or yarn/pnpm)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd property-management-system
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open your browser:**
    Navigate to `http://localhost:5173` to view the application.

## 📜 Scripts

*   `npm run dev`: Starts the development server.
*   `npm run build`: Builds the app for production.
*   `npm run lint`: Runs ESLint to check for code quality issues.
*   `npm run preview`: Locally preview the production build.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
