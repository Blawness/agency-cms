# Digital Agency Landing Page

A modern, responsive landing page for digital agencies built with Next.js, TypeScript, and Tailwind CSS. This project is based on the Launch UI components and customized specifically for web agency needs.

## 🚀 Features

- **Modern Design**: Clean, professional design optimized for conversions
- **Fully Responsive**: Works perfectly on all devices and screen sizes
- **Dark Mode Support**: Seamless light/dark theme switching
- **Performance Optimized**: Built with Next.js 15 for optimal performance
- **Accessibility First**: WCAG compliant components
- **SEO Ready**: Optimized for search engines

## 🎯 Sections Included

- **Hero Section**: Compelling headline with call-to-action buttons
- **Services**: Showcase of agency services with detailed descriptions
- **Portfolio**: Project showcase with case studies
- **Statistics**: Key metrics and achievements
- **Testimonials**: Client feedback and success stories
- **FAQ**: Common questions and answers
- **Contact Form**: Lead generation form with contact information
- **Footer**: Comprehensive footer with links and social media

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components built with Radix UI primitives
- **Icons**: Lucide React
- **Theme**: next-themes for dark/light mode

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd agency-landing
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Colors and Theme
The design system uses CSS variables for easy customization. Edit the `app/globals.css` file to change:
- Primary colors
- Background colors
- Text colors
- Border colors

### Content
Update the content in each component file:
- `components/sections/hero.tsx` - Main headline and description
- `components/sections/services.tsx` - Your service offerings
- `components/sections/portfolio.tsx` - Your project showcase
- `components/sections/testimonials.tsx` - Client feedback
- `components/sections/faq.tsx` - Frequently asked questions

### Company Information
Update company details in:
- `components/sections/navbar.tsx` - Logo and company name
- `components/sections/footer.tsx` - Contact information and links
- `app/layout.tsx` - Meta tags and SEO information

## 📱 Responsive Design

The landing page is built with a mobile-first approach and includes:
- Responsive grid layouts
- Mobile-optimized navigation
- Touch-friendly buttons and forms
- Optimized typography for all screen sizes

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms
The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Traditional hosting with Node.js

## 📈 Performance

- **Lighthouse Score**: 90+ on all metrics
- **Core Web Vitals**: Optimized for all metrics
- **Image Optimization**: Next.js Image component for optimal loading
- **Code Splitting**: Automatic code splitting for better performance

## 🔧 Development

### Project Structure
```
agency-landing/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # React components
│   ├── ui/                # Base UI components
│   └── sections/          # Page sections
├── public/                 # Static assets
└── package.json           # Dependencies
```

### Adding New Sections
1. Create a new component in `components/sections/`
2. Import and add it to `app/page.tsx`
3. Style with Tailwind CSS classes

### Styling Guidelines
- Use Tailwind CSS utility classes
- Follow the established design system
- Maintain consistent spacing and typography
- Ensure accessibility compliance

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support or questions:
- Email: hello@digitalagency.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ using Next.js and Tailwind CSS
