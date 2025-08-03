# **App Name**: OmniDistribute

## Core Features:

- Secure Video Upload: Allows the user to securely upload videos in formats such as .mp4, .mov, and .webm through a web UI. Uploads are managed using Firebase Storage, with metadata stored in Firestore.
- AI Metadata Generation: Uses AI to automatically generate titles, descriptions, and tags optimized for YouTube and TikTok. This tool retrieves video context and uses platform-specific prompt templates.
- Automated Video Reformatting: Reformats videos into platform-specific formats (vertical for TikTok, horizontal for YouTube) using FFMPEG in a Cloud Function.
- Agentic Crop Selection: An AI logic to determine the optimal crop or framing for each platform.
- Automated YouTube Publishing: Uploads reformatted videos to YouTube via the YouTube Data API, including AI-generated metadata and scheduling.
- Automated TikTok Upload: Uploads videos to TikTok using TikTok's Content Posting API as drafts, requiring user finalization in the TikTok app. Also, notifies user when upload is complete
- Real-Time Analytics Dashboard: Provides a dashboard to monitor video performance on YouTube.

## Style Guidelines:

- Primary color: A vibrant purple (#9F5DFF), symbolizing creativity and innovation, will serve as the primary color.
- Background color: A dark charcoal gray (#222222), aligning with the request for a dark-themed UI and providing a modern, sleek look.
- Accent color: A contrasting light blue (#77B5FE) to highlight key elements and calls to action.
- Body and headline font: 'Space Grotesk' (sans-serif) for headlines, paired with 'Inter' (sans-serif) for body text, offering a computerized, modern feel suitable for a tech application.
- Use minimalist, modern icons in a light blue to maintain a clean, tech-focused aesthetic.
- Implement a modular layout to accommodate the app's various modules (upload, AI processing, formatting, publishing, analytics, and AI agent).
- Employ subtle transitions and loading animations to provide a smooth and engaging user experience.