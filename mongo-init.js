// MongoDB initialization script for Sprintify
// This script creates a user for the application database

db = db.getSiblingDB('sprintify_db');

// Create application user with read/write permissions
db.createUser({
  user: 'sprintify_user',
  pwd: process.env.MONGO_USER_PASSWORD || 'sprintify_pass_2024',
  roles: [
    {
      role: 'readWrite',
      db: 'sprintify_db'
    }
  ]
});

// Create initial collections with indexes for better performance
db.createCollection('users');
db.createCollection('workspaces');
db.createCollection('projects');
db.createCollection('tasks');
db.createCollection('members');
db.createCollection('accounts');
db.createCollection('rolespermissions');

// Create indexes for better query performance
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "googleId": 1 }, { sparse: true });
db.workspaces.createIndex({ "owner": 1 });
db.projects.createIndex({ "workspace": 1 });
db.tasks.createIndex({ "project": 1 });
db.tasks.createIndex({ "assignedTo": 1 });
db.members.createIndex({ "workspace": 1, "user": 1 }, { unique: true });

print("Database initialized successfully for Sprintify application");