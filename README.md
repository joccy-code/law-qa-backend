law-qa-backend/
├── src/
│   ├── config/
│   │   ├── database.js          # Database connection config
│   │   ├── auth.js              # JWT/Auth configuration
│   │   └── app.js               # Express app configuration
│   │
│   ├── models/                  # Database models/schemas
│   │   ├── User.js
│   │   ├── Question.js
│   │   ├── Answer.js
│   │   ├── Vote.js
│   │   ├── Topic.js
│   │   ├── Report.js
│   │   └── UserWarning.js
│   │
│   ├── controllers/             # Route handlers
│   │   ├── authController.js    # Login, signup, logout
│   │   ├── userController.js    # User profile, management
│   │   ├── questionController.js # CRUD operations for questions
│   │   ├── answerController.js  # CRUD operations for answers
│   │   ├── voteController.js    # Voting functionality
│   │   ├── topicController.js   # Topic management
│   │   ├── adminController.js   # Admin operations
│   │   └── reportController.js  # Reporting system
│   │
│   ├── routes/                  # API route definitions
│   │   ├── auth.js              # /api/auth/*
│   │   ├── users.js             # /api/users/*
│   │   ├── questions.js         # /api/questions/*
│   │   ├── answers.js           # /api/answers/*
│   │   ├── topics.js            # /api/topics/*
│   │   ├── admin.js             # /api/admin/*
│   │   └── reports.js           # /api/reports/*
│   │
│   ├── middleware/              # Custom middleware
│   │   ├── auth.js              # JWT validation
│   │   ├── roleCheck.js         # Role-based access control
│   │   ├── validation.js        # Input validation
│   │   ├── rateLimiting.js      # Rate limiting
│   │   └── errorHandler.js      # Global error handling
│   │
│   ├── services/                # Business logic
│   │   ├── authService.js       # Authentication logic
│   │   ├── emailService.js      # Email notifications
│   │   ├── searchService.js     # Search functionality
│   │   ├── notificationService.js # Push notifications
│   │   └── moderationService.js # Content moderation
│   │
│   ├── utils/                   # Helper functions
│   │   ├── validators.js        # Input validation schemas
│   │   ├── helpers.js           # General utility functions
│   │   ├── constants.js         # Application constants
│   │   └── logger.js            # Logging utility
│   │
│   ├── migrations/              # Database migrations
│   │   ├── 001_create_users.js
│   │   ├── 002_create_questions.js
│   │   ├── 003_create_answers.js
│   │   └── ...
│   │
│   └── seeds/                   # Database seeders
│       ├── users.js
│       ├── topics.js
│       └── sample_questions.js
│
├── tests/                       # Test files
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── docs/                        # API documentation
│   ├── api.md
│   └── database.md
│
├── .env.example                 # Environment variables template
├── .gitignore
├── package.json
├── server.js                    # Entry point
└── README.md