#!/usr/bin/env python
"""
Migrate Frontend Content to Backend
====================================
This script extracts hardcoded content from frontend files
and creates corresponding database entries in the backend.

Run this script from the backend directory:
    python migrate_content.py

The script is idempotent - safe to run multiple times.
"""
import os
import sys
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'studybridge.settings')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
django.setup()

from apps.pages.models import Page, PageSection, SectionItem
from apps.services.models import Service, ServiceFeature, ServiceDetail
from apps.blog.models import BlogCategory, BlogPost


def create_or_update_page(slug, title, seo_title='', seo_description='', order=0):
    """Create or update a page"""
    page, created = Page.objects.get_or_create(
        slug=slug,
        defaults={
            'title': title,
            'seo_title': seo_title or title,
            'seo_description': seo_description,
            'order': order,
            'is_active': True,
        }
    )
    if not created:
        page.title = title
        page.seo_title = seo_title or title
        page.save()
    print(f"  {'Created' if created else 'Updated'} page: {title}")
    return page


def create_section(page, section_type, title, subtitle='', content='',
                   hero_badge='', hero_cta_text='', hero_cta_link='',
                   background_color='', accent_color='', order=0):
    """Create or update a page section"""
    section, created = PageSection.objects.get_or_create(
        page=page,
        section_type=section_type,
        order=order,
        defaults={
            'title': title,
            'subtitle': subtitle,
            'content': content,
            'hero_badge': hero_badge,
            'hero_cta_text': hero_cta_text,
            'hero_cta_link': hero_cta_link,
            'background_color': background_color,
            'accent_color': accent_color,
            'is_active': True,
        }
    )
    if not created:
        section.title = title
        section.subtitle = subtitle
        section.content = content
        section.save()
    print(f"    {'Created' if created else 'Updated'} section: {title}")
    return section


def create_section_item(section, title, subtitle='', description='',
                       icon='', value='', suffix='', link_text='', link_url='',
                       step_number=None, duration='', order=0):
    """Create or update a section item"""
    item, created = SectionItem.objects.get_or_create(
        section=section,
        title=title,
        defaults={
            'subtitle': subtitle,
            'description': description,
            'icon': icon,
            'value': value,
            'suffix': suffix,
            'link_text': link_text,
            'link_url': link_url,
            'step_number': step_number,
            'duration': duration,
            'order': order,
            'is_active': True,
        }
    )
    if not created:
        item.description = description
        item.save()
    return item


def migrate_home_page():
    """Migrate Home page content"""
    print("\n🏠 Migrating Home Page...")
    
    page = create_or_update_page(
        slug='home',
        title='Home',
        seo_title="Study Bridge Consulting - Nigeria's Japan Study Abroad Specialists",
        seo_description="Study Bridge Consulting provides comprehensive study abroad support. We guide students through language school applications, visa processes, and accommodation assistance.",
        order=0,
    )
    
    # Hero Carousel Slides
    slides = [
        {
            'title': 'Your Bridge to Studying in Japan',
            'subtitle': "Nigeria's only Japan-exclusive study abroad consultancy. From language preparation to visa approval, we guide you every step.",
            'badge': 'Now Enrolling: October 2025 Intake',
            'cta_text': 'Book Free Consultation',
            'cta_link': '/contact',
        },
        {
            'title': '150-Hour N5 Language Certification',
            'subtitle': 'Start with zero Japanese and graduate with an official certificate recognized by Japanese language schools.',
            'badge': 'Flagship Program',
            'cta_text': 'Learn More',
            'cta_link': '/services',
        },
        {
            'title': 'From First Call to First Day in Japan',
            'subtitle': 'Our proven 7-step process handles everything: documents, applications, COE, visa, and accommodation.',
            'badge': 'Our Process',
            'cta_text': 'See How It Works',
            'cta_link': '/process',
        },
    ]
    
    # Create hero section with slides as items
    hero = create_section(
        page=page,
        section_type='hero_carousel',
        title='Home Hero Carousel',
        order=0,
    )
    
    for i, slide in enumerate(slides):
        create_section_item(
            hero,
            title=slide['title'],
            subtitle=slide['badge'],
            description=slide['subtitle'],
            link_text=slide['cta_text'],
            link_url=slide['cta_link'],
            order=i,
        )
    
    # Trust Indicators
    trust = create_section(
        page=page,
        section_type='stats',
        title='Trust Indicators',
        order=1,
    )
    create_section_item(trust, 'Registered Company', description='STUDYBRIDGE CONSULTING LTD.', icon='Building', order=0)
    create_section_item(trust, 'Japan Office', description='Satte City, Saitama', icon='MapPin', order=1)
    create_section_item(trust, 'End-to-End Support', description='From N5 to Arrival', icon='Plane', order=2)
    
    print("  ✓ Home page migrated successfully")


