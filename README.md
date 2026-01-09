# Bookstore Inventory API

A Node.js + Express backend for managing bookstores, books, and authors.  
Supports CSV uploads, inventory management, and PDF report generation.

---

## Features

- **CRUD operations** for Stores, Books, and Authors  
- **CSV upload** for bulk inventory import  
- **Many-to-Many** relationship: Stores ↔ Books with inventory data  
- **Generate PDF reports** for top priciest books and prolific authors per store  
- **Validation** for CSV headers, store ID, and inventory data  
- **Sequelize ORM** for database management  
- **PostgreSQL** as the database backend  
- **Docker-ready** for easy deployment  

---

## Tech Stack

- Node.js & Express  
- Sequelize ORM  
- PostgreSQL  
- PDFKit for report generation  
- Docker & Docker Compose  

---

## Project Structure

    ├── config/         # Database & initialization configs
    ├── models/         # Sequelize models and relations
    ├── routes/         # Express routes
    ├── controllers/    # Route handlers / business logic
    ├── utils/          # Helper functions
    ├── package.json
    ├── .gitignore
    ├── .app.js
    └── server.js
 
## Installation

    Clone the repo:
    
    git clone https://github.com/Mostafamaag/ovarc-task
    cd ovarc-task

    Install dependencies:
    npm install

Setup environment variables (.env):

    DB_HOST=localhost or postgres (docker container name)
    DB_USER=postgres
    DB_PASSWORD=password
    DB_NAME=postgres
    DB_PORT=5432
    PORT=3000


Running the Project
Locally

    npm run start

Server will run on: http://localhost:3000/api/...

Using Docker

    docker compose up --build



API Endpoints
Inventory

Upload CSV

    POST /api/inventory/upload


CSV Format:

    store_name, store_address, book_name, pages, author_name, price, logo


Download Store Report

    GET /api/store/:id/download-report



