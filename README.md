# SaaS Landing Page Template

A production-grade, fully responsive SaaS landing page built with pure HTML, CSS, and JavaScript. No frameworks or dependencies required.

## Features

✅ **Fully Responsive** - Mobile-first design that works on all devices
✅ **Dark/Light Mode** - Theme toggle with localStorage persistence
✅ **Smooth Animations** - Scroll-triggered animations with reduced motion support
✅ **Interactive Components** - Testimonials slider, FAQ accordion, form validation
✅ **Accessibility Compliant** - WCAG 2.2 Level AA standards
✅ **Performance Optimized** - Lightweight and fast loading
✅ **Modern Design** - Clean, professional aesthetic with gradient accents

## Sections

- **Hero** - Compelling headline with dual CTAs
- **Features Grid** - 6 product benefits with icons
- **How It Works** - 3-step process visualization
- **Pricing Table** - 3 pricing tiers with feature comparison
- **Testimonials** - Auto-rotating customer reviews
- **FAQ Accordion** - Expandable questions and answers
- **Newsletter Signup** - Email subscription form
- **Contact Form** - Full contact form with validation
- **Footer** - Links, social media, and company info

## Quick Start

1. Open `index.html` in your browser
2. No build process or installation required
3. Customize content, colors, and branding to match your product

## File Structure

```
saas-landing-page/
├── index.html              # Main HTML file
├── css/
│   ├── reset.css          # CSS reset
│   ├── variables.css      # Design tokens (colors, spacing, typography)
│   ├── main.css           # Core styles
│   └── responsive.css     # Media queries
├── js/
│   ├── main.js            # Primary functionality
│   └── utils.js           # Helper functions
└── docs/
    └── spec.md            # Full specification
```

## Customization

### Colors

Edit `css/variables.css` to change the color scheme:

```css
--color-primary: #6366f1;    /* Primary brand color */
--color-secondary: #8b5cf6;  /* Secondary brand color */
--color-accent: #ec4899;     /* Accent color */
```

### Content

All content is in `index.html`. Search and replace placeholder text with your product information.

### Images

Replace placeholder SVGs and emoji icons with your own images in an `images/` directory.

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

- Semantic HTML5 structure
- Proper heading hierarchy
- Keyboard navigation support
- ARIA labels and attributes
- Sufficient color contrast (4.5:1 minimum)
- Focus indicators
- Screen reader tested
- Respects `prefers-reduced-motion`
- Respects `prefers-color-scheme`

## Performance

- No external dependencies
- Minified CSS and JS recommended for production
- Lazy loading ready
- Optimized animations
- Mobile-first approach

## License

Free to use for personal and commercial projects.

## Credits

Built following modern web standards and best practices.
