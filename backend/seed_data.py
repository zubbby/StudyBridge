"""
Data Migration to seed initial content from existing site
Run: python manage.py migrate && python manage.py shell < seed_data.py
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'studybridge.settings')
django.setup()

from apps.siteconfig.models import SiteConfig, IntakeInfo, RequiredDocument, TrustBadge
from apps.navigation.models import NavItem
from apps.pages.models import Page, PageSection, SectionItem


def seed_site_config():
    """Seed initial site configuration"""
    config, _ = SiteConfig.objects.get_or_create(pk=1)
    config.name = 'Study Bridge Consulting'
    config.legal_name = 'STUDYBRIDGE CONSULTING LTD.'
    config.tagline = "Your Gateway to Japan"
    config.description = "Nigeria's premier Japan-exclusive study abroad consultancy."
    config.url = 'https://www.studybridgeconsulting.com'
    config.email_primary = 'admin@consultstudybridge.com'
    config.email_secondary = 'consultstudybridge@gmail.com'
    config.phone_primary = '+2348137639651'
    config.phone_secondary = '+8190618616606'
    config.phone_display = '+234 813 763 9651'
    config.whatsapp_number = '2348137639651'
    config.address_nigeria = 'No. 5 Nwafor Uruagu, Nnewi, Anambra State, Nigeria'
    config.address_japan = '1-3-202 Sakae, Satte City, Saitama Prefecture, Japan'
    config.registration_authority = 'Corporate Affairs Commission (CAC), Nigeria'
    config.registration_number = 'CAC No. 8836399'
    config.ceo_name = 'Agbodike Onyekachukwu Richard'
    config.ceo_title = 'Chief Executive Officer'
    config.save()
    print('✓ SiteConfig created')


def seed_intake_info():
    """Seed intake information"""
    IntakeInfo.objects.get_or_create(
        next_intake='October 2026',
        defaults={
            'application_deadline': 'July 2026',
            'preparation_start': 'Start Now - N5 and Interview Prep Open',
            'is_active': True
        }
    )
    print('✓ IntakeInfo created')


def seed_trust_badges():
    """Seed trust badges"""
    badges = [
        {'icon': 'Users', 'value': '200', 'suffix': '+', 'label': 'Students Guided', 'order': 1},
        {'icon': 'Target', 'value': '100', 'suffix': '%', 'label': 'Japan Focus', 'order': 2},
        {'icon': 'Globe', 'value': '8', 'suffix': '+', 'label': 'Partner Schools', 'order': 3},
        {'icon': 'CheckCircle', 'value': '98', 'suffix': '%', 'label': 'Client Satisfaction', 'order': 4},
    ]
    for badge in badges:
        TrustBadge.objects.get_or_create(
            label=badge['label'],
            defaults=badge
        )
    print('✓ TrustBadges created')


def seed_navigation():
    """Seed navigation menu"""
    # Clear existing
    NavItem.objects.all().delete()
    
    # Main nav items
    items = [
        {'label': 'Home', 'href': '/', 'order': 1, 'show_in_main_nav': True, 'show_in_footer': True},
        {'label': 'About', 'href': '/about', 'order': 2, 'show_in_main_nav': True, 'show_in_footer': True},
        {'label': 'Services', 'href': '/services', 'order': 3, 'show_in_main_nav': True, 'show_in_footer': True},
        {'label': 'Study in Japan', 'href': '/study-in-japan', 'order': 4, 'show_in_main_nav': True, 'show_in_footer': False},
        {'label': 'Universities', 'href': '/universities', 'order': 5, 'show_in_main_nav': True, 'show_in_footer': True},
        {'label': 'Scholarships', 'href': '/scholarships', 'order': 6, 'show_in_main_nav': True, 'show_in_footer': True},
        {'label': 'Process', 'href': '/process', 'order': 7, 'show_in_main_nav': True, 'show_in_footer': False},
        {'label': 'Testimonials', 'href': '/testimonials', 'order': 8, 'show_in_main_nav': True, 'show_in_footer': True},
        {'label': 'Blog', 'href': '/blog', 'order': 9, 'show_in_main_nav': True, 'show_in_footer': True},
        {'label': 'Contact', 'href': '/contact', 'order': 10, 'show_in_main_nav': True, 'show_in_footer': True, 'is_highlighted': True},
    ]
    
    for item in items:
        NavItem.objects.create(**item)
    
    print('✓ Navigation created')


def seed_pages():
    """Seed initial pages with sections"""
    # Home page
    home, _ = Page.objects.get_or_create(
        slug='home',
        defaults={
            'title': 'Home',
            'seo_title': 'Study Bridge Consulting - Your Gateway to Japan',
            'is_active': True,
            'order': 1
        }
    )
    print('✓ Pages created')


def main():
    print('Seeding initial data...\n')
    seed_site_config()
    seed_intake_info()
    seed_trust_badges()
    seed_navigation()
    seed_pages()
    print('\n✅ All initial data seeded successfully!')
    print('\nNext steps:')
    print('1. Create superuser: python manage.py createsuperuser')
    print('2. Run server: python manage.py runserver')
    print('3. Access admin at: http://localhost:8000/admin/')


if __name__ == '__main__':
    main()