def migrate_about_page():
    """Migrate About page content"""
    print("\n📄 Migrating About Page...")
    
    page = create_or_update_page(
        slug='about',
        title='About Us',
        seo_title="About Us - Nigeria's Japan Study Specialists",
        seo_description="Study Bridge Consulting is Nigeria's only Japan-exclusive study abroad consultancy. Learn about our story, mission, and the team behind your Japan journey.",
        order=1,
    )
    
    # Hero Section
    hero = create_section(
        page=page,
        section_type='hero',
        title='Building Bridges to Japan',
        subtitle='We are Nigeria\'s premier Japan-exclusive study abroad consultancy.',
        hero_badge='Who We Are',
        hero_cta_text='Book a Consultation',
        hero_cta_link='/contact',
        order=0,
    )
    
    # Stats Strip
    stats = create_section(
        page=page,
        section_type='stats',
        title='Key Facts',
        order=1,
    )
    create_section_item(stats, 'Proven Track Record', description='Successfully guided numerous students to Japan', order=0)
    create_section_item(stats, 'Specialized Focus', description='Deep expertise in Japanese education pathways', order=1)
    create_section_item(stats, 'Dual Presence', description='Operations in both Nigeria and Japan', order=2)
    create_section_item(stats, 'Fully Registered', description='Officially registered Nigerian company', order=3)
    
    # Our Story Section
    story = create_section(
        page=page,
        section_type='content',
        title='Our Story',
        subtitle='Japan-First, Globally Ready',
        content="""Study Bridge Consulting was founded with a singular mission: to be the most trusted bridge between Nigerian students and Japanese education. Our CEO, Agbodike Onyekachukwu Richard, identified a critical gap — students were relying on generalist agencies that lacked the deep Japan-specific knowledge needed to navigate COE applications, immigration requirements, and school standards.

Our Japan office in Saitama Prefecture gives us direct access to schools, institutions, and immigration insights that no Nigeria-only agency can replicate. While Japan remains our sole focus today, our vision extends toward opening pathways to other premier Asian education destinations in the future.""",
        order=2,
    )
    
    # Mission & Values
    values = create_section(
        page=page,
        section_type='cards',
        title='Mission & Values',
        subtitle='What We Stand For',
        content='Three principles guide every student interaction and every decision we make.',
        order=3,
    )
    create_section_item(values, 'Radical Specialization', 
                       description='We refuse to dilute our expertise. Japan is our one destination because it deserves dedicated mastery, not divided attention.',
                       icon='Target', order=0)
    create_section_item(values, 'Transparent Partnership',
                       description='No hidden steps, no vague promises. We walk alongside you with full visibility into every stage of your application journey.',
                       icon='Handshake', order=1)
    create_section_item(values, 'Excellence Under Pressure',
                       description='When immigration queries arise or documents hit issues, we do not retreat. We resolve. That commitment sets us apart.',
                       icon='Trophy', order=2)
    
    # Why Japan Section
    why_japan = create_section(
        page=page,
        section_type='cards',
        title='Why Japan?',
        subtitle='The Case for Japan as Your Study Destination',
        order=4,
    )
    create_section_item(why_japan, 'World-Class Education Quality',
                       description='Japan consistently ranks among the world\'s top education systems. Japanese language schools maintain rigorous academic standards that prepare students for university pathways.',
                       icon='GraduationCap', order=0)
    create_section_item(why_japan, 'Part-Time Work While Studying',
                       description='Student visa holders can legally work up to 28 hours per week during term and full-time during holidays, substantially offsetting living costs.',
                       icon='Briefcase', order=1)
    create_section_item(why_japan, 'Low Crime, High Quality of Life',
                       description='Japan is one of the safest countries in the world. Students and parents can have peace of mind about daily safety and environment.',
                       icon='Shield', order=2)
    create_section_item(why_japan, "Gateway to Asia's Largest Economy",
                       description='A Japanese education opens doors across Asia-Pacific. Japanese language proficiency is a major career differentiator globally.',
                       icon='Globe', order=3)
    create_section_item(why_japan, 'Generous Scholarship Options',
                       description='MEXT government scholarships, private university grants, and school-level bursaries make Japan more affordable than many perceive.',
                       icon='Banknote', order=4)
    create_section_item(why_japan, 'Clear, Structured Immigration Pathway',
                       description="Japan's COE-based student visa system is transparent and well-structured. When you work with specialists who know the process, approvals are predictable.",
                       icon='FileText', order=5)
    
    # Team Section
    team = create_section(
        page=page,
        section_type='team',
        title='Our Team',
        subtitle='The People Behind Your Journey',
        content='A dedicated team with on-the-ground Japan experience and deep immigration knowledge.',
        order=5,
    )
    create_section_item(team, 'Agbodike Onyekachukwu Richard',
                       subtitle='Chief Executive Officer',
                       description='Authorized representative and lead consultant. Oversees all institutional partnerships, official correspondence, and strategic direction.',
                       value='Japan Immigration Specialist, COE Expert, Company Signatory',
                       order=0)
    create_section_item(team, 'Admissions Consultant',
                       subtitle='School Relations Lead',
                       description='Manages direct relationships with partner schools in Japan. Oversees all application submissions and school-side correspondence.',
                       value='Japan Resident, School Network Manager',
                       order=1)
    create_section_item(team, 'Language Coach',
                       subtitle='N5 Program Lead',
                       description='Leads the N5 Japanese language preparation curriculum. Issues 150-hour certifications and prepares students for school interviews.',
                       value='JLPT N2 Certified, Language Instructor',
                       order=2)
    
    # Credentials Section
    credentials = create_section(
        page=page,
        section_type='cards',
        title='Our Official Credentials',
        subtitle='Full transparency on our legal registration and contact details.',
        background_color='bg-brand-navy-500',
        order=6,
    )
    create_section_item(credentials, 'Japan Office',
                       description='Satte City, Saitama Prefecture, Japan',
                       icon='MapPin', order=0)
    create_section_item(credentials, 'Nigeria Office',
                       description='No. 5 Nwafor Uruagu, Nnewi, Anambra State, Nigeria',
                       icon='MapPin', order=1)
    create_section_item(credentials, 'Company Name',
                       description='STUDYBRIDGE CONSULTING LTD.',
                       icon='Building', order=2)
    
    print("  ✓ About page migrated successfully")


