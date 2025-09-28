# HR Tools Portal

A professional HR Tools Portal with Matrix-style authentication and comprehensive tool management dashboard.

## Features

### 🔐 Authentication
- **Matrix-style Login Interface**: Animated green code rain background with professional login form
- **Supabase Integration**: Secure authentication via Supabase Edge Functions
- **Google Sheets Validation**: User credentials validated against Google Sheets database
- **Protected Routes**: Middleware-based route protection for authenticated users

### 🎯 Dashboard Features
- **Professional UI**: Modern, business-style interface with smooth animations
- **Tool Categories**: Organized HR tools by category (Talent Acquisition, Training, Staff Engagement)
- **Tool Cards**: Interactive cards showing tool status, descriptions, and launch capabilities
- **Responsive Design**: Fully mobile-compatible with Tailwind CSS

### 🚀 Available Tools
**Talent Acquisition (Ready)**
- Resume Screening Tool
- LinkedIn Talent Search Tool

**Training (In Development)**
- Personal Professional Coach
- Training Certificate Generator

**Staff Engagement (In Development)**
- Social Media Post Generator
- Calories and Fitness Advisor

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Motion library
- **Icons**: Lucide React
- **Authentication**: Supabase Edge Functions
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Supabase Edge Function configured
- Google Sheets with user credentials

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hr-tools-portal
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page with login
│   ├── dashboard/
│   │   └── page.tsx          # HR Tools dashboard
│   └── middleware.ts         # Route protection
├── components/
│   ├── MatrixRain.tsx        # Matrix animation background
│   └── LoginForm.tsx         # Login form component
└── ...
```

## Authentication Flow

1. **User Login**: Users enter credentials on the Matrix-style login page
2. **Supabase Validation**: Credentials are sent to Supabase Edge Function
3. **Google Sheets Check**: Edge Function validates against Google Sheets
4. **Session Management**: Successful login creates authentication cookie
5. **Protected Access**: User gains access to dashboard with HR tools

## Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Deployment

### Vercel (Recommended)

1. Push your code to a Git repository
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The application is compatible with any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Digital Ocean App Platform

## Customization

### Adding New Tools

1. Add tool to the `tools` array in `src/app/dashboard/page.tsx`:

```typescript
{
  id: 'new-tool',
  name: 'New Tool Name',
  description: 'Tool description',
  category: 'Category Name',
  status: 'ready' | 'developing',
  url: 'https://tool-url.com', // optional
  icon: <ToolIcon className="w-6 h-6" />
}
```

### Styling Customization

- Modify Tailwind classes in components
- Update color schemes in the `tailwind.config.js`
- Customize animations using Motion library props

## Security Features

- **Route Protection**: Middleware prevents unauthorized access
- **Secure Cookies**: HttpOnly, SameSite cookies for authentication
- **CSRF Protection**: Built-in Next.js security features
- **Environment Variables**: Sensitive data stored securely

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

This project is licensed under the MIT License.
