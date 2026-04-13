-- SQL Script: File URL Support & Storage Bucket Provisioning
-- Go to your Supabase Dashboard -> SQL Editor -> New Query, paste this, and run it.

-- 1. Ensure the files table has the file_url tracking column
ALTER TABLE "public"."files" ADD COLUMN IF NOT EXISTS "file_url" TEXT;

-- 2. Create the Storage Bucket for Physical Files
INSERT INTO storage.buckets (id, name, public) 
VALUES ('course_files', 'course_files', true)
ON CONFLICT (id) DO NOTHING;

-- 3. Clean up the old exact-matching rules if any exist to avoid errors
DROP POLICY IF EXISTS "Public Storage Read" ON storage.objects;
DROP POLICY IF EXISTS "Faculty Storage Upload" ON storage.objects;

-- 4. Allow anyone to download/read from the bucket
CREATE POLICY "Public Storage Read" 
ON storage.objects FOR SELECT 
USING (bucket_id = 'course_files');

-- 5. Allow Authenticated users to upload files to the bucket
CREATE POLICY "Faculty Storage Upload" 
ON storage.objects FOR INSERT 
WITH CHECK (
  bucket_id = 'course_files' 
  AND auth.role() = 'authenticated'
);