def migrate_services():
    """Migrate Services"""
    print("\n🛠️  Migrating Services...")
    
    services_data = [
        {
            'name': 'N5 Language Preparation + 150-Hour Certification',
            'slug': 'n5-language',
            'icon': 'BookOpen',
            'short_description': 'Our flagship service. Start with zero Japanese and complete our structured 150-hour program.',
            'full_description': 'Start with zero Japanese and complete our structured 150-hour program covering hiragana, katakana, basic kanji, grammar, and conversational Japanese. Upon completion, we issue your official 150-hour language certificate.',
            'is_featured': True,
            'is_popular': True,
            'color': 'red',
            'features': [
                'Hiragana, Katakana, and basic Kanji covered',
                'Conversational Japanese for daily life in Japan',
                'Small group and individual session options',
                'Structured 8-12 week curriculum',
                'Official 150-hour certificate issued on completion',
                'Recognized by Japanese language schools',
            ],
            'details': [
                {'label': 'Hiragana & Katakana', 'hours': '30 hrs', 'percent': 60},
                {'label': 'Basic Kanji (N5 Level)', 'hours': '40 hrs', 'percent': 80},
                {'label': 'Grammar & Sentence Structure', 'hours': '50 hrs', 'percent': 100},
                {'label': 'Conversational Practice', 'hours': '30 hrs', 'percent': 60},
            ],
        },
        {
            'name': 'Language School Application',
            'slug': 'school-application',
            'icon': 'FileText',
            'short_description': 'We handle the complete application process to our partner Japanese language school on your behalf.',
            'full_description': 'We handle the complete application process to our partner Japanese language school on your behalf. Every document, every form, every follow-up.',
            'color': 'navy',
            'features': [
                'Document review and preparation assistance',
                'School selection and fit assessment',
                'Application form completion',
                'Direct submission to school admissions',
                'All school correspondence managed',
            ],
        },
        {
            'name': 'Interview Preparation',
            'slug': 'interview-prep',
            'icon': 'Mic',
            'short_description': 'Japanese language schools and immigration officials conduct interviews in Japanese. Our coaches prepare you thoroughly.',
            'full_description': 'Japanese language schools and immigration officials conduct interviews in Japanese. Our coaches prepare you thoroughly with structured mock sessions.',
            'color': 'gold',
            'features': [
                'One-on-one coaching with experienced advisor',
                'Full mock interview simulations',
                'Common question scripts and frameworks',
                'Japanese cultural etiquette guidance',
                'Confidence-building techniques',
            ],
        },
        {
            'name': 'Certificate of Eligibility (COE)',
            'slug': 'coe-support',
            'icon': 'ShieldCheck',
            'short_description': 'The COE is the most critical document in your Japan student journey. We guide you through the entire process.',
            'full_description': 'The COE is the most critical document in your Japan student journey. Issued by Japanese Immigration, it is required before your visa application.',
            'color': 'red',
            'features': [
                'Complete document checklist and verification',
                'School-side COE application coordination',
                'Immigration progress tracking',
                'Query and issue resolution',
                'COE receipt and forwarding',
            ],
        },
        {
            'name': 'Visa Application Support',
            'slug': 'visa-support',
            'icon': 'FileCheck',
            'short_description': 'With your COE in hand, we guide your student visa application at the Japanese Embassy.',
            'full_description': 'With your COE in hand, we guide your student visa application at the Japanese Embassy in Abuja or Consulate in Lagos. No guesswork, no missing documents.',
            'color': 'navy',
            'features': [
                'Embassy appointment preparation',
                'Visa application document checklist',
                'Financial document guidance',
                'Form completion support',
                'Follow-up and query resolution',
            ],
        },
        {
            'name': 'Accommodation in Japan',
            'slug': 'accommodation',
            'icon': 'Home',
            'short_description': 'Arriving in Japan without secured housing is stressful. We help you arrange suitable accommodation before you land.',
            'full_description': 'Arriving in Japan without secured housing is one of the most stressful scenarios for new students. We help you arrange suitable accommodation before you board your flight.',
            'color': 'navy',
            'features': [
                'School dormitory application assistance',
                'Private share house options',
                'Guesthouse and monthly apartment guidance',
                'Area and commute advisory',
                'Pre-arrival setup checklist',
            ],
        },
    ]
    
    for svc_data in services_data:
        slug = svc_data.pop('slug')
        features = svc_data.pop('features', [])
        details = svc_data.pop('details', [])
        
        service, created = Service.objects.get_or_create(
            slug=slug,
            defaults={
                'name': svc_data['name'],
                'icon': svc_data['icon'],
                'short_description': svc_data['short_description'],
                'full_description': svc_data.get('full_description', ''),
                'is_featured': svc_data.get('is_featured', False),
                'is_popular': svc_data.get('is_popular', False),
                'color': svc_data.get('color', 'navy'),
                'is_active': True,
            }
        )
        
        if not created:
            service.name = svc_data['name']
            service.short_description = svc_data['short_description']
            service.save()
        
        # Add features
        for i, feature_text in enumerate(features):
            ServiceFeature.objects.get_or_create(
                service=service,
                text=feature_text,
                defaults={'order': i}
            )
        
        # Add details (program structure)
        for i, detail in enumerate(details):
            ServiceDetail.objects.get_or_create(
                service=service,
                label=detail['label'],
                defaults={
                    'hours': detail['hours'],
                    'percent': detail['percent'],
                    'order': i,
                }
            )
        
        print(f"  {'Created' if created else 'Updated'} service: {svc_data['name']}")
    
    print("  ✓ Services migrated successfully")


