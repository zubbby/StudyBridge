# Study Bridge Content Management Guide
## For Non-Technical Administrators

---

## 🎯 Quick Overview

This guide helps you manage website content without needing to know how to code. Everything can be edited through the **Admin Dashboard**.

**Admin URL:** `http://localhost:8000/admin/`  
**Login:** Use your admin username and password

---

## 📚 What You Can Manage

### 1. **Pages** → Main website pages (About, Services, Process, etc.)
### 2. **Blog Posts** → Articles and guides
### 3. **Services** → Service offerings
### 4. **Navigation** → Menu items
### 5. **Team Members** → Staff information

---

## 📝 Managing Pages

### Creating/Editing a Page

1. Go to **Pages** in the admin sidebar
2. Click **Add Page** or click an existing page to edit
3. Fill in the form:

| Field | What It Means | Example |
|-------|--------------|---------|
| **Title** | The page name shown in the browser tab | "About Us" |
| **Slug** | The URL ending (auto-filled from title) | "about" → `/about/` |
| **Order** | Number for sorting pages in lists | 1, 2, 3... |
| **Is Active** | Check to make the page visible | ☑️ |

### Adding Page Sections

Pages are made of **Sections**. Each section is a block of content:

#### Section Types Explained:

| Section Type | Use For |
|--------------|---------|
| **Hero** | Big banner at the top of the page with title and image |
| **Stats Strip** | Numbers and facts in a row |
| **Content Block** | Text paragraphs |
| **Card Grid** | Boxes showing features/benefits |
| **Timeline** | Step-by-step process |
| **Team Grid** | Team member profiles |
| **Call to Action** | Buttons like "Contact Us" |

#### For Each Section, You Can Add:

| Field | What It Does |
|-------|-------------|
| **Section Title** | The heading for that section |
| **Subtitle** | Smaller text above the title |
| **Content** | Main text (paragraphs) |
| **Hero Badge** | Small label on hero (e.g., "Who We Are") |
| **Hero CTA Text** | Button text (e.g., "Book Now") |
| **Hero CTA Link** | Where the button goes (e.g., `/contact/`) |
| **Background Color** | Section background style |
| **Accent Color** | Red, Navy, or Gold accents |

### Adding Items to Sections

Some sections need **Items** (like cards, team members, or steps):

1. After creating a section, look for **"Add Item"** button
2. Fill in:
   - **Title** → Item heading
   - **Description** → Item text
   - **Icon** → Choose from: `Target`, `Handshake`, `Trophy`, `Globe`, `Shield`, `BookOpen`, `FileText`, `GraduationCap`, `MapPin`, `Building`
   - **Image** → Upload a picture
   - **Order** → Number to arrange items

---

## ✍️ Managing Blog Posts

### Creating a Blog Post

1. Go to **Blog** → **Blog Posts**
2. Click **Add Blog Post**
3. Fill the form:

| Field | What It Means |
|-------|--------------|
| **Title** | Article headline |
| **Slug** | URL-friendly version of title (auto-filled) |
| **Category** | Choose or create a category |
| **Author** | Who wrote it (e.g., "Study Bridge Team") |
| **Excerpt** | Short summary shown on blog cards |
| **Content** | Full article text |
| **Featured Image** | Main blog picture |
| **Tags** | Keywords (comma-separated) |
| **Status** | Draft / Published / Archived |
| **Is Featured** | Check to show prominently |
| **Published At** | Date to publish |

### Blog Categories

1. Go to **Blog** → **Blog Categories**
2. Create categories like:
   - Study Guides
   - Immigration
   - Student Life
   - Success Stories

---

## 🛠️ Managing Services

### Adding a Service

1. Go to **Services**
2. Click **Add Service**
3. Fill in:

