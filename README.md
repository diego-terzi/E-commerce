# E-commerce Web App — React + Express.js + MySQL

![CI](https://github.com/diego-terzi/E-commerce/actions/workflows/ci.yml/badge.svg)
![License](https://img.shields.io/github/license/diego-terzi/E-commerce)
![Last Commit](https://img.shields.io/github/last-commit/diego-terzi/E-commerce)

A full-stack e-commerce web application built with React, Express.js, and MySQL.
Users can browse a product catalog, manage a shopping cart, register and log in with
JWT-based authentication, and complete purchases via PayPal.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the App](#running-the-app)
- [API Reference](#api-reference)
- [Contributing](#contributing)
- [License](#license)

## Features

- Product catalog with category filtering
- Shopping cart with add, update quantity, and remove
- User registration and login with JWT authentication
- Email confirmation on registration (Gmail SMTP via Nodemailer)
- PayPal payment integration
- Admin/user role separation via JWT claims
- Responsive UI built with Tailwind CSS and Headless UI

## Tech Stack

| Layer          | Technology                                           |
|----------------|------------------------------------------------------|
| Frontend       | React 18, React Router v6, Tailwind CSS, Headless UI |
| Backend        | Node.js, Express.js 4                                |
| Database       | MySQL                                                |
| Authentication | JSON Web Tokens (JWT), bcrypt                        |
| Payments       | PayPal REST SDK (`@paypal/react-paypal-js`)          |
| Email          | Nodemailer (Gmail SMTP)                              |

## Prerequisites

- Node.js >= 14
- npm >= 6
- MySQL >= 5.7

## Installation

### 1. Clone the repository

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

See [Environment Variables](#environment-variables) below.

## Environment Variables

Create a `.env` file in the **project root** (same level as `server/`):

| Variable     | Description                            | Example                      |
|--------------|----------------------------------------|------------------------------|
| `DB_HOST`    | MySQL host                             | `localhost`                  |
| `DB_USER`    | MySQL username                         | `root`                       |
| `DB_PASS`    | MySQL password                         | `your_password`              |
| `DB_NAME`    | MySQL database name                    | `ecommerce_db`               |
| `JWT_SECRET` | Secret key for signing JWT tokens      | `a_long_random_string`       |
| `MAIL`       | Gmail address used for sending emails  | `you@gmail.com`              |
| `PASSWORD`   | Gmail App Password (not login password)| `xxxx xxxx xxxx xxxx`        |

> For `PASSWORD`, generate a [Gmail App Password](https://myaccount.google.com/apppasswords) —
> do not use your regular Gmail login password.

## Running the App

**Start the backend** (runs on port 5000):

```bash
node server/server.js
```

**Start the frontend** (runs on port 3000):

```bash
cd client && npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Reference

All endpoints are prefixed with `/api`.

| Method | Endpoint        | Description                         |
|--------|-----------------|-------------------------------------|
| GET    | `/products`     | List products with optional filters |
| GET    | `/product/:id`  | Get a single product by ID          |
| POST   | `/register`     | Register a new user                 |
| POST   | `/login`        | Login and receive a JWT             |
| POST   | `/verifyToken`  | Check whether a JWT is still valid  |
| POST   | `/cart`         | Get the current user's cart         |
| POST   | `/cart/add`     | Add a product to the cart           |
| POST   | `/cart/update`  | Update item quantity in cart        |
| POST   | `/cart/remove`  | Remove an item from the cart        |
| POST   | `/purchaseCart` | Complete the purchase               |

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for development
setup instructions and the contribution workflow.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
