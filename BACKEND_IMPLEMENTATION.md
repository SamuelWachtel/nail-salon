# Cursor Nails Backend Implementation Guide

This guide will help you implement a backend API that matches the OpenAPI specification for your Cursor Nails React application.

## 📋 Overview

The API provides endpoints for:
- **Services**: Nail services and add-ons
- **Team**: Team member information
- **Contact**: Contact info, social links, and form submissions
- **Reservations**: Appointment booking and time slot management

## 🚀 Quick Start

### 1. Choose Your Backend Technology

**Recommended Options:**
- **Node.js + Express** (JavaScript/TypeScript)
- **Python + FastAPI** (Python)
- **Go + Gin** (Go)
- **C# + ASP.NET Core** (C#)
- **Java + Spring Boot** (Java)

### 2. Use the OpenAPI Specification

The `openapi-spec.yaml` file contains the complete API specification. You can:

- **Generate code** using OpenAPI generators
- **Import into tools** like Swagger UI, Postman, or Insomnia
- **Use as documentation** for your development team

## 🛠️ Implementation Examples

### Node.js + Express Example

```bash
# Install dependencies
npm init -y
npm install express cors helmet morgan dotenv
npm install --save-dev @types/node @types/express nodemon

# Install OpenAPI tools
npm install swagger-ui-express swagger-jsdoc
```

**Basic server setup:**
```javascript
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// Routes
app.use('/services', require('./routes/services'));
app.use('/team', require('./routes/team'));
app.use('/contact', require('./routes/contact'));
app.use('/reservations', require('./routes/reservations'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

**Example service route:**
```javascript
// routes/services.js
const express = require('express');
const router = express.Router();

// Mock data (replace with database)
const services = [
  {
    id: 1,
    name: 'Classic Manicure',
    description: 'Traditional manicure with nail shaping, cuticle care, and polish application',
    price: 35,
    duration: '30 min',
    icon: '💅',
    features: ['Nail Shaping', 'Cuticle Care', 'Polish Application', 'Hand Massage'],
    category: 'manicure',
    isActive: true
  }
  // ... more services
];

// GET /services
router.get('/', (req, res) => {
  const { category, isActive } = req.query;
  
  let filteredServices = services;
  
  if (category) {
    filteredServices = filteredServices.filter(s => s.category === category);
  }
  
  if (isActive !== undefined) {
    filteredServices = filteredServices.filter(s => s.isActive === (isActive === 'true'));
  }
  
  res.json(filteredServices);
});

// GET /services/:id
router.get('/:id', (req, res) => {
  const service = services.find(s => s.id === parseInt(req.params.id));
  
  if (!service) {
    return res.status(404).json({
      error: 'NOT_FOUND',
      message: 'Service not found'
    });
  }
  
  res.json(service);
});

module.exports = router;
```

### Python + FastAPI Example

```bash
# Install dependencies
pip install fastapi uvicorn pydantic python-multipart

# Install OpenAPI tools
pip install python-multipart
```

**Basic server setup:**
```python
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