def migrate_blog_categories():
    """Migrate Blog Categories"""
    print("\n📝 Migrating Blog Categories...")
    
    categories = [
        {'name': 'Study Guides', 'slug': 'study-guides', 'color': 'navy', 'icon': 'BookOpen'},
        {'name': 'Immigration', 'slug': 'immigration', 'color': 'red', 'icon': 'FileText'},
        {'name': 'Student Life', 'slug': 'student-life', 'color': 'gold', 'icon': 'Home'},
        {'name': 'Success Stories', 'slug': 'success-stories', 'color': 'navy', 'icon': 'Trophy'},
    ]
    
    for cat_data in categories:
        cat, created = BlogCategory.objects.get_or_create(
            slug=cat_data['slug'],
            defaults={
                'name': cat_data['name'],
                'color': cat_data['color'],
                'icon': cat_data['icon'],
                'is_active': True,
            }
        )
        print(f"  {'Created' if created else 'Exists'} category: {cat_data['name']}")
    
    print("  ✓ Blog categories migrated successfully")


def migrate_study_in_japan_page():
    """Migrate Study In Japan page content"""
    print("\n🎌 Migrating Study In Japan Page...")
    
    page = create_or_update_page(
        slug='study-in-japan',
        title='Study in Japan',
        seo_title='Study in Japan - Complete Guide for Nigerian Students',
        seo_description='Comprehensive guide to studying in Japan: programs, visa requirements, cities, and FAQs for Nigerian students.',
        order=3,
    )
    
    # Hero Section
    hero = create_section(
        page=page,
        section_type='hero',
        title='Study in Japan',
        subtitle='Everything you need to know about studying in Japan as a Nigerian student.',
        hero_badge='Complete Guide',
        hero_cta_text='Start Your Application',
        hero_cta_link='/contact',
        order=0,
    )
    
    # Programs Section
    programs = create_section(
        page=page,
        section_type='cards',
        title='Study Programs',
        subtitle='Choose Your Pathway',
        content='Japan offers multiple pathways for international students. Find the right fit for your goals.',
        order=1,
    )
    create_section_item(programs, 'Japanese Language Schools',
                       subtitle='Primary Track',
                       description='Intensive Japanese language programs typically lasting 1-2 years. The primary entry pathway for most Nigerian students.',
                       icon='BookOpen', order=0)
    create_section_item(programs, 'University (Undergraduate)',
                       subtitle='Advanced Track',
                       description='Full 4-year undergraduate degrees at Japanese national or private universities. Requires N2 or higher Japanese proficiency.',
                       icon='GraduationCap', order=1)
    create_section_item(programs, 'Vocational Colleges (Senmon Gakko)',
                       subtitle='Skills Track',
                       description='Specialized vocational programs in IT, business, culinary arts, fashion, and more. Strong industry connections.',
                       icon='Wrench', order=2)
    create_section_item(programs, 'Graduate Programs (Masters / PhD)',
                       subtitle='Research Track',
                       description='Postgraduate research degrees at Japanese universities. Many programs available in English.',
                       icon='FlaskConical', order=3)
    
    # Visa Steps Section
    visa = create_section(
        page=page,
        section_type='timeline',
        title='Visa Application Process',
        subtitle='4 Steps to Your Student Visa',
        order=2,
    )
    create_section_item(visa, 'Complete Language Preparation',
                       description='Complete our 150-hour N5 program and receive your language certificate.',
                       step_number=1, duration='8-12 weeks', order=0)
    create_section_item(visa, 'School Application & Acceptance',
                       description='We submit your full application package to the school.',
                       step_number=2, duration='4-8 weeks', order=1)
    create_section_item(visa, 'COE Application by School',
                       description='Your school applies to Japan Immigration Bureau for your Certificate of Eligibility.',
                       step_number=3, duration='4-8 weeks', order=2)
    create_section_item(visa, 'Visa Application at Embassy',
                       description='With your COE, apply for your student visa at the Japanese Embassy.',
                       step_number=4, duration='2-4 weeks', order=3)
    
    print("  ✓ Study In Japan page migrated successfully")


