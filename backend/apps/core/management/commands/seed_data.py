"""
Data Seeding Management Command for Study Bridge Consulting

This command populates the database with initial data from the frontend fallbacks.
Run with: python manage.py seed_data
"""
import json
from django.core.management.base import BaseCommand
from django.db import transaction
from apps.siteconfig.models import SiteConfig, IntakeInfo, TrustBadge, RequiredDocument
from apps.navigation.models import NavItem
from apps.services.models import Service, ServiceFeature
from apps.testimonials.models import Testimonial


class Command(BaseCommand):
    help = 'Seed the database with initial data from frontend fallbacks'

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE('Starting data seeding...'))
        
        with transaction.atomic():
            self.seed_site_config()
            self.seed_navigation()
            self.seed_services()
            self.seed_testimonials()
            
        self.stdout.write(self.style.SUCCESS('Data seeding completed successfully!'))

    def seed_site_config(self):
        """Create initial site configuration"""
        self.stdout.write('Seeding site configuration...')
        
        # Create SiteConfig singleton
        config, created = SiteConfig.objects.get_or_create(
            pk=1,
            defaults={
                'name': 'Study Bridge Consulting',
                'legal_name': 'STUDYBRIDGE CONSULTING LTD.',
                'tagline': 'Your Gateway to International Education',
                'description': 'Premier study abroad consultancy providing comprehensive support for international education.',
                'url': 'https://www.studybridgeconsulting.com',
                'email_primary': 'admin@consultstudybridge.com',
                'email_secondary': 'consultstudybridge@gmail.com',
                'phone_primary': '+2348137639651',
                'phone_secondary': '+8190618616606',
                'phone_display': '+234 813 763 9651',
                'whatsapp_number': '2348137639651',
                'whatsapp_message': 'Hello Study Bridge! I am interested in studying abroad. Can you guide me?',
                'address_nigeria': 'No. 5 Nwafor Uruagu, Nnewi, Anambra State, Nigeria',
                'address_japan': '1-3-202 Sakae, Satte City, Saitama Prefecture, Japan',
                'ceo_name': 'Agbodike Onyekachukwu Richard',
                'ceo_title': 'Chief Executive Officer',
            }
        )
        
        if created:
            self.stdout.write(self.style.SUCCESS(f'  Created SiteConfig: {config.name}'))
        else:
            self.stdout.write(f'  SiteConfig already exists: {config.name}')

        # Create IntakeInfo
        intake, created = IntakeInfo.objects.get_or_create(
            pk=1,
            defaults={
                'next_intake': 'October 2026',
                'application_deadline': 'July 2026',
                'preparation_start': 'Start Now - Language and Interview Prep Open',
                'is_active': True,
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS(f'  Created IntakeInfo: {intake.next_intake}'))

    def seed_navigation(self):
        """Create navigation menu items"""
        self.stdout.write('Seeding navigation items...')
        
        nav_structure = [
            {'label': 'Home', 'href': '/', 'order': 1},
            {'label': 'About', 'href': '/about', 'order': 2, 'children': [
                {'label': 'Our Story', 'href': '/about#story', 'order': 1},
                {'label': 'Our Team', 'href': '/about#team', 'order': 2},
                {'label': 'Credentials', 'href': '/about#credentials', 'order': 3},
            ]},
            {'label': 'Services', 'href': '/services', 'order': 3, 'children': [
                {'label': 'Application Support', 'href': '/services#applications', 'order': 1},
                {'label': 'Language Preparation', 'href': '/services#language', 'order': 2},
                {'label': 'Visa Assistance', 'href': '/services#visa', 'order': 3},
                {'label': 'Accommodation Help', 'href': '/services#accommodation', 'order': 4},
            ]},
            {'label': 'Universities', 'href': '/universities', 'order': 4},
            {'label': 'Process', 'href': '/process', 'order': 5},
            {'label': 'Testimonials', 'href': '/testimonials', 'order': 6},
            {'label': 'Blog', 'href': '/blog', 'order': 7},
            {'label': 'Contact', 'href': '/contact', 'order': 8},
        ]
        
        for item_data in nav_structure:
            children = item_data.pop('children', [])
            nav_item, created = NavItem.objects.get_or_create(
                href=item_data['href'],
                defaults={
                    **item_data,
                    'show_in_main_nav': True,
                    'show_in_footer': False,
                    'is_active': True,
                }
            )
            
            if created:
                self.stdout.write(self.style.SUCCESS(f'  Created NavItem: {nav_item.label}'))
                
                # Create children
                for child_data in children:
                    child, child_created = NavItem.objects.get_or_create(
                        href=child_data['href'],
                        defaults={
                            **child_data,
                            'parent': nav_item,
                            'show_in_main_nav': True,
                            'is_active': True,
                        }
                    )
                    if child_created:
                        self.stdout.write(self.style.SUCCESS(f'    Created Child: {child.label}'))

    def seed_services(self):
        """Create services with features"""
        self.stdout.write('Seeding services...')
        
        services_data = [
            {
                'name': 'Language School Application',
                'slug': 'application-processing',
                'icon': 'FileText',
                'short_description': 'We handle the complete application process to accredited language schools on your behalf, ensuring your documents meet every requirement.',
                'full_description': 'Comprehensive application support including document review, school selection guidance, and submission management.',
                'is_featured': False,
                'is_popular': False,
                'order': 1,
                'features': [
                    'Document review and preparation',
                    'School selection guidance',
                    'Application submission and follow-up',
                    'Communication with school admissions',
                    'Progress updates at every stage',
                ],
            },
            {
                'name': 'Interview Preparation',
                'slug': 'interview-preparation',
                'icon': 'Mic',
                'short_description': 'Schools and immigration officials conduct interviews. Our coaches prepare you for every question with structured mock sessions.',
                'full_description': 'One-on-one coaching to prepare for school and embassy interviews with proven frameworks.',
                'is_featured': False,
                'is_popular': False,
                'order': 2,
                'features': [
                    'One-on-one coaching sessions',
                    'Mock interview practice',
                    'Common question frameworks',
                    'Confidence-building techniques',
                    'Cultural etiquette guidance',
                ],
            },
            {
                'name': 'Language Preparation',
                'slug': 'language-preparation',
                'icon': 'BookOpen',
                'short_description': 'Our structured language preparation program covers all competencies needed for your study abroad journey.',
                'full_description': 'Comprehensive language training program with certification upon completion.',
                'is_featured': True,
                'is_popular': True,
                'order': 3,
                'features': [
                    'Structured curriculum',
                    'Small group and individual options',
                    'Comprehensive language training',
                    'Conversational practice',
                    'Certification upon completion',
                ],
            },
            {
                'name': 'Student Visa Application',
                'slug': 'visa-support',
                'icon': 'FileCheck',
                'short_description': 'We guide you through the student visa application process, ensuring all documentation is properly prepared.',
                'full_description': 'Complete visa application support including embassy appointment booking and document preparation.',
                'is_featured': False,
                'is_popular': False,
                'order': 4,
                'features': [
                    'Embassy appointment preparation',
                    'Visa application document checklist',
                    'Financial document guidance',
                    'Form filling support',
                    'Follow-up and query resolution',
                ],
            },
            {
                'name': 'Accommodation Assistance',
                'slug': 'accommodation',
                'icon': 'Home',
                'short_description': 'Arriving without housing secured is stressful. We help you identify and arrange suitable accommodation before you land.',
                'full_description': 'Pre-arrival accommodation support including dormitory applications and area guidance.',
                'is_featured': False,
                'is_popular': False,
                'order': 5,
                'features': [
                    'School dormitory applications',
                    'Private share house options',
                    'Guesthouse recommendations',
                    'Area and commute guidance',
                    'Pre-arrival setup checklist',
                ],
            },
        ]
        
        for service_data in services_data:
            features = service_data.pop('features', [])
            service, created = Service.objects.get_or_create(
                slug=service_data['slug'],
                defaults={
                    **service_data,
                    'color': 'navy',
                    'is_active': True,
                }
            )
            
            if created:
                self.stdout.write(self.style.SUCCESS(f'  Created Service: {service.name}'))
                
                # Create features
                for i, feature_text in enumerate(features):
                    ServiceFeature.objects.create(
                        service=service,
                        text=feature_text,
                        order=i + 1,
                    )
                    self.stdout.write(self.style.SUCCESS(f'    Created Feature: {feature_text[:40]}...'))
            else:
                self.stdout.write(f'  Service already exists: {service.name}')

    def seed_testimonials(self):
        """Create testimonials"""
        self.stdout.write('Seeding testimonials...')
        
        testimonials_data = [
            {
                'name': 'Student Success Story',
                'origin': 'International',
                'destination': 'Study Abroad',
                'program': 'Language Course',
                'school': 'Partner Institution',
                'quote': 'Study Bridge provided exceptional support throughout my entire journey. From application to arrival, they were there every step of the way.',
                'rating': 5,
                'year': '2025',
                'outcome': 'Successfully enrolled abroad',
                'is_featured': True,
                'order': 1,
            },
            {
                'name': 'Another Success',
                'origin': 'International',
                'destination': 'Study Destination',
                'program': 'Language Program',
                'school': 'Partner School',
                'quote': 'The interview preparation and language training made all the difference. I felt confident and well-prepared throughout the process.',
                'rating': 5,
                'year': '2025',
                'outcome': 'Secured admission and visa',
                'is_featured': True,
                'order': 2,
            },
            {
                'name': 'Happy Student',
                'origin': 'International',
                'destination': 'Study Location',
                'program': 'Language Studies',
                'school': 'Partner Institution',
                'quote': 'Professional, responsive, and genuinely invested in my success. Study Bridge made my study abroad dream a reality.',
                'rating': 5,
                'year': '2024',
                'outcome': 'Now studying abroad',
                'is_featured': True,
                'order': 3,
            },
        ]
        
        for testimonial_data in testimonials_data:
            testimonial, created = Testimonial.objects.get_or_create(
                name=testimonial_data['name'],
                quote=testimonial_data['quote'],
                defaults={
                    **testimonial_data,
                    'is_active': True,
                }
            )
            
            if created:
                self.stdout.write(self.style.SUCCESS(f'  Created Testimonial: {testimonial.name}'))
            else:
                self.stdout.write(f'  Testimonial already exists: {testimonial.name}')
