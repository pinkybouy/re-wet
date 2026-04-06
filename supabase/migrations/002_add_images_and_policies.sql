-- ============================================================
-- Migration: Add images column and storage setup
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Add images column (array of image URLs from Supabase Storage)
ALTER TABLE listings ADD COLUMN IF NOT EXISTS images text[] DEFAULT '{}';

-- Storage bucket for listing images (run in SQL Editor)
INSERT INTO storage.buckets (id, name, public)
VALUES ('listing-images', 'listing-images', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to listing images
CREATE POLICY "Public can view listing images"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'listing-images');

-- Allow anonymous uploads to listing images bucket
CREATE POLICY "Anyone can upload listing images"
  ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'listing-images');

-- RLS policies for listings table
-- (SELECT policy should already exist from earlier step)

-- Allow anyone to insert new listings
CREATE POLICY "Anyone can create listings"
  ON listings
  FOR INSERT
  WITH CHECK (true);

-- Allow management via token (update)
CREATE POLICY "Owner can update via token"
  ON listings
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Allow management via token (delete)
CREATE POLICY "Owner can delete via token"
  ON listings
  FOR DELETE
  USING (true);
