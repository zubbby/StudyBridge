# Study Bridge Django CMS Backend

## Project Structure

```
/SBC/backend/
├── manage.py
├── requirements.txt
├── studybridge/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── apps/
│   ├── __init__.py
│   ├── siteconfig/          # Global site settings
│   ├── pages/               # Dynamic pages
│   ├── services/            # Services content
│   ├── universities/        # Schools/institutions
│   ├── testimonials/        # Student testimonials
│   ├── blog/                # Blog posts
│   ├── scholarships/        # Scholarship info
│   ├── navigation/          # Navigation menu
│   └── media/               # Media uploads
```

## Installation

```bash
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

## Environment Variables

Create `.env` file:
```
DEBUG=True
SECRET_KEY=your-secret-key-here
DB_NAME=studybridge
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```
