# Contributing

Thank you for your interest in contributing to this project.

## Prerequisites

- Node.js >= 14
- npm >= 6
- MySQL >= 5.7
- Git

## Development Setup

### 1. Fork and clone

```bash
git clone https://github.com/diego-terzi/E-commerce.git
cd E-commerce
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Install frontend dependencies

```bash
cd client && npm install && cd ..
```

### 4. Set up the database

Create a MySQL database and import the schema:

```bash
mysql -u your_user -p your_database < interrupt21h.sql
```

### 5. Configure environment variables

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASS=your_mysql_password
DB_NAME=your_database_name
JWT_SECRET=your_jwt_secret_key
MAIL=your_gmail_address@gmail.com
PASSWORD=your_gmail_app_password
```

### 6. Start the servers

Backend (runs on port 5000):

```bash
node server/server.js
```

Frontend (runs on port 3000):

```bash
cd client && npm start
```

## Workflow

1. Create a branch from `main`: `git checkout -b feat/your-feature`
2. Make your changes
3. Run the frontend tests: `cd client && npm test`
4. Commit using descriptive messages (e.g., `feat(cart): add quantity validation`)
5. Open a pull request against `main`

## Code Style

- JavaScript: follow existing patterns in the codebase
- Keep functions small and focused
- Comment the *why*, not the *what*

## Reporting Bugs

Open an issue using the [Bug Report](.github/ISSUE_TEMPLATE/bug_report.yml) template.

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md).
