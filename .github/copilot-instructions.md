# Device Management Frontend

A comprehensive React TypeScript web interface for remote device management systems.

## Project Overview
This is a modern SPA that provides a complete interface for managing remote devices through a REST API backend. Built with React, TypeScript, Tailwind CSS, and includes features like real-time monitoring, command execution, job history, and responsive design with dark/light theme support.

## Key Features
- **Agent Dashboard**: Real-time device monitoring with auto-refresh
- **Command Execution**: Execute commands on remote devices with timeout control
- **Job History**: Complete execution history with advanced filtering
- **Job Details**: Detailed results view with stdout/stderr and metadata
- **Modern UI**: Responsive design with dark/light theme toggle
- **Authentication**: Bearer token-based security
- **Real-time Updates**: Polling-based updates for live data

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS for styling
- React Router for navigation  
- Axios for HTTP client
- Headless UI components
- React Hot Toast notifications
- Date-fns for time handling

## Development Setup
1. Run `npm install` to install dependencies
2. Configure API endpoint in `src/services/api.ts` if needed
3. Run `npm run dev` to start development server
4. Access at http://localhost:5173

## Backend API Integration
- Base URL: http://your-server:8080
- Authentication: Bearer token in Authorization header
- Endpoints: /agents, /jobs, /jobs/{id}, /files/{filename}
- Data models: Agent, Job, JobResult interfaces

The project is fully functional and ready for integration with the Go backend API.