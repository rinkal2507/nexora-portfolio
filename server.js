const adminAuth = require('./Middleware/Admin-auth');
const jwt = require('jsonwebtoken');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
const Portfolio = require('./models/Portfolio');
const Business = require('./models/Business');


const Contact = require('./models/Contact');
const dns=require("dns");
dns.setServers(["8.8.8.8","8.8.4.4"]);


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully!");
})
.catch((err) => {
    console.log("MongoDB Error:", err);
});

app.get("/", (req, res) => {
    res.send("Backend is Running!");
});


// POST API - Save Contact Form Data

app.post('/api/contact', async (req, res) => {
  try {
    const { fullName, email, subject, message } = req.body;

    // Check empty fields
    if (!fullName || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all fields'
      });
    }

    // Create new contact
    const newContact = new Contact({
      fullName,
      email,
      subject,
      message
    });

    // Save data in MongoDB
    await newContact.save();

    res.status(201).json({
      success: true,
      message: 'Message send successfully!'
    });

  } catch (error) {
    console.log('Contact Error:', error);

    res.status(500).json({
      success: false,
      message: 'Something went wrong'
    });
  }
});


// User Registration API
app.post('/api/register', async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all fields'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      });
    }

    // Check whether email already exists
    const existingUser = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      fullName,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({
      success: true,
      message: 'Registration successful!'
    });

  } catch (error) {
    console.log('Registration Error:', error);

    res.status(500).json({
      success: false,
      message: 'Registration failed'
    });
  }
});



app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter email and password'
      });
    }

    // Find registered user
    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Compare entered password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Create authentication token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({
      success: true,
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email
      }
    });

  } catch (error) {
    console.log('Login Error:', error);

    res.status(500).json({
      success: false,
      message: 'Login failed'
    });
  }
});



app.post('/api/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('Admin login API called');
    console.log('Email received:', email);

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter email and password'
      });
    }

    // Find admin in MongoDB
    const admin = await Admin.findOne({
      email: email.trim().toLowerCase()
    });

    console.log('Admin found:', !!admin);

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Admin email not found'
      });
    }

    // Check password
    console.log('Stored password hash exists:', !!admin.password);

    const isMatch = await bcrypt.compare(
      password,
      admin.password
    );

    console.log('Password matched:', isMatch);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Admin password does not match'
      });
    }

    // Generate token
    const token = jwt.sign(
      {
        adminId: admin._id,
        role: admin.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res.status(200).json({
      success: true,
      message: 'Admin login successful!',
      token
    });

  } catch (error) {
    console.log('Admin Login Error:', error);

    return res.status(500).json({
      success: false,
      message: 'Admin login failed'
    });
  }
});



// Admin Dashboard Statistics API
app.get('/api/admin/dashboard', adminAuth, async (req, res) => {
  
  try {
    const totalInquiries = await Contact.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalPortfolios = await Portfolio.countDocuments();
const totalBusinesses = await Business.countDocuments();
    const newInquiries = await Contact.countDocuments({
      status: 'New'
    });

    const contactedInquiries = await Contact.countDocuments({
      status: 'Contacted'
    });

    const recentInquiries = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('fullName email subject status createdAt');

    res.status(200).json({
      success: true,
      stats: {
        totalPortfolios,
        totalBusinesses,
        totalInquiries,
        newInquiries,
        contactedInquiries,
        totalUsers
      },
      recentInquiries
    });

      console.log("Total Inquiries:", totalInquiries);
      console.log("New Inquiries:", newInquiries);
      console.log("Contacted Inquiries:", contactedInquiries);
      console.log("Total Users:", totalUsers);
  
  } catch (error) {
    console.log('Dashboard Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to fetch dashboard data'
    });
  }
});

// Get all registered users (Admin only)
app.get('/api/admin/users', adminAuth, async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      users
    });

  } catch (error) {
    console.log('Fetch Users Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to fetch users'
    });
  }
});


// Get All Inquiries (Admin only)
app.get('/api/admin/inquiries', adminAuth, async (req, res) => {
  try {
    const inquiries = await Contact.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      inquiries
    });

  } catch (error) {
    console.log('Fetch Inquiries Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to fetch inquiries'
    });
  }
});

// Update Inquiry Status (Admin only)
app.put('/api/admin/inquiries/:id', adminAuth, async (req, res) => {
  try {
    const { status } = req.body;

    if (!['New', 'Contacted'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid inquiry status'
      });
    }

    const updatedInquiry = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedInquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Inquiry status updated successfully',
      inquiry: updatedInquiry
    });

  } catch (error) {
    console.log('Update Inquiry Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to update inquiry status'
    });
  }
});