app = FastAPI(
    title="Cursor Nails API",
    description="API for Cursor Nails salon management system",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Your React app
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class Service(BaseModel):
    id: int
    name: str
    description: str
    price: float
    duration: str
    icon: str
    features: List[str]
    category: str
    isActive: bool

# Mock data
services = [
    Service(
        id=1,
        name="Classic Manicure",
        description="Traditional manicure with nail shaping, cuticle care, and polish application",
        price=35.0,
        duration="30 min",
        icon="💅",
        features=["Nail Shaping", "Cuticle Care", "Polish Application", "Hand Massage"],
        category="manicure",
        isActive=True
    )
]

@app.get("/services", response_model=List[Service])
async def get_services(category: Optional[str] = None, is_active: Optional[bool] = None):
    filtered_services = services
    
    if category:
        filtered_services = [s for s in filtered_services if s.category == category]
    
    if is_active is not None:
        filtered_services = [s for s in filtered_services if s.isActive == is_active]
    
    return filtered_services

@app.get("/services/{service_id}", response_model=Service)
async def get_service(service_id: int):
    service = next((s for s in services if s.id == service_id), None)
    
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    
    return service

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=3001)
```

## 🗄️ Database Design

### Recommended Database Schema

```sql
-- Services table
CREATE TABLE services (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    duration VARCHAR(20) NOT NULL,
    icon VARCHAR(10) NOT NULL,
    category VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Service features (many-to-many)
CREATE TABLE service_features (
    id SERIAL PRIMARY KEY,
    service_id INTEGER REFERENCES services(id),
    feature VARCHAR(100) NOT NULL
);

-- Team members
CREATE TABLE team_members (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    position VARCHAR(100) NOT NULL,
    experience VARCHAR(50) NOT NULL,
    image_url TEXT,
    bio TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Team member specialties
CREATE TABLE team_specialties (
    id SERIAL PRIMARY KEY,
    team_member_id INTEGER REFERENCES team_members(id),
    specialty VARCHAR(100) NOT NULL
);

-- Team member working days
CREATE TABLE team_working_days (
    id SERIAL PRIMARY KEY,
    team_member_id INTEGER REFERENCES team_members(id),
    day VARCHAR(20) NOT NULL
);

-- Contact information
CREATE TABLE contact_info (
    id SERIAL PRIMARY KEY,
    type VARCHAR(20) NOT NULL CHECK (type IN ('address', 'phone', 'email')),
    icon VARCHAR(10) NOT NULL,
    title VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT true
);

-- Contact details
CREATE TABLE contact_details (
    id SERIAL PRIMARY KEY,
    contact_info_id INTEGER REFERENCES contact_info(id),
    detail TEXT NOT NULL,
    order_index INTEGER DEFAULT 0
);

-- Social links
CREATE TABLE social_links (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    icon VARCHAR(10) NOT NULL,
    url TEXT NOT NULL,
    color VARCHAR(7) NOT NULL,
    is_active BOOLEAN DEFAULT true
);

-- Working hours
CREATE TABLE working_hours (
    id SERIAL PRIMARY KEY,
    day VARCHAR(20) NOT NULL,
    open_time VARCHAR(20),
    close_time VARCHAR(20),
    is_open BOOLEAN DEFAULT true
);

-- Time slots
CREATE TABLE time_slots (
    id SERIAL PRIMARY KEY,
    time VARCHAR(20) NOT NULL,
    is_available BOOLEAN DEFAULT true
);

-- Reservations
CREATE TABLE reservations (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    service_id INTEGER REFERENCES services(id),
    artist_id INTEGER REFERENCES team_members(id),
    date DATE NOT NULL,
    time_slot VARCHAR(20) NOT NULL,
    notes TEXT,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Reservation add-ons
CREATE TABLE reservation_addons (
    id SERIAL PRIMARY KEY,
    reservation_id INTEGER REFERENCES reservations(id),
    addon_id INTEGER REFERENCES services(id)
);

-- Contact form submissions
CREATE TABLE contact_submissions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔐 Authentication & Security

### Optional API Key Authentication

```javascript
// Middleware for API key authentication
const authenticateApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({
      error: 'UNAUTHORIZED',
      message: 'Invalid API key'
    });
  }
  
  next();
};

// Apply to protected routes
app.use('/admin', authenticateApiKey);
```

### CORS Configuration

```javascript
// Configure CORS for your React app
app.use(cors({
  origin: [
    'http://localhost:3000',           // Development
    'https://cursornails.com',         // Production
    'https://www.cursornails.com'      // Production www
  ],
  credentials: true
}));
```

## 📧 Email Integration

### Contact Form Email

```javascript
// Using Nodemailer for contact form emails
const nodemailer = require('nodemailer');

const sendContactEmail = async (formData) => {
  const transporter = nodemailer.createTransporter({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const mailOptions = {
    from: process.env.FROM_EMAIL,
    to: process.env.TO_EMAIL,
    subject: `Contact Form: ${formData.subject}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${formData.name}</p>
      <p><strong>Email:</strong> ${formData.email}</p>
      <p><strong>Subject:</strong> ${formData.subject}</p>
      <p><strong>Message:</strong></p>
      <p>${formData.message}</p>
    `
  };

  await transporter.sendMail(mailOptions);
};
```

### Reservation Confirmation Email

```javascript
const sendReservationConfirmation = async (reservationData) => {
  const mailOptions = {
    from: process.env.FROM_EMAIL,
    to: reservationData.customerEmail,
    subject: 'Reservation Confirmation - Cursor Nails',
    html: `
      <h2>Reservation Confirmed!</h2>
      <p>Dear ${reservationData.customerName},</p>
      <p>Your reservation has been confirmed for:</p>
      <ul>
        <li><strong>Date:</strong> ${reservationData.date}</li>
        <li><strong>Time:</strong> ${reservationData.timeSlot}</li>
        <li><strong>Service:</strong> ${reservationData.serviceName}</li>
        <li><strong>Artist:</strong> ${reservationData.artistName}</li>
      </ul>
      <p>We look forward to seeing you!</p>
    `
  };

  await transporter.sendMail(mailOptions);
};
```

## 🚀 Deployment

### Environment Variables

```bash
# .env file
NODE_ENV=production
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/cursor_nails
API_KEY=your-secret-api-key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=noreply@cursornails.com
TO_EMAIL=info@cursornails.com
```

### Docker Example

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3001

CMD ["npm", "start"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://user:password@db:5432/cursor_nails
    depends_on:
      - db
  
  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=cursor_nails
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## 🧪 Testing

### API Testing with Postman

1. **Import the OpenAPI spec** into Postman
2. **Create a collection** for Cursor Nails API
3. **Set up environment variables** for different servers
4. **Test all endpoints** with sample data

### Automated Testing

```javascript
// Using Jest and Supertest
const request = require('supertest');
const app = require('../app');

describe('Services API', () => {
  test('GET /services returns all services', async () => {
    const response = await request(app)
      .get('/services')
      .expect(200);
    
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  test('GET /services/:id returns specific service', async () => {
    const response = await request(app)
      .get('/services/1')
      .expect(200);
    
    expect(response.body.id).toBe(1);
    expect(response.body.name).toBe('Classic Manicure');
  });
});
```

## 📚 Additional Resources

- **OpenAPI Documentation**: https://swagger.io/specification/
- **Swagger UI**: https://swagger.io/tools/swagger-ui/
- **Postman**: https://www.postman.com/
- **Insomnia**: https://insomnia.rest/

## 🔄 Next Steps

1. **Choose your backend technology stack**
2. **Set up your development environment**
3. **Implement the API endpoints** following the OpenAPI spec
4. **Set up a database** and implement data persistence
5. **Add authentication** if needed
6. **Test thoroughly** with your React frontend
7. **Deploy to production**

## 📞 Support

If you need help implementing any part of the backend:

1. **Check the OpenAPI specification** for endpoint details
2. **Review the mock data** in your React app's `api.ts` file
3. **Test with Postman** using the provided examples
4. **Refer to the database schema** for data structure

The OpenAPI specification ensures your backend will be fully compatible with your React frontend!
