# College Food Delivery System

A full-stack web application for managing food delivery within a college campus. Students can browse menu items, place orders, and admins can manage the food inventory and orders.

## Features

- **Student Portal**
  - Browse available food items
  - Place food orders
  - View order history
  - User authentication and registration

- **Admin Dashboard**
  - Manage food menu items
  - View and process orders
  - Monitor order status
  - User management

- **Authentication**
  - Secure user login and registration
  - JWT-based authentication
  - Role-based access control (Student/Admin)

## Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance like MongoDB Atlas)
- Git

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/jeevanmanojsai/college-food-delivery.git
cd college-food-delivery
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the server directory:

```bash
cp .env.example .env
```

Configure your environment variables in `.env`:

```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../client
npm install
```

Create a `.env` file in the client directory:

```bash
cp .env.example .env
```

Configure your environment variables in `.env`:

```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Running the Application

### Start Backend Server

```bash
cd server
npm start
```

The backend server will run on `http://localhost:5000`

### Start Frontend Development Server

In a new terminal:

```bash
cd client
npm run dev
```

The frontend will run on `http://localhost:5173`

## Project Structure

```
college-food-delivery/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React Context for state management
│   │   ├── api/           # API calls
│   │   └── App.jsx        # Main app component
│   ├── package.json
│   └── vite.config.js
│
├── server/                 # Express backend
│   ├── config/            # Configuration files
│   ├── middleware/        # Express middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── server.js          # Entry point
│   └── package.json
│
└── README.md             # This file
```

## API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Menu Routes
- `GET /api/menu` - Get all food items
- `POST /api/menu` - Add new food item (Admin only)
- `PUT /api/menu/:id` - Update food item (Admin only)
- `DELETE /api/menu/:id` - Delete food item (Admin only)

### Order Routes
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status (Admin only)
- `DELETE /api/orders/:id` - Cancel order

## Database Models

### User Model
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  role: String (Student/Admin),
  createdAt: Date
}
```

### Food Item Model
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  availability: Boolean,
  image: String,
  createdAt: Date
}
```

### Order Model
```javascript
{
  userId: ObjectId,
  items: Array,
  totalPrice: Number,
  status: String (Pending/Preparing/Completed/Cancelled),
  deliveryAddress: String,
  createdAt: Date
}
```

## Environment Variables

### Server (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/college-food-delivery
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
NODE_ENV=development
```

### Client (.env)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Troubleshooting

### Backend won't connect to MongoDB
- Verify your `MONGODB_URI` is correct
- Check if MongoDB service is running
- Ensure your IP is whitelisted in MongoDB Atlas

### Frontend can't reach backend
- Confirm backend server is running on port 5000
- Check `VITE_API_BASE_URL` in client `.env`
- Look for CORS errors in browser console

### Port already in use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email your-email@college.edu or open an issue in the repository.

## Changelog

### Version 1.0.0
- Initial release
- Basic CRUD operations for menu items
- Order management system
- User authentication

---

**Last Updated:** April 2026
