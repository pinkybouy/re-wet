-- ============================================================
-- Mock Data for re:wet marketplace
-- Run this in your Supabase SQL Editor AFTER creating the 
-- listings table from Milestone 1.
-- ============================================================

INSERT INTO listings (brand, thickness, condition, size, price, description, contact_email, location) VALUES
(
  'O''Neill',
  '4/3',
  'Good',
  'M',
  350,
  'O''Neill Hyperfreak 4/3mm, worn for one season. No tears, seams in great shape. Very flexible neoprene.',
  'seller1@example.com',
  'Gdańsk'
),
(
  'Rip Curl',
  '3/2',
  'Good',
  'L',
  280,
  'Rip Curl Flashbomb 3/2mm, barely used. Excellent stretch and warmth. Chest zip.',
  'seller2@example.com',
  'Hel'
),
(
  'Quiksilver',
  '5/4',
  'Fair',
  'MT',
  200,
  'Quiksilver Syncro 5/4mm. Some minor wear on knees. Still fully watertight and warm.',
  'seller3@example.com',
  'Władysławowo'
),
(
  'Billabong',
  '4/3',
  'Good',
  'S',
  400,
  'Billabong Furnace 4/3mm. Premium suit, top-tier warmth. Used about 20 sessions.',
  'seller4@example.com',
  'Sopot'
),
(
  'Mystic',
  '5/4',
  'Poor',
  'XL',
  120,
  'Mystic Star 5/4mm. Has a patched tear on the left arm. Still works fine for budget sessions.',
  'seller5@example.com',
  'Łeba'
),
(
  'Patagonia',
  '3/2',
  'Good',
  'MS',
  500,
  'Patagonia R2 Yulex 3/2mm. Eco-friendly natural rubber. Excellent condition, very flexible.',
  'seller6@example.com',
  'Warszawa'
),
(
  'ION',
  '4/3',
  'Fair',
  'L',
  220,
  'ION Element 4/3mm. Solid winter suit. Some fading but no structural issues.',
  'seller7@example.com',
  'Jastarnia'
),
(
  'O''Neill',
  '3/2',
  'Good',
  'M',
  300,
  'O''Neill Psycho Tech 3/2mm. Premium line, incredible flexibility. Chest zip, like new.',
  'seller8@example.com',
  'Gdynia'
);
