# Webcall Application

A modern web-based calling application built with Next.js, Twilio Voice SDK, Supabase, and styled-components.

## Features

- ✅ **Google Sign-In** - Secure authentication with Google OAuth via Supabase
- ✅ **Elegant UI** - Modern, responsive design with Tailwind CSS and styled-components
- ✅ **Twilio Voice Integration** - Make calls directly from the browser
- ✅ **Call Logging** - Automatic call logging to Supabase database
- ✅ **Real-time Status** - Live connection and call status updates
- ✅ **Payment Integration** - Ready for Dodo Payments integration

## Tech Stack

### Frontend
- **Next.js 16** (App Router)
- **React 19** with Hooks
- **TypeScript**
- **Tailwind CSS** - Utility-first styling
- **styled-components** - Component-level styling
- **React Icons** - Icon library
- **Twilio Voice SDK v2** - Browser-based calling

### Backend
- **Next.js API Routes** - Serverless backend
- **Supabase** - Authentication & Database
- **Twilio Voice API** - Call management
- **Dodo Payments** - Payment processing (placeholder)

### Infrastructure
- **Vercel** - Hosting & Deployment
- **Supabase Cloud** - Database hosting
- **Vercel Edge Network** - CDN

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account (for authentication and database)
- Twilio account (for voice calls)

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd webcall-app
   npm install
   ```

2. **Set up environment variables:**

   Create a `.env.local` file in the root directory:

   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

   # Twilio Configuration
   TWILIO_ACCOUNT_SID=your_twilio_account_sid
   TWILIO_API_KEY_SID=your_twilio_api_key_sid
   TWILIO_API_KEY_SECRET=your_twilio_api_key_secret
   TWILIO_TWIML_APP_SID=your_twiml_app_sid

   # Dodo Payments (Optional)
   DODO_API_KEY=your_dodo_payments_api_key
   ```

3. **Set up Supabase:**

   - Create a new project at [supabase.com](https://supabase.com)
   - Enable Google OAuth provider in Authentication > Providers
   - Add your callback URL: `http://localhost:3000/auth/callback`
   - Create a `calls` table:

   ```sql
   CREATE TABLE calls (
     id BIGSERIAL PRIMARY KEY,
     user_id UUID REFERENCES auth.users(id),
     to_number TEXT NOT NULL,
     status TEXT NOT NULL,
     duration INTEGER DEFAULT 0,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Enable RLS (Row Level Security)
   ALTER TABLE calls ENABLE ROW LEVEL SECURITY;

   -- Create policy to allow users to insert their own calls
   CREATE POLICY "Users can insert their own calls"
     ON calls FOR INSERT
     WITH CHECK (auth.uid() = user_id);

   -- Create policy to allow users to read their own calls
   CREATE POLICY "Users can read their own calls"
     ON calls FOR SELECT
     USING (auth.uid() = user_id);
   ```

4. **Set up Twilio:**

   - Create a Twilio account at [twilio.com](https://www.twilio.com)
   - Create a Voice API Key in Console > Account > API Keys
   - Create a TwiML App in Console > Phone Numbers > TwiML Apps
   - Configure the TwiML App with your webhook URL for handling calls

5. **Run the development server:**

   ```bash
   npm run dev
   ```

6. **Open your browser:**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
webcall-app/
├── app/
│   ├── api/
│   │   ├── calls/
│   │   │   └── log/route.ts          # Call logging API
│   │   ├── payments/
│   │   │   └── create-session/route.ts # Payment API
│   │   └── twilio/
│   │       └── token/route.ts         # Twilio token generation
│   ├── auth/
│   │   └── callback/route.ts          # OAuth callback handler
│   ├── layout.tsx                     # Root layout with providers
│   ├── page.tsx                       # Main page (auth routing)
│   └── globals.css                    # Global styles
├── components/
│   ├── CallInterface.tsx              # Main calling interface
│   └── SignIn.tsx                     # Google sign-in component
├── contexts/
│   └── AuthContext.tsx                # Authentication context
├── lib/
│   ├── supabase.ts                    # Supabase client
│   └── styled-registry.tsx            # styled-components SSR setup
└── package.json
```

## Features Overview

### Authentication
- Google OAuth sign-in via Supabase Auth
- Secure session management
- Protected routes

### Calling Interface
- Real-time connection status
- Phone number input with validation
- Call controls (make call, hang up)
- Live status indicators
- Call logging to database

### UI/UX
- Modern glassmorphism design
- Smooth animations and transitions
- Responsive layout
- Dark theme optimized
- Loading states and error handling

## Deployment

### Deploy to Vercel

1. **Push your code to GitHub**

2. **Import project in Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository

3. **Add environment variables:**
   - Add all variables from `.env.local` to Vercel's environment settings

4. **Deploy:**
   - Vercel will automatically deploy on push to main branch

### Update Supabase Callback URL

After deployment, update your Supabase Google OAuth callback URL to:
- `https://your-domain.vercel.app/auth/callback`

## API Endpoints

### `POST /api/twilio/token`
Generates a Twilio Access Token for voice calls.

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### `POST /api/calls/log`
Logs a call to the database.

**Request Body:**
```json
{
  "to_number": "+15551234567",
  "status": "completed",
  "duration": 120
}
```

### `POST /api/payments/create-session`
Creates a payment session (Dodo Payments placeholder).

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

ISC

## Support

For issues and questions, please open an issue on the repository.

