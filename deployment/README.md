# 🚀 Sprintify AWS EC2 Deployment Guide

## 📋 Overview
This guide will help you deploy Sprintify Project Management Tool to your AWS EC2 instance using Docker containers for production-ready deployment.

## 🏗️ Architecture
```
Internet → AWS Load Balancer/Nginx → Docker Containers
                                   ├── Frontend (React + Nginx)
                                   ├── Backend (Node.js + Express)
                                   ├── Database (MongoDB)
                                   └── Cache (Redis)
```

## 📦 What's Included
- **Production-ready Dockerfiles** for frontend and backend
- **Docker Compose** orchestration with all services
- **Nginx reverse proxy** with SSL support
- **Automated deployment scripts**
- **Management utilities** for monitoring and maintenance
- **Security configurations** and best practices

## 🔧 Prerequisites
- AWS EC2 instance (Ubuntu 20.04+ recommended)
- Elastic IP assigned to your EC2 instance
- PEM key for SSH access
- Google OAuth credentials (for authentication)
- Email credentials (for OTP functionality)

## 🚀 Quick Deployment

### Step 1: Configure Your Environment
```bash
# Update the deployment script with your details
export EC2_HOST="ubuntu@YOUR_ELASTIC_IP"
export PEM_KEY="/path/to/your/formo.pem"
```

### Step 2: Run Automated Deployment
```bash
# Navigate to your project directory
cd /path/to/Sprintify-Project-Management-Tool

# Run the deployment script
./deployment/deploy.sh
```

### Step 3: Access Your Application
- **Frontend**: `http://YOUR_ELASTIC_IP`
- **Backend API**: `http://YOUR_ELASTIC_IP:8000`
- **Health Check**: `http://YOUR_ELASTIC_IP/health`

## 🔧 Manual Deployment Steps

### 1. Prepare Your EC2 Instance
```bash
# SSH into your EC2 instance
ssh -i /path/to/formo.pem ubuntu@YOUR_ELASTIC_IP

# Update system
sudo apt-get update -y
sudo apt-get upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh
sudo usermod -aG docker ubuntu

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.2/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 2. Transfer Project Files
```bash
# From your local machine
rsync -avz --progress -e "ssh -i /path/to/formo.pem" \
    --exclude 'node_modules' \
    --exclude '.git' \
    ./ ubuntu@YOUR_ELASTIC_IP:/home/ubuntu/sprintify/
```

### 3. Configure Environment
```bash
# On EC2 instance
cd /home/ubuntu/sprintify
cp .env.example .env

# Edit environment variables
nano .env
```

### 4. Deploy Services
```bash
# Build and start all services
docker-compose up --build -d

# Check status
docker-compose ps
```

## ⚙️ Environment Configuration

### Required Environment Variables
```env
# Server Configuration
NODE_ENV=production
PORT=8000

# Database (MongoDB will be created automatically)
MONGO_URI=mongodb://sprintify_user:sprintify_pass_2024@mongodb:27017/sprintify_db?authSource=sprintify_db

# Session Secret (generate secure key)
SESSION_SECRET=your_super_secret_session_key

# Google OAuth (get from Google Console)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://YOUR_IP:8000/api/auth/google/callback

# Frontend URLs
FRONTEND_ORIGIN=http://YOUR_IP
FRONTEND_GOOGLE_CALLBACK_URL=http://YOUR_IP/google/callback

# Email Configuration (optional, for OTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://YOUR_ELASTIC_IP:8000/api/auth/google/callback`
6. Copy Client ID and Secret to your `.env` file

## 📊 Management Commands

### Using the Management Script
```bash
# Check application status
./deployment/manage.sh status

# View logs (all services)
./deployment/manage.sh logs

# View logs for specific service
./deployment/manage.sh logs backend
./deployment/manage.sh logs frontend

# Restart services
./deployment/manage.sh restart
./deployment/manage.sh restart nginx

# Update application
./deployment/manage.sh update

# Backup database
./deployment/manage.sh backup

# Setup SSL certificate
./deployment/manage.sh ssl your-domain.com
```

