#!/bin/bash
# Setup script for Django backend

echo "Setting up Study Bridge Django Backend..."

# Create virtual environment
echo "Creating virtual environment..."
python -m venv venv

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "Installing dependencies..."
pip install --upgrade pip
pip install -r requirements.txt

# Create .env file if not exists
if [ ! -f .env ]; then
    echo "Creating .env file from template..."
    cp .env.example .env
    echo "⚠️  Please edit .env file with your configuration before running migrations"
fi

# Run migrations
echo "Running database migrations..."
python manage.py migrate

# Seed initial data
echo "Seeding initial data..."
python seed_data.py

# Create superuser
echo "Creating superuser..."
echo "You will be prompted to create an admin user:"
python manage.py createsuperuser

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the development server:"
echo "  source venv/bin/activate"
echo "  python manage.py runserver"
echo ""
echo "Admin panel: http://localhost:8000/admin/"
echo "API endpoints: http://localhost:8000/api/"
