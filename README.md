# SwiftParcel — Courier Booking & Tracking System

**ITUE301: Advanced Web Development Frameworks | Practical Examination | Set A**

A full-stack courier booking and parcel tracking application built using React, Node.js, Express.js and MongoDB. Customers can register, log in, book parcels, track their parcels and cancel eligible bookings. Agents can manage parcel delivery status and hub operations.

---

## 1. Project Information

| Field | Details |
|---|---|
| Project Name | SwiftParcel |
| Student Name | Tisha Soni |
| Roll Number | 24DCE138 |
| Batch | C |
| Course | B.Tech Computer Engineering |
| Semester | 5 |
| Subject | ITUE301 — Advanced Web Development Frameworks |
| Examination | Set A |
| University | CHARUSAT |
| Repository | [SwiftParcel GitHub Repository](https://github.com/tisha1406/itue301-exam-24dce138_tisha-c) |

---

## 2. Project Overview

SwiftParcel is a courier booking and tracking system that provides separate functionality for customers and delivery agents.

### Customer Features
- Customer registration and login.
- JWT-based authentication.
- Book a parcel by selecting an origin hub, destination city, weight and service type.
- Automatic delivery charge calculation.
- View personal parcel bookings.
- Filter parcels by delivery status.
- Cancel parcels that are still in the booked state.
- View parcel tracking IDs and delivery information.

### Agent Features
- Role-based access to the Agent Panel.
- Update parcel delivery status.
- Manage hub operational status.

### Technical Features
- React component-based frontend.
- Protected routes using React Router.
- Lazy loading of the Agent Panel.
- REST API integration.
- MongoDB database with Mongoose validation.
- Password hashing using bcryptjs.
- JWT authentication and authorization.
- Centralized request logging and error handling.
- NodeCache-based hub caching.
- EventEmitter-based asynchronous parcel notifications.

---

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Routing | React Router DOM |
| State Management | React Context API, useState |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| Caching | node-cache |
| Event Handling | Node.js EventEmitter |
| API Testing | Postman |
| Database Management | MongoDB Compass |
| Version Control | Git and GitHub |

---

## 4. Project Structure

```text
SwiftParcel/
│
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cache.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── hubController.js
│   │   └── parcelController.js
│   │
│   ├── events/
│   │   └── parcelEvents.js
│   │
│   ├── listeners/
│   │   └── notificationListener.js
│   │
│   ├── middleware/
│   │   ├── requestLogger.js
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   ├── validateParcel.js
│   │   ├── notFound.js
│   │   └── errorHandler.js
│   │
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Hub.js
│   │   └── Parcel.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hubRoutes.js
│   │   └── parcelRoutes.js
│   │
│   ├── seed/
│   │   └── seedHubs.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── NavBar.jsx
│   │   │   ├── ParcelCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── BookParcelPage.jsx
│   │   │   ├── MyParcelsPage.jsx
│   │   │   └── AgentPanel.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 5. Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js and npm
- MongoDB Community Server
- MongoDB Compass (optional)
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/tisha1406/itue301-exam-24dce138_tisha-c.git

cd itue301-exam-24dce138_tisha-c
```

### Step 2: Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
JWT_SECRET=your_secure_jwt_secret
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Step 3: Seed the database

In a separate terminal:

```bash
cd backend
npm run seed
```

This inserts three initial hubs into the database, including one non-operational hub.

### Step 4: Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

---

## 6. Frontend Implementation

### React Component Architecture

The application uses reusable React components and pages.

**AuthContext**

Maintains the authentication state:
- customer
- token
- role

**ProtectedRoute**

Restricts access to authenticated users and checks the required role for protected routes.

**ParcelCard**

Displays:
- Tracking ID
- Destination city
- Weight
- Service type
- Delivery charge
- Parcel status
- Cancellation action when status is booked

**React Router**

| Route | Component | Access |
|---|---|---|
| `/` | LoginPage | Public |
| `/book` | BookParcelPage | Authenticated customer |
| `/my-parcels` | MyParcelsPage | Authenticated customer |
| `/agent` | AgentPanel | Agent only |

### Lazy Loading

The Agent Panel is loaded using `React.lazy()` and `Suspense`.

This prevents the Agent Panel code from being included in the initial application bundle.

Fallback displayed while loading:

```text
Loading agent tools...
```

### Parcel Charge Calculation

The delivery charge is calculated on the server using:

- Base charge: ₹50
- Weight charge: ₹20 per kg
- Express multiplier: 1.5

Formula:

```text
Base Charge = 50 + (20 × Weight in kg)

Standard Charge = Base Charge

Express Charge = Base Charge × 1.5
```

The final charge is rounded to the nearest rupee.

The frontend displays an estimated charge, while the backend independently calculates and stores the final charge.

---

## 7. Backend REST API

All API endpoints use the base URL:

`http://localhost:5000/api/v1`

### Authentication APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a customer |
| POST | `/auth/login` | Public | Authenticate and generate JWT |

### Hub APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/hubs` | Public | Retrieve all hubs |
| PATCH | `/hubs/:id` | Agent/Admin | Update hub operational status |

### Parcel APIs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/parcels` | Customer | Book a parcel |
| GET | `/parcels/my` | Customer | Retrieve logged-in customer's parcels |
| PATCH | `/parcels/:id/cancel` | Customer/Owner | Cancel an eligible parcel |
| PATCH | `/parcels/:id/status` | Agent | Update parcel delivery status |

### Authentication

Protected endpoints require a Bearer token:

```http
Authorization: Bearer <JWT_TOKEN>
```

The JWT contains the authenticated user's ID and role and expires after one hour.

Customer passwords are hashed using bcryptjs before being stored.

---

## 8. Middleware Implementation

The backend uses middleware for security, validation, logging and error handling.

| Middleware | Responsibility |
|---|---|
| requestLogger | Logs HTTP method, path, status and response time |
| authGuard | Verifies JWT authentication |
| authorize | Checks user roles |
| validateParcel | Validates parcel booking data |
| notFound | Handles unknown API routes |
| errorHandler | Handles application and database errors |

### Centralized Error Handling

The error handler maps common Mongoose errors:

| Error | HTTP Status |
|---|---|
| ValidationError | 400 Bad Request |
| Duplicate key error (11000) | 409 Conflict |
| CastError | 400 Bad Request |

---

## 9. MongoDB Database Design

The application uses MongoDB with Mongoose schemas.

### Customer Collection

| Field | Description |
|---|---|
| name | Required customer name |
| email | Required, unique and lowercase |
| password | Required, hashed password, excluded by default |
| phone | Customer phone number |
| role | customer, agent or admin; defaults to customer |
| timestamps | createdAt and updatedAt |

### Hub Collection

| Field | Description |
|---|---|
| name | Required hub name |
| city | Required city |
| pincode | Six-digit pincode |
| isOperational | Boolean, defaults to true |
| timestamps | createdAt and updatedAt |

### Parcel Collection

| Field | Description |
|---|---|
| trackingId | Unique tracking identifier |
| customerId | Reference to Customer |
| originHubId | Reference to Hub |
| destinationCity | Required destination |
| weightKg | Minimum 0.1 kg, maximum 30 kg |
| serviceType | standard or express |
| charge | Calculated delivery charge |
| status | Parcel delivery status |
| timestamps | createdAt and updatedAt |

### Database Index

A compound index is created on:

```javascript
{ customerId: 1, createdAt: -1 }
```

This supports retrieving a customer's parcels in newest-first order.

### Seed Data

Three hubs are inserted using the seed script:

- Vadodara Central Hub — Vadodara
- Ahmedabad Main Hub — Ahmedabad
- Surat Delivery Hub — Surat (non-operational)

### Parcel Business Rules

- The origin hub must exist.
- The origin hub must be operational.
- Weight must be between 0.1 kg and 30 kg.
- The server calculates the delivery charge.
- Customers can view only their own parcels.
- Only booked parcels can be cancelled.
- Parcel status can move forward only through the permitted delivery sequence.

Permitted status sequence:

```text
booked
   ↓
in-transit
   ↓
out-for-delivery
   ↓
delivered
```

A parcel in the cancelled state cannot be advanced through this sequence.

---

## 10. Caching Using NodeCache

The application uses `node-cache` to cache the hub list.

### Configuration

```javascript
const NodeCache = require("node-cache");

const cache = new NodeCache({
    stdTTL: 60,
    checkperiod: 120
});

module.exports = cache;
```

### Cache Working

1. The client requests `GET /api/v1/hubs`.
2. The backend checks the `hubs:all` cache key.
3. If data exists, it returns the cached hubs.
4. If data does not exist, it retrieves hubs from MongoDB and stores them in the cache for 60 seconds.
5. The response includes an `X-Cache` header.

| Cache condition | Response header |
|---|---|
| Cache miss | `X-Cache: MISS` |
| Cache hit | `X-Cache: HIT` |

When a hub is updated, the `hubs:all` cache key is deleted so the next request retrieves fresh data.

### Observed Cache Measurements

Verified Postman measurements:

| Cache Status | Response Time |
|---|---:|
| MISS | 15 ms |
| HIT | 2 ms |

Additional server request timings observed during testing included 12 ms, 4 ms, 3 ms, 3 ms and 2 ms. These are server log timings; cache status was not separately recorded for each of those requests.

**Note:** Complete the examination's three-MISS and three-HIT measurement table using the actual remaining Postman measurements before final submission.

---

## 11. EventEmitter — Asynchronous Notifications

SwiftParcel uses Node.js EventEmitter to simulate asynchronous parcel booking notifications.

### Implementation

A custom event class extends Node.js `EventEmitter`:

```javascript
const EventEmitter = require("events");

class ParcelEvents extends EventEmitter {}

const parcelEvents = new ParcelEvents();

module.exports = parcelEvents;
```

### Event Flow

When a customer books a parcel:

1. The parcel is saved in MongoDB.
2. The backend emits the `parcel-booked` event.
3. Event data includes:
   - trackingId
   - destinationCity
   - customerEmail
4. A separate notification listener receives the event.
5. The listener simulates SMS delivery using a two-second delay.
6. The API responds without waiting for the simulated notification to finish.

### Console Output

```text
[NOTIFY] start - <timestamp> - Tracking ID: <trackingId>

[POST] [/api/v1/parcels] [201] [86 ms]

[NOTIFY] done - <timestamp> - SMS sent to <customerEmail>
```

### Verified Execution

During testing:

- Notification started: `2026-12-08T09:41:38.585Z`
- POST response: `201 Created`
- API response time: `86 ms`
- Notification completed: `2026-12-08T09:41:40.600Z`

This demonstrates that the API response was completed before the simulated notification finished.

---

## 12. Scaling Analysis — Three Backend Instances

If SwiftParcel is deployed using three backend instances behind a load balancer, the current in-memory implementations have limitations.

### NodeCache Limitation

Each backend instance maintains its own local cache. Therefore, cached hub data may differ between instances. Updating a hub on one instance will not automatically invalidate the cache on the other instances.

**Solution:** Use shared Redis caching so all backend instances access the same cache.

### EventEmitter Limitation

The current EventEmitter works within a single Node.js process. Events emitted by one backend instance are not automatically received by listeners in another instance.

**Solution:** Use a shared message broker or queue such as RabbitMQ, Kafka or Redis Streams to distribute events across instances.

### Stateless Backend

The backend should remain stateless, with persistent application data stored in MongoDB and shared infrastructure used for caching and background event processing. This allows requests to be handled by any available backend instance.

---

## 13. Testing and Verification

The following functionality was tested during development.

| Test Case | Observed Result |
|---|---|
| Customer registration | 201 Created |
| Customer login | 200 OK |
| GET hubs | 200 OK |
| Parcel booking | 201 Created |
| GET my parcels | 200 OK |
| Parcel cancellation | 200 OK |
| Repeated cancellation | 400 Bad Request |
| Agent login | 200 OK |
| Agent status update | Successful forward status transitions |
| Hub cache MISS | Verified |
| Hub cache HIT | Verified |
| EventEmitter notification | Verified |
| AgentPanel lazy-loaded chunk | Generated in production build |

### Production Build

Command:

```bash
npm run build
```

Latest reported successful build after the CSS redesign:

```text
vite v8.4.2
33 modules transformed

dist/assets/AgentPanel-NW4tH0s1.js
2.16 kB

dist/assets/index-B0Yu1m62.js
274.96 kB

dist/assets/index-I9dYAqM3.css
19.87 kB

✓ built successfully
```

The separate AgentPanel JavaScript chunk confirms that lazy loading is preserved.

---

## 14. Richardson Maturity Model

The SwiftParcel API follows **Level 2 of the Richardson Maturity Model**.

The API uses resource-oriented URLs and HTTP methods such as GET, POST and PATCH to perform operations. It also uses appropriate HTTP response status codes such as 200, 201, 400, 401, 403, 404 and 409.

HATEOAS-based hypermedia controls are not implemented, so the API does not claim Level 3.

---

## 15. Conclusion

SwiftParcel demonstrates the implementation of a full-stack courier booking and tracking system using React, Express.js and MongoDB.

The application includes customer authentication, role-based access, parcel booking and tracking, database validation, API middleware, lazy loading, caching and asynchronous event-driven notifications.

The project demonstrates the practical application of modern web development concepts, REST API design, database management, performance optimization and backend event handling.

---

## 16. Submission Details

| Item | Details |
|---|---|
| GitHub Repository | https://github.com/tisha1406/itue301-exam-24dce138_tisha-c |
| Student | Tisha Soni |
| Roll Number | 24DCE138 |
| Batch | C |
| Report PDF | `24DCE138_SetA_Report.pdf` |
| Final Commit SHA | Add after the final commit and push |


---

**Developed by Tisha Soni**  
**24DCE138 | Batch C | CHARUSAT**
