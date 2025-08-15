# VoiSek Web Portal

This project is a web portal for VoisekB2C built with Next.js 15+, TypeScript, Tailwind CSS v4, and Redux for comprehensive global state management. It features internationalization support with English and Spanish translations and adopts a scalable folder structure designed to efficiently manage API integrations and enhance maintainability.

## 🚀 Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

Ensure you have the following installed on your system:

- Node.js (v20+ recommended)
- npm

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd voisek-webPortal
   ```

3. Install dependencies:
   ```
   npm install
   ```

### Running the Project

The project supports multiple environments. Choose the appropriate command based on your needs:

#### Development Environment

```bash
# Default development environment
npm run dev

# Specific environments
npm run dev:dev    # Development API
npm run dev:stage  # Staging API
npm run dev:prod   # Production API
npm run dev:demo   # Demo API
```

The application will be accessible at http://localhost:3000.

### Building for Production

For a production-ready build:

```bash
# Default build
npm run build

# Environment-specific builds
npm run build:dev    # Development API
npm run build:stage  # Staging API
npm run build:prod   # Production API
npm run build:demo   # Demo API
```

### Starting the Production Server

```bash
# Default start
npm start

# Environment-specific starts
npm start:dev    # Development API
npm start:stage  # Staging API
npm start:prod   # Production API
npm start:demo   # Demo API
```

## 📚 Key Features

- **Modern Tech Stack**: Next.js 15+, React 19, TypeScript, Tailwind CSS 4
- **Internationalization**: Support for multiple languages (English, Spanish)
- **Environment Configuration**: Easy switching between development, staging, and production environments
- **UI Components**: Utilizes Radix UI components for accessible interface elements
- **State Management**: Redux Toolkit for efficient global state management
- **Form Handling**: React Hook Form with Zod validation
- **API Integration**: Axios for API requests with custom instance configuration
- **Authentication**: Next-Auth integration for secure user authentication
- **Data Visualization**: Chart.js and Recharts for data visualization components

## 🚀 Deployment with AWS Amplify

This project is configured for deployment with AWS Amplify using branch-specific environment configurations:

| Branch   | Environment | API Endpoint               |
|----------|-------------|---------------------------|
| `main`   | Production  | https://api.voisek.net    |
| `stage`  | Staging     | https://stag.api.voisek.net |
| `develop`| Development | https://dev.api.voisek.net  |
| `main`*  | Demo        | https://demo.api.voisek.net |

AWS Amplify automatically detects the branch being deployed and uses the appropriate environment configuration. The `NEXT_PUBLIC_API_BASE_URL` environment variable has been directly configured in AWS Amplify for each branch:

- `main` branch uses `NEXT_PUBLIC_API_BASE_URL=https://api.voisek.net`
- `stage` branch uses `NEXT_PUBLIC_API_BASE_URL=https://stag.api.voisek.net`
- `develop` branch uses `NEXT_PUBLIC_API_BASE_URL=https://dev.api.voisek.net`
- `main` branch (in Demo app) uses `NEXT_PUBLIC_API_BASE_URL=https://demo.api.voisek.net`

**Note:** The Demo environment is configured in a separate AWS Amplify app that is connected to the same repository and uses the `main` branch but with different environment variables.

This configuration allows for a standard build command (`npm run build`) to be used across all branches, with the correct API endpoint being automatically selected based on the deployment branch and Amplify app.