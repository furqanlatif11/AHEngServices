# Projects Feature Documentation

## Overview

This documentation covers the new **Projects** section added to the AH Engineering Services website. The feature includes:

1. **Main Projects Page** (`/projects`) - With header, creative gallery, and filterable project list
2. **Individual Project Pages** (`/projects/[slug]`) - Detailed project showcases with unique design
3. **Reusable Components** - Modular and maintainable code structure
4. **Project Data Management** - Easy-to-update project data

## File Structure

```
src/
├── app/(root)/
│   ├── _components/
│   │   ├── navbar.tsx (Updated with Projects link)
│   │   ├── projects-data.ts (Project data and constants)
│   │   ├── project-card.tsx
│   │   ├── project-card.scss
│   │   ├── project-gallery.tsx
│   │   ├── project-gallery.scss
│   │   ├── filter-bar.tsx
│   │   └── filter-bar.scss
│   ├── projects/
│   │   ├── layout.tsx
│   │   ├── page.tsx (Main projects page)
│   │   ├── projects.scss
│   │   └── [slug]/
│   │       ├── layout.tsx
│   │       ├── page.tsx (Individual project detail page)
│   │       └── project-detail.scss
└── types/
    ├── projects.ts (Project TypeScript types)
    └── index.ts (Updated to export projects types)
```

## Features

### 1. Main Projects Page (`/projects`)

Features:
- **Hero Section** with impressive title and statistics (projects completed, industries served, etc.)
- **Project Gallery** - Creative masonry gallery showcasing featured project images
- **Project Listing** - Grid layout with filtering capabilities
- **Industry Filters** - Filter projects by industry
- **CTA Section** - Call-to-action for new projects

### 2. Individual Project Detail Pages (`/projects/[slug]`)

Features:
- **Hero Section** - Project title, description, and metadata
- **Challenge Section** - What the client faced
- **Solution Section** - How we solved it
- **Project Images** - Visual documentation of the work
- **Sidebar with Results** - Key achievements and metrics
- **Technologies Used** - List of tools and technologies
- **Project Tags** - Categorization tags
- **Related Projects** - Links to similar projects in the same industry
- **Fullscreen Image Modal** - Click any image to view in fullscreen

## Data Structure

### Project Type

```typescript
interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  industry: string; // One of the IndustryType values
  images: ProjectImage[]; // Main project images
  galleryImages: ProjectImage[]; // Gallery showcase images
  tags: ProjectTag[];
  client?: string;
  duration?: string;
  location?: string;
  challenge?: string;
  solution?: string;
  results?: string[];
  technologies?: string[];
  featured: boolean; // Shows in gallery on main page
  createdAt: string;
}

interface ProjectImage {
  id: string;
  url: string;
  alt: string;
  caption?: string;
}

type IndustryType = 
  | "oil-gas"
  | "petrochemical"
  | "power"
  | "water-treatment"
  | "food-beverage"
  | "pharmaceutical"
  | "manufacturing"
  | "other";
```

## How to Add/Update Projects

### 1. Adding a New Project

Edit `src/app/(root)/_components/projects-data.ts`:

```typescript
export const PROJECTS: Project[] = [
  // ... existing projects ...
  {
    id: "7", // Unique ID
    title: "Your Project Title",
    slug: "your-project-slug", // URL-friendly slug
    shortDescription: "Brief description shown in cards",
    fullDescription: "Longer description if needed",
    industry: "oil-gas", // Choose from IndustryType
    client: "Client Name",
    duration: "X months",
    location: "City, Country",
    challenge: "What was the challenge?",
    solution: "How did you solve it?",
    results: [
      "Result 1",
      "Result 2",
      "Result 3",
    ],
    technologies: ["Tech1", "Tech2", "Tech3"],
    images: [
      {
        id: "7-1",
        url: "/assets/images/projects/project-7-1.jpg",
        alt: "Description",
        caption: "Optional caption",
      },
      // More images...
    ],
    galleryImages: [
      {
        id: "7-g1",
        url: "/assets/images/projects/project-7-gallery-1.jpg",
        alt: "Gallery image description",
      },
      // More gallery images...
    ],
    tags: [
      { id: "t15", name: "Tag1" },
      { id: "t16", name: "Tag2" },
    ],
    featured: true, // Shows in gallery on main page
    createdAt: "2024-07-01",
  },
];
```