def migrate_universities_page():
    """Migrate Universities page content"""
    print("\n🏫 Migrating Universities Page...")
    
    page = create_or_update_page(
        slug='universities',
        title='Partner Universities',
        seo_title='Partner Universities - Japanese Language Schools & Institutions',
        seo_description='We work with carefully vetted, accredited Japanese language schools. Find the right fit for your Japan study journey.',
        order=4,
    )
    
    # Hero Section
    hero = create_section(
        page=page,
        section_type='hero',
        title='Japanese Language Schools',
        subtitle='We work with carefully vetted, accredited institutions across Japan.',
        hero_badge='Partner Institutions',
        hero_cta_text='View All Schools',
        hero_cta_link='/contact',
        order=0,
    )
    
    # Featured Partner
    partner = create_section(
        page=page,
        section_type='content',
        title='ISI Language School',
        subtitle='Featured Partner',
        content='ISI Japanese Language School is one of Japan\'s most established and reputable language institutions, with campuses across Tokyo. Known for structured curriculum and strong visa approval record.\n\n• April & October Intakes\n• JLPT Preparation\n• University Pathway Programs',
        order=1,
    )
    
    print("  ✓ Universities page migrated successfully")


def migrate_scholarships_page():
    """Migrate Scholarships page content"""
    print("\n💰 Migrating Scholarships Page...")
    
    page = create_or_update_page(
        slug='scholarships',
        title='Scholarships',
        seo_title='Scholarships - Funding Your Study in Japan',
        seo_description='Explore scholarship opportunities for studying in Japan including MEXT, university grants, and school-specific bursaries.',
        order=5,
    )
    
    # Hero Section
    hero = create_section(
        page=page,
        section_type='hero',
        title='Scholarships & Funding',
        subtitle='Financial support options to make your Japan study dream affordable.',
        hero_badge='Funding Guide',
        hero_cta_text='Check Eligibility',
        hero_cta_link='/contact',
        order=0,
    )
    
    # MEXT Scholarship
    mext = create_section(
        page=page,
        section_type='cards',
        title='MEXT Scholarship',
        subtitle='Japanese Government Scholarship',
        content='The Ministry of Education, Culture, Sports, Science and Technology (MEXT) offers full scholarships covering tuition, monthly stipend, and airfare.',
        order=1,
    )
    create_section_item(mext, 'Undergraduate Scholarship',
                       description='Full tuition coverage + ¥117,000/month stipend + airfare.',
                       value='¥117,000', suffix='/month', order=0)
    create_section_item(mext, 'Graduate Scholarship',
                       description='Full tuition + ¥143,000-¥145,000/month stipend + airfare.',
                       value='¥145,000', suffix='/month', order=1)
    
    # Other Scholarships
    other = create_section(
        page=page,
        section_type='cards',
        title='Other Funding Options',
        subtitle='Additional Support',
        order=2,
    )
    create_section_item(other, 'University-Specific Grants',
                       description='Many universities offer their own scholarships for international students.',
                       icon='School', order=0)
    create_section_item(other, 'Private Scholarships',
                       description='Various private foundations support international students in Japan.',
                       icon='Building', order=1)
    create_section_item(other, 'Part-Time Work',
                       description='Student visa allows up to 28 hours/week part-time work.',
                       icon='Briefcase', order=2)
    
    print("  ✓ Scholarships page migrated successfully")


