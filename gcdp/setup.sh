# GCDP Setup Script

#!/bin/bash

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}╔════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     GCDP - Global Curriculum Design Platform          ║${NC}"
echo -e "${BLUE}║          Setup & Installation Script                   ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker is not installed. Please install Docker first.${NC}"
    echo "Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

echo -e "${GREEN}✓ Docker is installed${NC}"

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo -e "${RED}❌ Docker Compose is not installed.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Docker Compose is installed${NC}"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠ Node.js is not installed. You'll need it for local development.${NC}"
    echo "Visit: https://nodejs.org/"
    NODE_INSTALLED=false
else
    echo -e "${GREEN}✓ Node.js is installed ($(node --version))${NC}"
    NODE_INSTALLED=true
fi

echo ""
echo -e "${YELLOW}─────────────────────────────────────────────────────────${NC}"
echo ""

# Create .env file
if [ ! -f .env ]; then
    echo -e "${BLUE}📝 Creating .env file...${NC}"
    cp .env.example .env
    echo -e "${GREEN}✓ .env file created${NC}"
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

# Ask user for setup type
echo ""
echo -e "${YELLOW}Select setup type:${NC}"
echo "1) Docker only (recommended for testing)"
echo "2) Full local development (requires Node.js)"
echo ""
read -p "Enter choice [1-2]: " SETUP_TYPE

case $SETUP_TYPE in
    1)
        echo ""
        echo -e "${BLUE}🐳 Starting Docker services...${NC}"
        docker-compose up -d postgres redis
        
        echo ""
        echo -e "${GREEN}✓ Database and cache are running!${NC}"
        echo ""
        echo -e "${YELLOW}Next steps:${NC}"
        echo "1. Install frontend and backend dependencies manually"
        echo "2. Run 'npm run dev' in both frontend/ and backend/"
        echo "3. Open http://localhost:5173"
        ;;
    
    2)
        if [ "$NODE_INSTALLED" = false ]; then
            echo -e "${RED}❌ Node.js is required for full development setup.${NC}"
            exit 1
        fi
        
        echo ""
        echo -e "${BLUE}📦 Installing dependencies...${NC}"
        
        echo "Installing root dependencies..."
        npm install
        
        echo "Installing backend dependencies..."
        cd backend && npm install && cd ..
        
        echo "Installing frontend dependencies..."
        cd frontend && npm install && cd ..
        
        echo ""
        echo -e "${GREEN}✓ All dependencies installed!${NC}"
        
        echo ""
        echo -e "${BLUE}🐳 Starting Docker services...${NC}"
        docker-compose up -d postgres redis
        
        echo ""
        echo -e "${GREEN}✓ Setup complete!${NC}"
        ;;
    
    *)
        echo -e "${RED}Invalid choice${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${YELLOW}─────────────────────────────────────────────────────────${NC}"
echo ""
echo -e "${GREEN}🎉 GCDP Setup Complete!${NC}"
echo ""
echo -e "${BLUE}📍 Access Points:${NC}"
echo "   Frontend (PWA): http://localhost:5173"
echo "   Backend API:    http://localhost:3000"
echo "   API Health:     http://localhost:3000/health"
echo ""
echo -e "${BLUE}🔑 Default Login:${NC}"
echo "   Email:    admin@gcdp.local"
echo "   Password: admin123"
echo ""
echo -e "${YELLOW}📚 Documentation:${NC}"
echo "   - Full README:     README.md"
echo "   - Quick Start:     QUICKSTART.md"
echo "   - API Docs:        docs/API.md"
echo ""
echo -e "${BLUE}🚀 To start development:${NC}"
echo "   cd backend && npm run dev    # Terminal 1"
echo "   cd frontend && npm run dev   # Terminal 2"
echo ""
echo -e "${BLUE}📱 To build Android APK:${NC}"
echo "   Open android-app/ in Android Studio"
echo "   Or run: cd android-app && ./gradlew assembleRelease"
echo ""
echo -e "${GREEN}Happy coding! 🎓${NC}"