### 2. Adding Product Images

1. Place your images in: `public/assets/images/projects/`
2. Use descriptive names: `project-1-1.jpg`, `project-1-gallery-1.jpg`, etc.
3. Optimize images before uploading (recommended: WebP format for better performance)

### 3. Industry Types

Available industries:
- `oil-gas` - Oil & Gas
- `petrochemical` - Petrochemical
- `power` - Power Generation
- `water-treatment` - Water Treatment
- `food-beverage` - Food & Beverage
- `pharmaceutical` - Pharmaceutical
- `manufacturing` - Manufacturing
- `other` - Other

Add more in `src/types/projects.ts` if needed:

```typescript
type IndustryType = 
  | "oil-gas"
  | "petrochemical"
  | "power"
  | "water-treatment"
  | "food-beverage"
  | "pharmaceutical"
  | "manufacturing"
  | "your-new-industry" // Add here
  | "other";
```

And in `src/app/(root)/_components/projects-data.ts`:

```typescript
export const INDUSTRIES = [
  // ... existing industries ...
  { id: "your-new-industry", label: "Your Industry Label" },
];
```

## Customization Guide

### Changing Colors

Update the CSS variables in the SCSS files:

```scss
// Change primary blue color throughout
$primary-color: #0066cc;
$primary-dark: #004a99;

// Or modify the inline color in components
background: linear-gradient(135deg, #0066cc 0%, #004a99 100%);
```

### Adjusting Gallery Layout

In `project-gallery.scss`:

```scss
.gallery-grid {
  grid-template-columns: repeat(5, 1fr); // Change number of columns
  gap: 2rem; // Change gap between items
}
```

### Modifying Filter Bar

In `filter-bar.tsx`, you can:
- Change button styles
- Modify filter layout
- Add more filter options beyond industry

### Customizing Project Cards

In `project-card.tsx`, modify:
- Card layout and spacing
- Image aspect ratios
- Information displayed

## Components

### ProjectCard

Displays a project in the grid layout.

**Props:**
- `project`: Project object

### ProjectGallery

Masonry gallery view with fullscreen modal.

**Props:**
- `projects`: Array of projects to display

### FilterBar

Filter projects by industry.

**Props:**
- `selectedIndustry`: Currently selected industry (string or null)
- `onFilterChange`: Callback when filter changes

## SEO and Metadata

Each project page automatically generates:
- Meta title: `{Project Title} | AH Engineering Services`
- Meta description: Project's short description
- Open Graph data with project image

You can customize metadata in `src/app/(root)/projects/[slug]/layout.tsx`.

## Performance Tips

1. **Image Optimization**: Use Next.js Image component (already done)
2. **Image Sizes**: Keep gallery images reasonable size
3. **Lazy Loading**: Images load on demand
4. **Static Generation**: Project pages are pre-rendered at build time

## Responsive Design

All components are mobile-first and responsive:
- Mobile: 1 column layout
- Tablet: 2-3 columns
- Desktop: 4-5 columns

Breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Navigation

- **Navbar**: "Projects" link added between "Services" and "Contact"
- **Desktop Menu**: Shows on screens > 1024px
- **Mobile Menu**: Hamburger menu for screens ≤ 1024px

## Future Enhancements

Consider adding:
1. Project filtering by multiple industries (multi-select)
2. Project search functionality
3. Project sorting (by date, industry, client name)
4. Project testimonials/client feedback
5. Download project case studies (PDF)
6. Project timeline/roadmap view
7. Before/after image comparison
8. Video embeddings for project showcases

## Troubleshooting

### Projects not showing on main page

1. Check that `featured: true` is set on projects
2. Verify `galleryImages` array is populated
3. Check console for image loading errors

### Images not loading

1. Verify file paths in data match actual file locations
2. Check that images are in `public/assets/images/projects/`
3. Clear Next.js cache: `npm run build`

### Filters not showing

1. Check that `industry` field uses valid IndustryType
2. Verify INDUSTRIES array in projects-data.ts is updated

## Support

For questions or to add more features, refer to:
- Next.js Documentation: https://nextjs.org/docs
- React Documentation: https://react.dev
- TypeScript Documentation: https://www.typescriptlang.org/docs

---

**Last Updated:** February 11, 2026