def migrate_testimonials_page():
    """Migrate Testimonials page content"""
    print("\n💬 Migrating Testimonials Page...")
    
    page = create_or_update_page(
        slug='testimonials',
        title='Success Stories',
        seo_title='Success Stories - Student Testimonials',
        seo_description='Read success stories from Nigerian students who achieved their dream of studying in Japan through Study Bridge Consulting.',
        order=6,
    )
    
    # Hero Section
    hero = create_section(
        page=page,
        section_type='hero',
        title='Success Stories',
        subtitle='Hear from Nigerian students who achieved their dream of studying in Japan.',
        hero_badge='Testimonials',
        hero_cta_text='Start Your Journey',
        hero_cta_link='/contact',
        order=0,
    )
    
    # Sample Testimonials
    stories = create_section(
        page=page,
        section_type='cards',
        title='Student Experiences',
        subtitle='Real Stories',
        content='Our students share their journeys from first consultation to life in Japan.',
        order=1,
    )
    create_section_item(stories, 'Language School Student',
                       subtitle='Tokyo, Japan',
                       description='"Study Bridge made the entire process smooth. From my N5 preparation to getting my visa, they were with me every step."',
                       icon='MessageCircle', order=0)
    create_section_item(stories, 'University Student',
                       subtitle='Osaka, Japan',
                       description='"I never thought I could study in Japan until I found Study Bridge. Their guidance was invaluable."',
                       icon='MessageCircle', order=1)
    
    print("  ✓ Testimonials page migrated successfully")


