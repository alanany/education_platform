const express = require('express');
const authRoutes = require('./routes/authRoutes');
const cookieParser = require('cookie-parser');
const { requireAuth, checkUser } = require('./middleware/authMiddleware');
const connectMango = require('./middleware/mongo_connect');
const app = express();
const courseRoutes = require('./routes/courseRoutes');
// Serve static files from the "public" directory
app.use(express.static("public"));
// Set EJS as templating engine
app.set("view engine", "ejs");
// Parse form data
app.use(express.urlencoded({ extended: true }));
const methodOverride = require('method-override');
const userRoutes = require('./routes/userRoutes.js');
// ...existing code...
app.use(methodOverride('_method'));
// ...existing code...


// middleware
app.use(express.json());
app.use(cookieParser());

// view engine
const port = process.env.PORT || 3000;
// database connection
(async () => {
  try {
    await connectMango();
    app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
    });
  } catch (err) {
    console.error("Startup aborted due DB connection failure:", err);
    process.exit(1);
  }
})();

// routes   
// check current user for all routes and get user for specific routes
app.get('*', checkUser);
app.use(authRoutes);
app.use(userRoutes);
app.use(courseRoutes);
app.use('/public', express.static('public'));

////////////////////////////