### Direct Docker Commands
```bash
# View running containers
docker-compose ps

# View logs
docker-compose logs -f [service_name]

# Restart services
docker-compose restart [service_name]

# Stop all services
docker-compose down

# Start services
docker-compose up -d

# Rebuild and start
docker-compose up --build -d
```

## 🔒 Security Setup

### 1. Firewall Configuration
```bash
# Allow necessary ports
sudo ufw allow 22      # SSH
sudo ufw allow 80      # HTTP
sudo ufw allow 443     # HTTPS
sudo ufw enable
```

### 2. SSL Certificate (Production)
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot certonly --standalone -d your-domain.com

# The management script can automate this:
./deployment/manage.sh ssl your-domain.com
```

### 3. Security Headers
The nginx configuration includes security headers:
- X-Frame-Options
- X-XSS-Protection
- X-Content-Type-Options
- Referrer-Policy
- Content-Security-Policy

## 📈 Monitoring & Maintenance

### Health Checks
- **Application**: `http://YOUR_IP/health`
- **Backend API**: `http://YOUR_IP:8000/api/health`
- **Docker containers**: `docker-compose ps`

### Log Monitoring
```bash
# Real-time logs
docker-compose logs -f

# Service-specific logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb

# System logs
sudo journalctl -f
```

### Resource Monitoring
```bash
# Container resource usage
docker stats

# System resources
htop
df -h
free -h
```

### Database Management
```bash
# Access MongoDB shell
docker-compose exec mongodb mongo -u admin -p sprintify_mongo_2024 --authenticationDatabase admin

# Backup database
./deployment/manage.sh backup

# Restore database (manual)
docker-compose exec -T mongodb mongorestore --host localhost --port 27017 --db sprintify_db /path/to/backup
```

## 🔄 Updates & Maintenance

### Application Updates
```bash
# Method 1: Using management script
./deployment/manage.sh update

# Method 2: Manual update
git pull origin main
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Database Migrations
The application handles database migrations automatically on startup.

### Scaling Considerations
For high-traffic scenarios, consider:
- Load balancer with multiple EC2 instances
- MongoDB Atlas for managed database
- Redis cluster for session storage
- CDN for static assets

## 🆘 Troubleshooting

### Common Issues

#### 1. Services Won't Start
```bash
# Check logs
docker-compose logs

# Check disk space
df -h

# Check memory
free -h

# Restart with fresh containers
docker-compose down -v
docker-compose up --build -d
```

#### 2. Database Connection Issues
```bash
# Check MongoDB logs
docker-compose logs mongodb

# Verify MongoDB is running
docker-compose ps mongodb

# Test connection
docker-compose exec backend node -e "console.log('Testing DB connection...')"
```

#### 3. Frontend Not Loading
```bash
# Check nginx logs
docker-compose logs nginx

# Check frontend logs
docker-compose logs frontend

# Verify build completed
docker-compose exec frontend ls -la /usr/share/nginx/html
```

#### 4. Google OAuth Issues
- Verify redirect URIs in Google Console
- Check CORS settings
- Ensure environment variables are correct

### Getting Help
- Check application logs: `./deployment/manage.sh logs`
- Review Docker container status: `docker-compose ps`
- Verify network connectivity: `curl http://localhost/health`

## 📞 Support
For issues or questions:
- **Developer**: Sanket Mane
- **Email**: contactsanket1@gmail.com
- **GitHub**: https://github.com/SanketsMane/Sprintify-Project-Management-Tool

## 🎉 Success Checklist
- [ ] EC2 instance accessible via SSH
- [ ] Docker and Docker Compose installed
- [ ] Project files transferred
- [ ] Environment variables configured
- [ ] Google OAuth credentials added
- [ ] Services started successfully
- [ ] Health checks passing
- [ ] Application accessible via browser
- [ ] Database initialized with collections
- [ ] SSL certificate configured (production)

Your Sprintify application should now be running at `http://YOUR_ELASTIC_IP`! 🚀