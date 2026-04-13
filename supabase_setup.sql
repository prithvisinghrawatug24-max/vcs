-- SQL Script for Production Readiness (Auth Security)
-- Go to your Supabase Dashboard -> SQL Editor -> New Query, paste this, and run it.

-- Enable Row Level Security on the files table if it isn't already enabled
ALTER TABLE "public"."files" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any exist (to avoid conflicts)
DROP POLICY IF EXISTS "Public Read Access" on "public"."files";
DROP POLICY IF EXISTS "Faculty Insert Access" on "public"."files";
DROP POLICY IF EXISTS "Faculty Delete Access" on "public"."files";

-- POLICY 1: Everyone (including students) can View/Select files.
CREATE POLICY "Public Read Access" 
ON "public"."files" 
FOR SELECT 
USING ( true );

-- POLICY 2: Only Authenticated Users with @iilm.edu (or subdomains) can Insert.
CREATE POLICY "Faculty Insert Access" 
ON "public"."files" 
FOR INSERT 
WITH CHECK (
  auth.role() = 'authenticated' 
  AND auth.email() LIKE '%iilm.edu'
);

-- POLICY 3: Only Authenticated Faculty can Delete files.
-- (Bonus: You can constrain this further so they only delete files THEY uploaded by adding user_id)
CREATE POLICY "Faculty Delete Access" 
ON "public"."files" 
FOR DELETE 
USING (
  auth.role() = 'authenticated' 
  AND auth.email() LIKE '%iilm.edu'
);
