// config.js - Supabase configuration
const SUPABASE_CONFIG = {
    url: 'https://xvoszarnmifdwqgkazsr.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2b3N6YXJubWlmZHdxZ2thenNyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3OTgyODEsImV4cCI6MjA5MjM3NDI4MX0.BFY0_ff_C-gJ7HFMqP835npZQ1PZ3Fo1E5soJlvqU6M',
    buckets: {
        cv: 'cv',
        images: 'images'
    },
    tables: {
        projects: 'projects',
        blogPosts: 'blog_posts',
        skills: 'skills',
        contacts: 'contacts',
        newsletter: 'newsletter'
    }
};

export default SUPABASE_CONFIG;