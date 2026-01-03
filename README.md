# Bear Power Washing Website

Modern, responsive power washing company website built with clean HTML5 and Tailwind CSS.

## Project Structure

```
bear-pressure-washing/
├── index.html                          # Main landing page
├── faq.js                              # FAQ accordion functionality
├── address.js                          # Address autocomplete functionality
├── components/
│   ├── header.html                     # Reusable navigation component
│   └── footer.html                     # Reusable footer component
└── services/
    ├── residential.html                # Residential power washing page
    ├── commercial.html                 # Commercial power washing page
    ├── roof-cleaning.html              # Roof cleaning service page
    ├── gutter-cleaning.html            # Gutter cleaning service page
    ├── deck-fence.html                 # Deck & fence restoration page
    ├── concrete-cleaning.html          # Concrete cleaning service page
    └── mold-removal.html               # Mold & mildew removal page
```

## Features

- Fully responsive design (mobile-first)
- Modern UI with Tailwind CSS
- Clean, semantic HTML5
- Fast loading (no bloat)
- Reusable header/footer components
- Smooth navigation and scrolling
- Mobile hamburger menu
- Interactive elements (hover effects, transitions)
- Accessibility optimized (WCAG AA compliant)
- FAQ accordion functionality
- Address autocomplete support

## Color Scheme

- **Navy Blue**: Primary brand color (#1e3a8a)
- **Crimson Red**: Accent color (#dc2626)
- **White**: Background and content areas

## Services

1. Residential Power Washing
2. Commercial Power Washing
3. Roof Cleaning
4. Gutter Cleaning
5. Deck & Fence Restoration
6. Concrete Cleaning
7. Mold & Mildew Removal

## Service Area

Chicago and surrounding suburbs including:
- Chicago Neighborhoods: Lincoln Park, Lakeview, Wicker Park, Bucktown, Hyde Park, South Loop, Wrigleyville
- North Suburbs: Evanston, Skokie, Park Ridge, Des Plaines, Arlington Heights, Northbrook, Winnetka
- West & South Suburbs: Oak Park, Berwyn, Downers Grove, Naperville, Orland Park, Tinley Park, Joliet

## Customization

### Change Colors

Edit the `tailwind.config` in each HTML file:

```javascript
colors: {
    navy: {
        950: '#1e3a8a',
        900: '#1e40af',
        // ... etc
    },
    crimson: {
        600: '#dc2626',
        // ... etc
    }
}
```

### Update Contact Information

Edit `components/header.html` and `components/footer.html`:
- Phone: `(312) 555-0199`
- Email: `info@bearpowerwashing.com`

### Update Navigation

Edit `components/header.html`:
- Add/remove navigation links
- Update mobile menu items

## Deployment

### Simple Deployment (Direct Upload)

1. Upload all files and folders to your web server
2. Ensure directory structure is maintained
3. Access via `yourdomain.com/services/residential.html`

### For Clean URLs (Optional)

If you want clean URLs like `yourdomain.com/services/residential`:

**Apache (.htaccess)**
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*).html$ /$1 [L,R=301]
```

**Nginx (nginx.conf)**
```nginx
rewrite ^/(.*)\.html$ /$1 permanent;
try_files $uri $uri/ /index.html?$args;
```

**Netlify/Vercel**
Create a `_redirects` file:
```
/services/residential.html /services/residential 301
/services/commercial.html /services/commercial 301
# ... add all pages
```

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

© 2025 Bear Power Washing. All rights reserved. | Licensed & Insured | Serving Chicago Since 2018

## Contact

- Phone: (312) 555-0199
- Email: info@bearpowerwashing.com
- Website: www.bearpowerwashing.com