| Field | What It Means |
|-------|--------------|
| **Name** | Service title (e.g., "N5 Language Preparation") |
| **Icon** | Choose an icon for the service |
| **Short Description** | Brief text for service cards |
| **Full Description** | Detailed description |
| **Is Featured** | Show prominently |
| **Is Popular** | Shows "Most Popular" badge |
| **Color** | Red, Navy, or Gold accent |
| **Price Info** | Optional pricing text |
| **Duration Info** | How long it takes |

### Adding Features to a Service

After saving a service:
1. Click **"Add Feature"**
2. Add bullet points like:
   - "Document review and preparation"
   - "School selection guidance"
   - "Application submission"

---

## 🧭 Managing Navigation (Menu)

1. Go to **Navigation**
2. Edit menu items:
   - **Label** → Text shown in menu
   - **Href** → Link destination (e.g., `/about/`)
   - **Badge** → Optional label like "New"
3. For dropdown menus, add **Children** items

---

## 🖼️ Working with Images

### Uploading Images

1. Click **"Choose File"** or drag and drop
2. Supported formats: JPG, PNG, WebP
3. Recommended sizes:
   - **Hero images:** 1920x1080 pixels
   - **Blog images:** 1200x800 pixels
   - **Team photos:** 400x400 pixels

### Image Tips

- Use high-quality images
- Keep file sizes under 2MB
- Use WebP format for best performance

---

## 🔍 SEO Settings (For Better Search Results)

### For Pages:

Expand **"SEO Settings"** when editing a page:

| Field | What It Does |
|-------|-------------|
| **SEO Title** | Browser tab text |
| **SEO Description** | Text shown in Google search results |
| **OG Image** | Image shown when sharing on social media |

**Tip:** Keep SEO descriptions under 160 characters.

---

## ✅ Publishing Checklist

Before making content live:

- [ ] Title is clear and descriptive
- [ ] Content is complete and error-free
- [ ] Images are uploaded and display correctly
- [ ] **Is Active** is checked
- [ ] **Status** is set to "Published" (for blog posts)
- [ ] SEO description is filled in

---

## 🆘 Common Questions

### Q: I made changes but don't see them on the website?
**A:** The page might be cached. Try:
1. Hard refresh the page (Ctrl+Shift+R or Cmd+Shift+R)
2. Wait 5 minutes for cache to clear
3. Check that **Is Active** is checked

### Q: How do I change the order of sections?
**A:** Use the **Order** field. Lower numbers appear first (0, 1, 2...).

### Q: Can I undo changes?
**A:** Yes! The admin keeps history. Look for **"History"** button when editing.

### Q: What's a "slug"?
**A:** It's the URL-friendly version of a title. It's auto-filled but you can edit it. Example: "About Us" → `about`

### Q: How do I add a new page?
**A:** 
1. Go to **Pages** → **Add Page**
2. Fill in the form
3. Add sections
4. The page will be at `yoursite.com/[slug]/`

### Q: Can I preview before publishing?
**A:** Yes! For blog posts, set **Status** to "Draft" while writing, then change to "Published" when ready.

---

## 🎨 Content Writing Tips

### Good Section Titles:
- "Our Story" 
- "What We Stand For"
- "Meet the Team"
- "How It Works"

### Good Button Text:
- "Book Free Consultation"
- "Start Your Journey"
- "Learn More"
- "Contact Us"

### Writing Style:
- Keep sentences short
- Use bullet points for lists
- Write in active voice ("We help you..." not "You are helped by us...")

---

## 📞 Need Help?

If something isn't working:

1. Check this guide first
2. Look at existing pages as examples
3. Ask your technical team

---

## 🚀 Advanced: Understanding the Structure

```
Website
├── Pages
│   ├── About (sections: hero, stats, story, values, team)
│   ├── Services (sections: hero, service-cards, cta)
│   └── Process (sections: hero, timeline)
├── Blog
│   ├── Categories (Study Guides, Immigration...)
│   └── Posts (articles)
├── Services
│   └── Individual services with features
└── Navigation
    └── Menu structure
```

---

**Remember:** You don't need to know code. Just fill in the forms and the website updates automatically!
