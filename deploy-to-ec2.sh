#!/bin/bash

# Quick Deploy Script for Sprintify
# This script will deploy Sprintify to your AWS EC2 instance

set -e

# Configuration - Update these with your details
EC2_IP="YOUR_ELASTIC_IP_HERE"  # Replace with your actual Elastic IP
PEM_KEY="/Users/sanketmane/Downloads/formo.pem"
EC2_HOST="ubuntu@$EC2_IP"
PROJECT_DIR="/home/ubuntu/sprintify"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }

# Check prerequisites
if [ ! -f "$PEM_KEY" ]; then
    log_error "PEM key not found at $PEM_KEY"
    log_info "Please update the PEM_KEY path in this script"
    exit 1
fi

if [ "$EC2_IP" = "YOUR_ELASTIC_IP_HERE" ]; then
    log_error "Please update EC2_IP in this script with your actual Elastic IP"
    exit 1
fi

# Set PEM key permissions
chmod 400 "$PEM_KEY"

log_info "🚀 Starting Sprintify deployment to $EC2_IP"

# Test SSH connection
log_info "Testing SSH connection..."
if ! ssh -i "$PEM_KEY" -o ConnectTimeout=10 "$EC2_HOST" "echo 'SSH connection successful'"; then
    log_error "Cannot connect to EC2 instance. Please check:"
    echo "  - Elastic IP is correct: $EC2_IP"
    echo "  - PEM key path is correct: $PEM_KEY"
    echo "  - Security group allows SSH (port 22) from your IP"
    exit 1
fi

log_success "SSH connection established"

# Install Docker if not present
log_info "Installing Docker and dependencies..."
ssh -i "$PEM_KEY" "$EC2_HOST" << 'EOF'
    # Check if Docker is installed
    if ! command -v docker &> /dev/null; then
        echo "Installing Docker..."
        sudo apt-get update -y
        sudo apt-get install -y apt-transport-https ca-certificates curl gnupg lsb-release
        
        # Add Docker's official GPG key
        curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
        
        # Set up the repository
        echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
        
        # Install Docker Engine
        sudo apt-get update -y
        sudo apt-get install -y docker-ce docker-ce-cli containerd.io
        
        # Add ubuntu user to docker group
        sudo usermod -aG docker ubuntu
        
        # Start Docker
        sudo systemctl start docker
        sudo systemctl enable docker
    fi
    
    # Install Docker Compose if not present
    if ! command -v docker-compose &> /dev/null; then
        echo "Installing Docker Compose..."
        sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.2/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
        sudo chmod +x /usr/local/bin/docker-compose
        sudo ln -sf /usr/local/bin/docker-compose /usr/bin/docker-compose
    fi
    
    echo "Docker version: $(docker --version)"
    echo "Docker Compose version: $(docker-compose --version)"
EOF

log_success "Docker installation completed"

# Transfer project files
log_info "Transferring project files..."
ssh -i "$PEM_KEY" "$EC2_HOST" "mkdir -p $PROJECT_DIR"

rsync -avz --progress -e "ssh -i $PEM_KEY" \
    --exclude 'node_modules' \
    --exclude '.git' \
    --exclude 'dist' \
    --exclude 'build' \
    --exclude '*.log' \
    --exclude '.env' \
    ./ "$EC2_HOST:$PROJECT_DIR/"

log_success "Files transferred successfully"

# Setup environment
log_info "Configuring environment..."
ssh -i "$PEM_KEY" "$EC2_HOST" << EOF
    cd $PROJECT_DIR
    
    # Create .env file from template
    cp .env.example .env
    
    # Get EC2 public IP
    EC2_PUBLIC_IP=\$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)
    
    # Update .env with actual IP
    sed -i "s/YOUR_DOMAIN_OR_IP/\$EC2_PUBLIC_IP/g" .env
    sed -i "s/your.ec2.public.ip/\$EC2_PUBLIC_IP/g" .env
    
    # Generate secure session secret
    SECURE_SECRET=\$(openssl rand -base64 32)
    sed -i "s/your_super_secret_session_key_production_2024_change_this_value/\$SECURE_SECRET/g" .env
    
    echo "Environment configured for IP: \$EC2_PUBLIC_IP"
EOF

# Deploy application
log_info "Building and starting Sprintify application..."
ssh -i "$PEM_KEY" "$EC2_HOST" << EOF
    cd $PROJECT_DIR
    
    # Stop any existing containers
    docker-compose down -v 2>/dev/null || true
    
    # Clean up old images
    docker system prune -f
    
    # Build and start services
    docker-compose up --build -d
    
    echo "Waiting for services to initialize..."
    sleep 45
    
    echo "Checking service status:"
    docker-compose ps
    
    # Test application health
    echo "Testing application health..."
    sleep 10
    
    # Get public IP for display
    PUBLIC_IP=\$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)
    
    echo "Testing backend health..."
    if curl -f http://localhost:8000/api/health 2>/dev/null; then
        echo "✅ Backend is healthy"
    else
        echo "❌ Backend health check failed"
    fi
    
    echo "Testing frontend..."
    if curl -f http://localhost/health 2>/dev/null; then
        echo "✅ Frontend is healthy"
    else
        echo "❌ Frontend health check failed"
    fi
    
    echo ""
    echo "🎉 Deployment completed!"
    echo "Application URL: http://\$PUBLIC_IP"
    echo "Backend API: http://\$PUBLIC_IP:8000"
EOF

# Get final status and display results
log_success "🎉 Sprintify deployment completed!"

# Get public IP for final display
PUBLIC_IP=$(ssh -i "$PEM_KEY" "$EC2_HOST" "curl -s http://169.254.169.254/latest/meta-data/public-ipv4")

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🚀 SPRINTIFY IS NOW LIVE!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🌐 Application URL: http://$PUBLIC_IP"
echo "🔧 Backend API: http://$PUBLIC_IP:8000/api"
echo "📊 Health Check: http://$PUBLIC_IP/health"
echo ""
echo "📋 IMPORTANT NEXT STEPS:"
echo "1. 🔑 Update Google OAuth settings:"
echo "   - Redirect URI: http://$PUBLIC_IP:8000/api/auth/google/callback"
echo "   - Authorized origins: http://$PUBLIC_IP"
echo ""
echo "2. 📧 Configure email settings in .env file for OTP functionality"
echo ""
echo "3. 🔒 For production, set up SSL certificate:"
echo "   ./deployment/manage.sh ssl your-domain.com"
echo ""
echo "🔍 Management Commands:"
echo "   ./deployment/manage.sh status    # Check application status"
echo "   ./deployment/manage.sh logs      # View application logs"
echo "   ./deployment/manage.sh restart   # Restart services"
echo ""
echo "🐛 If you encounter issues:"
echo "   ssh -i $PEM_KEY $EC2_HOST"
echo "   cd $PROJECT_DIR && docker-compose logs"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

log_success "Deployment script completed successfully!"