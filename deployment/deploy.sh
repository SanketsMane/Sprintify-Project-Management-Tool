#!/bin/bash

# Sprintify Deployment Script for AWS EC2
# Author: Sanket Mane
# Description: Automated deployment script for Sprintify Project Management Tool

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
EC2_HOST="${EC2_HOST:-ubuntu@your-ec2-ip}"
PEM_KEY="${PEM_KEY:-/Users/sanketmane/Downloads/formo.pem}"
PROJECT_NAME="sprintify"
REMOTE_DIR="/home/ubuntu/sprintify"
LOCAL_DIR="$(pwd)"

# Functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Verify prerequisites
check_prerequisites() {
    log_info "Checking prerequisites..."
    
    # Check if PEM key exists
    if [ ! -f "$PEM_KEY" ]; then
        log_error "PEM key not found at $PEM_KEY"
        exit 1
    fi
    
    # Set correct permissions for PEM key
    chmod 400 "$PEM_KEY"
    log_success "PEM key permissions set correctly"
    
    # Check if docker-compose.yml exists
    if [ ! -f "$LOCAL_DIR/docker-compose.yml" ]; then
        log_error "docker-compose.yml not found in current directory"
        exit 1
    fi
    
    log_success "Prerequisites check completed"
}

# Install Docker and Docker Compose on EC2
install_docker() {
    log_info "Installing Docker and Docker Compose on EC2 instance..."
    
    ssh -i "$PEM_KEY" "$EC2_HOST" << 'EOF'
        # Update system
        sudo apt-get update -y
        
        # Install required packages
        sudo apt-get install -y apt-transport-https ca-certificates curl gnupg lsb-release
        
        # Add Docker's official GPG key
        curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
        
        # Set up Docker repository
        echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
        
        # Install Docker Engine
        sudo apt-get update -y
        sudo apt-get install -y docker-ce docker-ce-cli containerd.io
        
        # Add user to docker group
        sudo usermod -aG docker ubuntu
        
        # Start and enable Docker
        sudo systemctl start docker
        sudo systemctl enable docker
        
        # Install Docker Compose
        sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.2/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
        sudo chmod +x /usr/local/bin/docker-compose
        
        # Create symlink
        sudo ln -sf /usr/local/bin/docker-compose /usr/bin/docker-compose
        
        # Verify installations
        docker --version
        docker-compose --version
EOF
    
    log_success "Docker and Docker Compose installed successfully"
}

# Transfer project files to EC2
transfer_files() {
    log_info "Transferring project files to EC2 instance..."
    
    # Create remote directory
    ssh -i "$PEM_KEY" "$EC2_HOST" "mkdir -p $REMOTE_DIR"
    
    # Transfer files using rsync for better performance
    rsync -avz --progress -e "ssh -i $PEM_KEY" \
        --exclude 'node_modules' \
        --exclude '.git' \
        --exclude 'dist' \
        --exclude 'build' \
        --exclude '*.log' \
        "$LOCAL_DIR/" "$EC2_HOST:$REMOTE_DIR/"
    
    log_success "Project files transferred successfully"
}

# Setup environment variables
setup_environment() {
    log_info "Setting up environment variables..."
    
    # Get EC2 public IP
    EC2_IP=$(ssh -i "$PEM_KEY" "$EC2_HOST" "curl -s http://169.254.169.254/latest/meta-data/public-ipv4")
    
    ssh -i "$PEM_KEY" "$EC2_HOST" << EOF
        cd $REMOTE_DIR
        
        # Copy environment template
        cp .env.example .env
        
        # Update environment variables with EC2 IP
        sed -i "s/YOUR_DOMAIN_OR_IP/$EC2_IP/g" .env
        sed -i "s/your.ec2.public.ip/$EC2_IP/g" .env
        
        # Generate secure session secret
        SECURE_SECRET=\$(openssl rand -base64 32)
        sed -i "s/your_super_secret_session_key_production_2024_change_this_value/\$SECURE_SECRET/g" .env
        
        echo "Environment variables configured for IP: $EC2_IP"
EOF
    
    log_success "Environment variables configured"
    log_warning "Please update Google OAuth URLs in Google Console to use IP: $EC2_IP"
}

# Deploy application
deploy_application() {
    log_info "Deploying Sprintify application..."
    
    ssh -i "$PEM_KEY" "$EC2_HOST" << EOF
        cd $REMOTE_DIR
        
        # Stop existing containers
        docker-compose down -v 2>/dev/null || true
        
        # Remove unused images and volumes
        docker system prune -f
        
        # Build and start services
        docker-compose up --build -d
        
        # Wait for services to be ready
        echo "Waiting for services to start..."
        sleep 30
        
        # Check service status
        docker-compose ps
        
        # Test backend health
        sleep 10
        curl -f http://localhost:8000/api/health || echo "Backend health check failed"
        
        # Test frontend
        curl -f http://localhost/health || echo "Frontend health check failed"
EOF
    
    log_success "Application deployed successfully"
}

# Main deployment function
main() {
    log_info "Starting Sprintify deployment to AWS EC2..."
    
    check_prerequisites
    install_docker
    transfer_files
    setup_environment
    deploy_application
    
    # Get final status
    EC2_IP=$(ssh -i "$PEM_KEY" "$EC2_HOST" "curl -s http://169.254.169.254/latest/meta-data/public-ipv4")
    
    log_success "🎉 Sprintify deployed successfully!"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "🚀 SPRINTIFY DEPLOYMENT COMPLETE"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "🌐 Application URL: http://$EC2_IP"
    echo "🔧 Backend API: http://$EC2_IP:8000"
    echo "📊 Health Check: http://$EC2_IP/health"
    echo ""
    echo "📋 Next Steps:"
    echo "1. Update Google OAuth redirect URLs in Google Console"
    echo "2. Configure your domain DNS (if using custom domain)"
    echo "3. Set up SSL certificates for HTTPS"
    echo "4. Configure email settings in .env file"
    echo ""
    echo "🔍 To monitor logs: ssh -i $PEM_KEY $EC2_HOST 'cd $REMOTE_DIR && docker-compose logs -f'"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
}

# Run main function
main "$@"