def migrate_contact_page():
    """Migrate Contact Page"""
    print("\n📞 Migrating Contact Page...")
    
    page = create_or_update_page(
        slug='contact',
        title='Contact Us',
        seo_title='Contact Us - Get in Touch With Study Bridge',
        seo_description='Ready to start your Japan study journey? Contact Study Bridge Consulting for a free consultation.',
        order=7,
    )
    
    # Hero Section
    hero = create_section(
        page=page,
        section_type='hero',
        title='Get in Touch',
        subtitle='Ready to start your Japan study journey? Book a free consultation with our team.',
        hero_badge='Free Consultation',
        hero_cta_text='WhatsApp Us',
        hero_cta_link='https://wa.me/1234567890',
        order=0,
    )
    
    # Contact Info Section
    contact = create_section(
        page=page,
        section_type='cards',
        title='Contact Information',
        subtitle='Reach Out',
        order=1,
    )
    create_section_item(contact, 'Nigeria Office',
                       description='No. 5 Nwafor Uruagu, Nnewi, Anambra State, Nigeria',
                       icon='MapPin', order=0)
    create_section_item(contact, 'Japan Office',
                       description='Satte City, Saitama Prefecture, Japan',
                       icon='MapPin', order=1)
    create_section_item(contact, 'Email',
                       description='info@studybridge.com',
                       icon='Mail', order=2)
    create_section_item(contact, 'Phone',
                       description='+234 123 456 7890',
                       icon='Phone', order=3)
    
    print("  ✓ Contact page migrated successfully")


