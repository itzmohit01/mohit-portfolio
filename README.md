# Developer Portfolio

A modern, professional developer portfolio website showcasing skills, projects, and experience.

## Features

- **Modern Dark Theme**: Sleek dark design with electric blue and purple gradient accents
- **Glassmorphism Effects**: Beautiful frosted glass effects throughout the interface
- **Smooth Animations**: Fade-in animations, parallax scrolling, and micro-interactions
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Interactive Elements**:
  - Sticky navigation with active section highlighting
  - Project filtering by technology
  - Smooth scroll navigation
  - Contact form with validation
  - Back-to-top button
  - Custom cursor effect (desktop only)

## Sections

1. **Hero Section**: Animated introduction with floating geometric shapes
2. **About Section**: Professional bio with highlights and downloadable CV
3. **Skills Section**: Categorized tech stack with proficiency indicators
4. **Projects Showcase**: Filterable project gallery with live demos and GitHub links
5. **Experience Timeline**: Professional work history with achievements
6. **Services Section**: Offered services with icons and descriptions
7. **Contact Section**: Contact form with validation and social media links

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Inter)

## Setup

1. Clone or download this repository
2. Replace placeholder images in the `assets/` folder with your own:
   - `profile.jpg` - Your professional headshot
   - `project1.jpg` through `project9.jpg` - Project screenshots
   - `cv.pdf` - Your resume/CV
3. Update the content in `index.html`:
   - Personal information (name, email, location)
   - About section text
   - Social media links
4. Update project data in `script.js`:
   - Project titles, descriptions, and technologies
   - Live demo and GitHub URLs
5. Open `index.html` in a web browser

## Customization

### Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --color-primary-bg: #0a0e27;
    --color-accent-blue: #00d4ff;
    --color-accent-purple: #8b5cf6;
    /* ... */
}
```

### Projects

Edit the `projects` array in `script.js`:

```javascript
const projects = [
    {
        title: "Your Project",
        description: "Project description",
        tags: ["React", "Node.js"],
        category: ["react", "nodejs"],
        liveUrl: "https://...",
        githubUrl: "https://..."
    }
];
```

### Contact Form

The contact form currently simulates submission. To connect it to a backend:

1. Replace the form submission handler in `script.js`
2. Add your API endpoint or email service integration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized animations (60fps)
- Lazy loading for images
- Minimal JavaScript bundle
- CSS-based animations where possible

## License

Free to use for personal and commercial projects.

## Credits

Designed and developed by Mohit
