# Professional Portfolio Website

A modern, responsive, and fully-featured portfolio website built with HTML5, CSS3, and vanilla JavaScript. Perfect for showcasing your projects, skills, and experience.

## Features

### ✨ Core Features
- **Responsive Design** - Mobile-first approach, works seamlessly on all devices
- **Dark/Light Theme Toggle** - Easy theme switching with localStorage persistence
- **Smooth Animations** - Beautiful scroll animations and transitions
- **Project Filtering** - Filter projects by category (Web, Mobile, Design)
- **Contact Form** - Functional form with validation
- **Mobile Navigation** - Responsive hamburger menu for mobile devices

### 📱 Sections Included
1. **Navigation Bar** - Sticky navbar with active link highlighting
2. **Hero Section** - Eye-catching landing section with call-to-action buttons
3. **About Section** - Personal introduction with statistics
4. **Skills Section** - Skills organized by category with proficiency bars
5. **Projects Section** - Portfolio of projects with filtering capabilities
6. **Contact Section** - Contact information and functional contact form
7. **Footer** - Social links and site information

### 🎨 Design Highlights
- Modern, professional aesthetic
- Smooth color transitions and hover effects
- Typography using Google Fonts (Inter & Playfair Display)
- Gradient accents and shadows for depth
- Consistent spacing and alignment

### ⚙️ JavaScript Functionality
- Theme persistence across sessions
- Mobile menu toggle with outside-click detection
- Smooth scrolling navigation
- Active navigation link highlighting
- Project filtering with smooth transitions
- Form validation with error messages
- Intersection Observer for scroll animations
- Keyboard navigation support
- Stats number animation

## Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── css/
│   └── main.css       # All styling and responsive design
├── js/
│   └── main.js        # All JavaScript functionality
├── assets/            # Place for images and other assets
└── README.md          # This file
```

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime, etc.)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Open the website**
   - Double-click `index.html` in your file explorer, OR
   - Use a local server (recommended for development)

### Using a Local Server

**Option 1: Python (if installed)**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option 2: Node.js (using http-server)**
```bash
npx http-server
```

**Option 3: VS Code Live Server Extension**
- Install the "Live Server" extension
- Right-click on `index.html` and select "Open with Live Server"

Then visit `http://localhost:8000` (or the port shown in your terminal)

## Customization Guide

### 1. Update Personal Information

Edit `index.html` to replace:
- `"Your Name"` - Replace with your actual name
- `your.email@example.com` - Replace with your email
- `+1 (234) 567-8900` - Replace with your phone
- `"City, Country"` - Replace with your location
- Social media links in the contact section

### 2. Update Projects

In the **Projects Section**, modify or add project cards:
```html
<div class="project-card" data-category="web">
    <div class="project-image">
        <div class="image-placeholder">Your Project Name</div>
    </div>
    <div class="project-content">
        <h3>Project Title</h3>
        <p>Project description...</p>
        <div class="project-tags">
            <span class="tag">Technology</span>
        </div>
        <div class="project-links">
            <a href="your-project-url">View Live →</a>
            <a href="github-url">GitHub →</a>
        </div>
    </div>
</div>
```

### 3. Update Skills

Modify the skills in the **Skills Section**:
```html
<div class="skill-category">
    <h3>Your Category</h3>
    <ul class="skill-list">
        <li><span class="skill-badge">Skill Name</span></li>
    </ul>
</div>
```

### 4. Add Your Photo

Replace the profile placeholder:
1. Add your image to the `assets/` folder
2. In `index.html`, replace the `.profile-placeholder` div with:
   ```html
   <img src="assets/your-photo.jpg" alt="Your Name" class="profile-image">
   ```
3. Add CSS styling in `css/main.css`:
   ```css
   .profile-image {
       width: 100%;
       height: 400px;
       object-fit: cover;
       border-radius: 20px;
       box-shadow: var(--shadow-lg);
   }
   ```

### 5. Customize Colors

Edit CSS variables in `css/main.css`:
```css
:root {
    --accent-color: #6366f1;      /* Primary color */
    --accent-dark: #4f46e5;       /* Darker shade */
    --text-primary: #1a1a1a;      /* Main text color */
    /* ... other variables ... */
}
```

### 6. Update Proficiency Bars

Change the proficiency percentages in the HTML:
```html
<div class="proficiency-item">
    <div class="proficiency-header">
        <span>Skill Name</span>
        <span>85%</span>  <!-- Change percentage -->
    </div>
    <div class="proficiency-bar">
        <div class="proficiency-fill" style="width: 85%"></div>  <!-- Update width -->
    </div>
</div>
```

## Browser Support

- Chrome/Edge: Latest versions
- Firefox: Latest versions
- Safari: Latest versions
- Mobile browsers: iOS Safari, Chrome for Android

## File Size

- HTML: ~15 KB
- CSS: ~20 KB
- JavaScript: ~12 KB
- **Total: ~47 KB** (very lightweight and fast)

## Performance Features

- Minimal dependencies (vanilla JavaScript)
- Optimized CSS with efficient selectors
- Lazy loading for images
- Smooth animations using CSS transforms
- No external libraries required

## SEO Best Practices

The portfolio includes:
- Semantic HTML structure
- Meta tags for description and author
- Proper heading hierarchy
- Alt text for images (add your descriptions)
- Mobile-friendly design

## Accessibility

- Semantic HTML5 elements
- ARIA labels where appropriate
- Keyboard navigation support
- High contrast colors
- Focus states for interactive elements

## Tips for Success

1. **Keep Content Updated** - Regularly update your projects and skills
2. **Add Real Images** - Replace placeholder text with actual images
3. **Update Contact Info** - Ensure all contact methods work
4. **Test on Devices** - Check how it looks on phones and tablets
5. **Share Social Links** - Add correct URLs for your social profiles
6. **Customize Colors** - Match your personal brand
7. **Add More Projects** - Showcase your best work

## Deployment Options

- **Vercel** - Free deployment, perfect for portfolios
- **Netlify** - Drag and drop deployment
- **GitHub Pages** - Free hosting for GitHub repositories
- **Traditional Hosting** - Upload to any web server
- **Cloudflare Pages** - Fast and free hosting

## License

This portfolio template is free to use and modify for personal use.

## Support

For issues or improvements, feel free to customize the code as needed. This is your template!

---

**Happy showcasing! Build something amazing! 🚀**