def migrate_process_page():
    print("\n📋 Migrating Process Page...")
    
    page = create_or_update_page(
        slug='process',
        title='Our Process',
        seo_title='Our Process - Your Journey Step by Step',
        seo_description='A clear, proven 7-step pathway from your first consultation to arriving in Japan. See exactly what happens at every stage.',
        order=2,
    )
    
    # Timeline/Process Steps
    process = create_section(
        page=page,
        section_type='timeline',
        title='From First Call to First Day in Japan',
        subtitle='A Clear Path Forward',
        content='The study abroad journey has many moving parts. Our structured process keeps everything on track.',
        order=1,
    )
    
    steps = [
        {
            'title': 'Free Consultation',
            'subtitle': 'Book a free consultation with our advisor',
            'description': 'We assess your profile and outline your personalized study pathway.',
            'duration': '30 minutes',
            'details': 'Eligibility assessment, Program recommendations, Timeline overview, No pressure, no commitment',
        },
        {
            'title': 'Preparation Program',
            'subtitle': 'Begin your language preparation and interview coaching',
            'description': 'Start with our comprehensive curriculum immediately.',
            'duration': '8-12 weeks',
            'details': 'Language classes begin, Interview preparation, Study materials provided, Progress certification tracked',
        },
        {
            'title': 'Document Collection',
            'subtitle': 'We guide you through gathering every document',
            'description': 'Passport, academic certificates, and more.',
            'duration': '2-4 weeks',
            'details': 'Passport verification, Academic certificates, Financial documentation, Language certification',
        },
        {
            'title': 'School Application',
            'subtitle': 'We submit your complete application package',
            'description': 'Manage all correspondence and confirm acceptance.',
            'duration': '4-8 weeks',
            'details': 'Application completion, Document submission, Correspondence management, Acceptance letter receipt',
        },
        {
            'title': 'COE Processing',
            'subtitle': 'We coordinate your Certificate of Eligibility application',
            'description': 'Work with the school and immigration to secure your COE.',
            'duration': '1-3 months',
            'details': 'COE application submission, Immigration correspondence, Query resolution, COE issuance',
        },
        {
            'title': 'Visa Application',
            'subtitle': 'Guided visa application at the Japanese Embassy',
            'description': 'Prepare all documents and schedule your appointment.',
            'duration': '2-4 weeks',
            'details': 'Visa form completion, Document verification, Appointment scheduling, Visa issuance',
        },
        {
            'title': 'Travel Preparation',
            'subtitle': 'Final preparations for your departure',
            'description': 'Accommodation confirmation, flight booking guidance, and pre-arrival checklist.',
            'duration': '1-2 weeks',
            'details': 'Accommodation secured, Flight booking, Pre-arrival checklist, Japan arrival support',
        },
    ]
    
    for i, step in enumerate(steps):
        create_section_item(
            process,
            title=step['title'],
            subtitle=step['subtitle'],
            description=step['description'],
            duration=step['duration'],
            value=step['details'],
            step_number=i + 1,
            order=i,
        )
    
    print("  ✓ Process page migrated successfully")


def main():
    """Main migration function"""
    print("=" * 60)
    print("🚀 Frontend Content Migration Tool")
    print("=" * 60)
    print("\nThis script will:")
    print("  • Create/Update ALL pages from frontend/src/pages")
    print("  • Migrate all hardcoded content from frontend files")
    print("  • Set up default services, categories, and content")
    print("\nThe script is idempotent - safe to run multiple times.")
    print("=" * 60)
    
    try:
        # Migrate all pages from frontend/src/pages
        migrate_home_page()
        migrate_about_page()
        migrate_process_page()
        migrate_services()
        migrate_study_in_japan_page()
        migrate_universities_page()
        migrate_scholarships_page()
        migrate_testimonials_page()
        migrate_contact_page()
        migrate_blog_categories()
        
        print("\n" + "=" * 60)
        print("✅ Migration completed successfully!")
        print("=" * 60)
        print("\nPages migrated:")
        print("  • Home (index)")
        print("  • About Us")
        print("  • Our Process")
        print("  • Services")
        print("  • Study in Japan")
        print("  • Partner Universities")
        print("  • Scholarships")
        print("  • Testimonials")
        print("  • Contact Us")
        print("  • Blog Categories")
        print("\nNext steps:")
        print("  1. Run: python manage.py runserver")
        print("  2. Access admin: http://127.0.0.1:8000/admin/")
        print("  3. Edit content under Pages, Services, Blog")
        print("=" * 60)
        
    except Exception as e:
        print(f"\n❌ Error during migration: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)


if __name__ == '__main__':
    main()
