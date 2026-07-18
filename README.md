# BYS - Property Listing Platform

A full-stack web application for listing, discovering, and reviewing properties. Built with Node.js, Express, MongoDB, and EJS, BYS allows users to create listings, browse properties, leave reviews, and upload images to the cloud.

## Features

- **User Authentication**: Secure signup and login with Passport.js
- **Property Listings**: Create, edit, and delete property listings with descriptions, prices, and locations
- **Image Management**: Upload and store property images using Cloudinary
- **Review System**: Add ratings and reviews to properties with author verification
- **User Authorization**: Only property owners can edit/delete their listings; only review authors can delete reviews
- **Session Management**: Persistent user sessions stored in MongoDB
- **Flash Messages**: User-friendly notifications for actions and errors
- **Input Validation**: Server-side validation using Joi schema
- **Responsive Design**: EJS templating with CSS styling

## Tech Stack

- **Backend**: Node.js with Express.js framework
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: Passport.js with Local Strategy
- **Templating**: EJS with EJS-Mate layout engine
- **File Storage**: Cloudinary for image uploads
- **File Upload**: Multer middleware
- **Session Storage**: MongoDB via connect-mongo
- **Validation**: Joi schema validation
- **Other**: Method-override, Cookie-parser, Connect-flash

## Getting Started

### Prerequisites

- Node.js 22.18.0 or higher
- MongoDB running locally or MongoDB Atlas URI
- Cloudinary account for image storage
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BYS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   
   Create a `.env` file in the root directory with the following variables:
   ```
   NODE_ENV=development
   ATLASDB_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/BYS
   SECRET=your_session_secret_key
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   ```

4. **Start MongoDB**
   
   Ensure MongoDB is running (locally on port 27017 or via MongoDB Atlas)

5. **Initialize Database (Optional)**
   
   To seed the database with sample data:
   ```bash
   node init/index.js
   ```

6. **Run the application**
   ```bash
   node app.js
   ```
   
   The application will start on `http://localhost:3000`

### Project Structure

```
BYS/
├── app.js                 # Main application entry point
├── middleware.js          # Custom middleware (auth, validation)
├── cloudConfig.js         # Cloudinary configuration
├── schema.js              # Joi validation schemas
├── controllers/           # Request handlers
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── models/                # Mongoose schemas
│   ├── listing.js
│   ├── reviews.js
│   └── user.js
├── routes/                # Express routes
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── views/                 # EJS templates
│   ├── listings/          # Property listing pages
│   ├── users/             # Authentication pages
│   ├── includes/          # Reusable components
│   └── layouts/           # Layout templates
├── public/                # Static assets
│   ├── css/
│   └── js/
├── utils/                 # Utility functions
│   ├── ExpressError.js    # Custom error class
│   └── wrapAsync.js       # Async wrapper for error handling
└── init/                  # Database initialization scripts
```

### Usage Examples

#### Creating a Listing

1. Sign up or log in to your account
2. Click "Create New Listing"
3. Fill in property details:
   - Title
   - Description
   - Price (per night)
   - Location
   - Country
4. Upload a property image
5. Click "Create" to save

#### Leaving a Review

1. Visit a property listing page
2. Scroll to the reviews section
3. Enter your rating (1-5 stars) and comment
4. Click "Submit Review"

#### Managing Your Listings

- **Edit**: Click the "Edit" button on your listing to modify details or image
- **Delete**: Click the "Delete" button to remove a listing (cascade deletes associated reviews)

## Key Endpoints

### Listings
- `GET /listings` - View all listings
- `GET /listings/new` - Create new listing form
- `POST /listings` - Create new listing
- `GET /listings/:id` - View listing details
- `GET /listings/:id/edit` - Edit listing form
- `PUT /listings/:id` - Update listing
- `DELETE /listings/:id` - Delete listing

### Reviews
- `POST /listings/:id/reviews` - Add review
- `DELETE /listings/:id/reviews/:reviewId` - Delete review

### Users
- `GET /signup` - Signup form
- `POST /signup` - Register user
- `GET /login` - Login form
- `POST /login` - Authenticate user
- `GET /logout` - Logout user

## Error Handling

The application includes comprehensive error handling:
- **ExpressError**: Custom error class for consistent error responses
- **wrapAsync**: Wrapper function that catches async errors and passes them to Express error handler
- **Flash Messages**: User-friendly error notifications displayed on redirect

## Development

### Linting

The project uses Prettier for code formatting:
```bash
npx prettier --write .
```

### Database Models

#### Listing
- Title, description, price, location, country
- Image stored on Cloudinary
- Owner reference (User ID)
- Array of reviews (Review IDs)

#### Review
- Rating and comment
- Author reference (User ID)
- Associated listing reference

#### User
- Email address
- Username and password (managed by Passport.js)

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure your code follows the project's style guidelines and includes appropriate error handling.

## Support & Resources

- **Issues**: Report bugs or request features via GitHub Issues
- **Documentation**: See code comments and inline documentation in models and routes
- **Troubleshooting**:
  - Ensure MongoDB is running and connection string is correct in `.env`
  - Verify Cloudinary API credentials in `.env`
  - Check Node.js version matches requirement (22.18.0+)
  - Clear browser cookies if session issues occur

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` or `production` |
| `ATLASDB_URL` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/BYS` |
| `SECRET` | Session encryption secret | Any strong random string |
| `CLOUD_NAME` | Cloudinary cloud name | Your Cloudinary account name |
| `CLOUD_API_KEY` | Cloudinary API key | From Cloudinary dashboard |
| `CLOUD_API_SECRET` | Cloudinary API secret | From Cloudinary dashboard |

## License

This project is licensed under the ISC License. See the LICENSE file for details.

## Maintainer

**BYS Development Team**

For questions or support, please open an issue on the repository or contact the maintainers.

---

**Note**: This is a full-stack demonstration project. For production deployment, ensure:
- Environment variables are securely managed
- MongoDB uses authentication
- HTTPS is enforced
- CORS policies are properly configured
- Session cookie settings match security requirements