// Save Portfolio
app.post('/api/admin/portfolios', adminAuth, async (req, res) => {
  try {
    const {
      title,
      client,
      category,
      image,
      description,
      challenge,
      solution,
      architecture,
      services,
      technology,
      features,
      result,
      gallery,
      liveLink
    } = req.body;

    if (!title || !client || !category || !image) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all required fields'
      });
    }

    const newPortfolio = new Portfolio({
      title,
      client,
      category,
      image,
      description,
      challenge,
      solution,
      architecture,
      services,
      technology,
      features,
      result,
      gallery,
      liveLink
    });

    await newPortfolio.save();

    res.status(201).json({
      success: true,
      message: 'Portfolio saved successfully!',
      portfolio: newPortfolio
    });

  } catch (error) {
    console.log('Portfolio Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to save portfolio'
    });
  }
});





// Get Portfolios - Public Website
app.get('/api/portfolios', async (req, res) => {
  try {
    const portfolios = await Portfolio.find()
      .sort({ createdAt: -1 })
      .select('title client category image description technology');

    res.status(200).json({
      success: true,
      portfolios
    });

  } catch (error) {
    console.log('Public Portfolio Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to fetch portfolios'
    });
  }
});

// Get Single Portfolio Details - Public Website
app.get('/api/portfolios/:id', async (req, res) => {
    try {

        const portfolio = await Portfolio.findById(req.params.id);

        if (!portfolio) {
            return res.status(404).json({
                success: false,
                message: 'Portfolio not found'
            });
        }

        res.status(200).json({
            success: true,
            portfolio
        });

    } catch (error) {

        console.log('Portfolio Details Error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to fetch portfolio details'
        });

    }
});


// Get All Portfolios
app.get('/api/admin/portfolios', adminAuth, async (req, res) => {
  try {
    const portfolios = await Portfolio.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      portfolios
    });

  } catch (error) {
    console.log('Fetch Portfolio Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to fetch portfolios'
    });
  }
});


// Save Business
app.post('/api/admin/businesses', adminAuth, async (req, res) => {
  try {
    const {
      businessName,
      category,
      description,
      image,
      location
    } = req.body;

    if (!businessName || !category || !description || !image || !location) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all required fields'
      });
    }

    const newBusiness = new Business({
      businessName,
      category,
      description,
      image,
      location
    });

    await newBusiness.save();

    res.status(201).json({
      success: true,
      message: 'Business saved successfully!',
      business: newBusiness
    });

  } catch (error) {
    console.log('Business Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to save business'
    });
  }
});


// Get All Businesses
app.get('/api/admin/businesses', adminAuth, async (req, res) => {
  try {
    const businesses = await Business.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      businesses
    });

  } catch (error) {
    console.log('Fetch Business Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to fetch businesses'
    });
  }
});

// Get Businesses - Public Website
app.get('/api/businesses', async (req, res) => {
    try {

        const businesses = await Business.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            businesses
        });

    } catch (error) {

        console.log('Public Business Fetch Error:', error);

        res.status(500).json({
            success: false,
            message: 'Unable to fetch businesses'
        });

    }
});


// Update Business
app.put('/api/admin/businesses/:id', adminAuth, async (req, res) => {
  try {
    const business = await Business.findByIdAndUpdate(
      req.params.id,
      {
        businessName: req.body.businessName,
        category: req.body.category,
        description: req.body.description,
        image: req.body.image,
        location: req.body.location
      },
      { new: true, runValidators: true }
    );

    if (!business) {
      return res.status(404).json({
        success: false,
        message: 'Business not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Business updated successfully',
      business
    });

  } catch (error) {
    console.log('Update Business Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to update business'
    });
  }
});


// Delete Business
app.delete('/api/admin/businesses/:id', adminAuth, async (req, res) => {
  try {
    const business = await Business.findByIdAndDelete(req.params.id);

    if (!business) {
      return res.status(404).json({
        success: false,
        message: 'Business not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Business deleted successfully'
    });

  } catch (error) {
    console.log('Delete Business Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to delete business'
    });
  }
});



// Update Portfolio
app.put('/api/admin/portfolios/:id', adminAuth, async (req, res) => {
  try {
    const updatedPortfolio = await Portfolio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedPortfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Portfolio updated successfully!',
      portfolio: updatedPortfolio
    });

  } catch (error) {
    console.log('Update Portfolio Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to update portfolio'
    });
  }
});


// Delete Portfolio
app.delete('/api/admin/portfolios/:id', adminAuth, async (req, res) => {
  try {
    const deletedPortfolio = await Portfolio.findByIdAndDelete(
      req.params.id
    );

    if (!deletedPortfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Portfolio deleted successfully!'
    });

  } catch (error) {
    console.log('Delete Portfolio Error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to delete portfolio'
    });
  }
});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});

