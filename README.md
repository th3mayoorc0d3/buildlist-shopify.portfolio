# Shopify Developer Portfolio

A professional, brutalist-designed portfolio website for a Shopify developer built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Brutalist Design Aesthetic**: Clean, minimal design with strong typography and bold geometric elements
- **Dark/Light Mode**: Seamless theme switching with localStorage persistence
- **Responsive Layout**: Fully responsive design optimized for mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion animations throughout for engaging interactions
- **Performance Optimized**: Fast loading, SEO-friendly, and accessibility-focused
- **Modern Stack**: Built with Next.js 14, React 18, Tailwind CSS, and Framer Motion

## Sections

1. **Navigation Bar**
   - Minimal top navigation with logo
   - Dark mode toggle
   - "Hire Me" CTA button
   - Mobile-responsive hamburger menu

2. **Hero Section**
   - Large bold heading with lime accent
   - Professional subheading
   - Primary and accent CTA buttons
   - Floating service cards carousel

3. **About Section**
   - Developer introduction
   - Key skills and expertise highlights
   - Professional badges

4. **Services Section**
   - 8 service cards with icons
   - Hover animations
   - Brutalist styling with thick borders

5. **Projects Section**
   - 6 project showcase cards
   - Large preview images (emoji placeholders)
   - Technology tags
   - "View Project" buttons

6. **Skills Section**
   - Categorized skill tags
   - Interactive animations
   - Organized by specialty

7. **Testimonials Section**
   - Client testimonials with 5-star ratings
   - Professional presentation
   - Minimal card design

8. **Contact Section**
   - Contact form with validation
   - Email, Upwork, and social links
   - Call-to-action messaging

9. **Footer**
   - Quick navigation links
   - Social media connections
   - Copyright information

## Color Palette

- **Black**: `#000000`
- **Off-White/Cream**: `#FAFAFA`, `#F5F1EB`
- **Lime Green**: `#D4FF00`
- **Gold Yellow**: `#FFD700`
- **Dark Background**: `#1A1A1A`

## Typography

- **Font Family**: Inter
- **Display Font Weights**: 700, 800, 900
- **Sizes**: Large emphasis on oversized headings

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) to see the website

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.jsx         # Root layout
│   └── page.jsx           # Home page
├── components/
│   ├── Navigation.jsx     # Top navigation
│   ├── Hero.jsx           # Hero section
│   ├── About.jsx          # About section
│   ├── Services.jsx       # Services section
│   ├── Projects.jsx       # Projects section
│   ├── Skills.jsx         # Skills section
│   ├── Testimonials.jsx   # Testimonials section
│   ├── Contact.jsx        # Contact form
│   └── Footer.jsx         # Footer
├── lib/
│   └── theme.js           # Theme management (Zustand)
└── styles/
    └── globals.css        # Global styles and animations
```

## Customization

### Updating Content

1. **Hero Section**: Edit service cards and CTA links in `src/components/Hero.jsx`
2. **Services**: Modify service list in `src/components/Services.jsx`
3. **Projects**: Update projects array in `src/components/Projects.jsx`
4. **Skills**: Edit skill categories in `src/components/Skills.jsx`
5. **Contact**: Update contact information in `src/components/Contact.jsx`

### Modifying Colors

Update the Tailwind config in `tailwind.config.js`:
```javascript
colors: {
  brutalist: {
    black: '#000000',
    lime: '#D4FF00',
    yellow: '#FFD700',
    // ... etc
  }
}
```

### Adding Images

Replace emoji placeholders with actual images:
- Update image paths in project cards
- Add image imports at component top
- Use Next.js Image component for optimization

## Technologies Used

- **Next.js 14**: React framework with App Router
- **Tailwind CSS 3**: Utility-first CSS framework
- **Framer Motion 10**: Animation library
- **Zustand 4**: Lightweight state management
- **React 18**: UI library

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance

- Optimized for Core Web Vitals
- Lazy loading for images
- Smooth animations at 60fps
- Mobile-first responsive design

## Future Enhancements

- [ ] Add blog section
- [ ] Integrate real contact form backend
- [ ] Add case study pages
- [ ] Implement booking system
- [ ] Add blog/insights section

## License

MIT License - Feel free to use this template for your portfolio

## Support

For questions or issues, please create an issue in the repository.

---

Built with ❤️ for Shopify developers
