@echo off
REM Setup script for Django backend (Windows)

echo Setting up Study Bridge Django Backend...

REM Create virtual environment
echo Creating virtual environment...
python -m venv venv

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate

REM Install dependencies
echo Installing dependencies...
pip install --upgrade pip
pip install -r requirements.txt

REM Create .env file if not exists
if not exist .env (
    echo Creating .env file from template...
    copy .env.example .env
    echo ⚠️  Please edit .env file with your configuration before running migrations
)

REM Run migrations
echo Running database migrations...
python manage.py migrate

REM Seed initial data
echo Seeding initial data...
python seed_data.py

REM Create superuser
echo Creating superuser...
echo You will be prompted to create an admin user:
python manage.py createsuperuser

echo.
echo ✅ Setup complete!
echo.
echo To start the development server:
echo   venv\Scripts\activate
echo   python manage.py runserver
echo.
echo Admin panel: http://localhost:8000/admin/
echo API endpoints: http://localhost:8000/api/

pause
