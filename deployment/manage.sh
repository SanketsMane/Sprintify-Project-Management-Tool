#!/bin/bash

# Sprintify Management Script
# Author: Sanket Mane
# Description: Manage Sprintify deployment on AWS EC2

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Configuration
EC2_HOST="${EC2_HOST:-ubuntu@your-ec2-ip}"
PEM_KEY="${PEM_KEY:-/Users/sanketmane/Downloads/formo.pem}"
REMOTE_DIR="/home/ubuntu/sprintify"

log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# Show application status
show_status() {
    log_info "Checking Sprintify application status..."
    
    ssh -i "$PEM_KEY" "$EC2_HOST" << EOF
        cd $REMOTE_DIR
        echo "Docker Compose Services:"
        docker-compose ps
        
        echo -e "\nContainer Resource Usage:"
        docker stats --no-stream
        
        echo -e "\nDisk Usage:"
        df -h
        
        echo -e "\nMemory Usage:"
        free -h
EOF
}

# Show application logs
show_logs() {
    local service=${1:-""}
    
    if [ -n "$service" ]; then
        log_info "Showing logs for service: $service"
        ssh -i "$PEM_KEY" "$EC2_HOST" "cd $REMOTE_DIR && docker-compose logs --tail=100 -f $service"
    else
        log_info "Showing all application logs..."
        ssh -i "$PEM_KEY" "$EC2_HOST" "cd $REMOTE_DIR && docker-compose logs --tail=100 -f"
    fi
}

# Restart services
restart_services() {
    local service=${1:-""}
    
    if [ -n "$service" ]; then
        log_info "Restarting service: $service"
        ssh -i "$PEM_KEY" "$EC2_HOST" "cd $REMOTE_DIR && docker-compose restart $service"
    else
        log_info "Restarting all services..."
        ssh -i "$PEM_KEY" "$EC2_HOST" "cd $REMOTE_DIR && docker-compose restart"
    fi
    
    log_success "Services restarted successfully"
}

# Update application
update_application() {
    log_info "Updating Sprintify application..."
    
    # Transfer updated files
    rsync -avz --progress -e "ssh -i $PEM_KEY" \
        --exclude 'node_modules' \
        --exclude '.git' \
        --exclude 'dist' \
        --exclude 'build' \
        --exclude '*.log' \
        "$(pwd)/" "$EC2_HOST:$REMOTE_DIR/"
    
    # Rebuild and restart
    ssh -i "$PEM_KEY" "$EC2_HOST" << EOF
        cd $REMOTE_DIR
        docker-compose down
        docker-compose build --no-cache
        docker-compose up -d
EOF
    
    log_success "Application updated successfully"
}

# Backup data
backup_data() {
    local backup_name="sprintify_backup_$(date +%Y%m%d_%H%M%S)"
    
    log_info "Creating backup: $backup_name"
    
    ssh -i "$PEM_KEY" "$EC2_HOST" << EOF
        cd $REMOTE_DIR
        
        # Create backup directory
        mkdir -p backups
        
        # Export MongoDB data
        docker-compose exec -T mongodb mongodump --host localhost --port 27017 --db sprintify_db --out /data/backup
        
        # Copy backup to host
        docker cp \$(docker-compose ps -q mongodb):/data/backup ./backups/$backup_name
        
        # Compress backup
        tar -czf ./backups/$backup_name.tar.gz ./backups/$backup_name
        rm -rf ./backups/$backup_name
        
        echo "Backup created: ./backups/$backup_name.tar.gz"
EOF
    
    log_success "Backup completed: $backup_name.tar.gz"
}

# Setup SSL with Let's Encrypt
setup_ssl() {
    local domain=$1
    
    if [ -z "$domain" ]; then
        log_error "Please provide a domain name"
        echo "Usage: $0 ssl your-domain.com"
        exit 1
    fi
    
    log_info "Setting up SSL certificate for domain: $domain"
    
    ssh -i "$PEM_KEY" "$EC2_HOST" << EOF
        # Install certbot
        sudo apt-get update
        sudo apt-get install -y certbot python3-certbot-nginx
        
        # Stop nginx temporarily
        cd $REMOTE_DIR
        docker-compose stop nginx
        
        # Get SSL certificate
        sudo certbot certonly --standalone -d $domain --non-interactive --agree-tos --email contactsanket1@gmail.com
        
        # Copy certificates to nginx directory
        sudo mkdir -p $REMOTE_DIR/nginx/ssl
        sudo cp /etc/letsencrypt/live/$domain/fullchain.pem $REMOTE_DIR/nginx/ssl/cert.pem
        sudo cp /etc/letsencrypt/live/$domain/privkey.pem $REMOTE_DIR/nginx/ssl/key.pem
        sudo chown ubuntu:ubuntu $REMOTE_DIR/nginx/ssl/*
        
        # Update nginx configuration for SSL
        sed -i 's/#.*listen 443 ssl/    listen 443 ssl/' $REMOTE_DIR/nginx/conf.d/default.conf
        sed -i "s/your-domain.com/$domain/" $REMOTE_DIR/nginx/conf.d/default.conf
        
        # Restart nginx
        docker-compose up -d nginx
EOF
    
    log_success "SSL certificate configured for $domain"
}

# Show help
show_help() {
    echo "Sprintify Management Script"
    echo "Usage: $0 [COMMAND] [OPTIONS]"
    echo ""
    echo "Commands:"
    echo "  status                    Show application status"
    echo "  logs [service]           Show logs (optionally for specific service)"
    echo "  restart [service]        Restart services (optionally specific service)"
    echo "  update                   Update application with latest code"
    echo "  backup                   Backup MongoDB data"
    echo "  ssl <domain>            Setup SSL certificate for domain"
    echo "  help                     Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 status"
    echo "  $0 logs backend"
    echo "  $0 restart nginx"
    echo "  $0 ssl sprintify.yourdomain.com"
}

# Main script logic
case "${1:-}" in
    "status")
        show_status
        ;;
    "logs")
        show_logs "$2"
        ;;
    "restart")
        restart_services "$2"
        ;;
    "update")
        update_application
        ;;
    "backup")
        backup_data
        ;;
    "ssl")
        setup_ssl "$2"
        ;;
    "help"|"--help"|"-h")
        show_help
        ;;
    *)
        log_error "Unknown command: ${1:-}"
        show_help
        exit 1
        ;;
esac