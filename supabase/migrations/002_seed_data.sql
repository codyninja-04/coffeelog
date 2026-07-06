-- Seed data: Singapore's key specialty roasters, a starter set of origins, and
-- a handful of well known coffees so the database feels alive on first run.
-- Coffees link back to roasters by name subquery so ids stay generated.

insert into roasters (name, city, country, website, instagram, is_sg_based, speciality) values
  ('Nylon Coffee Roasters', 'Singapore', 'Singapore', 'https://nyloncoffee.sg', '@nyloncoffee', true, 'Single origin filter, long standing Everton Park roaster'),
  ('Chye Seng Huat Hardware', 'Singapore', 'Singapore', 'https://cshhcoffee.com', '@cshhcoffee', true, 'PPP roastery flagship, industrial chic coffee bar'),
  ('Apartment Coffee', 'Singapore', 'Singapore', null, '@apartmentcoffee', true, 'Tasting flights and experimental processing'),
  ('Sarnies', 'Singapore', 'Singapore', 'https://sarnies.com', '@sarniescafe', true, 'All day cafe and roaster on Telok Ayer'),
  ('Common Man Coffee Roasters', 'Singapore', 'Singapore', 'https://commonmancoffeeroasters.com', '@commonmancoffeeroasters', true, 'Wholesale focused, widely poured across the island'),
  ('Tiong Hoe Specialty Coffee', 'Singapore', 'Singapore', 'https://tionghoe.com', '@tionghoespecialtycoffee', true, 'Family roaster with decades of history in the west'),
  ('PPP Coffee', 'Singapore', 'Singapore', 'https://pppcoffee.com', '@pppcoffee', true, 'Formerly Papa Palheta, training and green sourcing'),
  ('Highlander Coffee', 'Singapore', 'Singapore', 'https://highlandercoffee.com.sg', '@highlandercoffeesg', true, 'Barista training and blends'),
  ('One Man Coffee', 'Singapore', 'Singapore', null, '@onemancoffeesg', true, 'Neighbourhood cafe roaster in the north'),
  ('Dutch Colony Coffee Co.', 'Singapore', 'Singapore', 'https://dutchcolony.sg', '@dutchcolonycoffee', true, 'Multiple outlets, approachable single origins'),
  ('Columbus Coffee Co.', 'Singapore', 'Singapore', null, '@columbuscoffeeco', true, 'Small batch roaster and espresso bar'),
  ('Ona Coffee', 'Canberra', 'Australia', 'https://onacoffee.com.au', '@onacoffee', false, 'Competition pedigree, exotic lots'),
  ('Onyx Coffee Lab', 'Rogers', 'United States', 'https://onyxcoffeelab.com', '@onyxcoffee', false, 'Transparency and high scoring micro lots'),
  ('The Barn', 'Berlin', 'Germany', 'https://thebarn.de', '@thebarnberlin', false, 'Light roasted, terroir driven filter');

insert into origins (country, region, elevation_m_min, elevation_m_max, common_varietals, typical_flavor_notes, processing_methods) values
  ('Ethiopia', 'Yirgacheffe', 1700, 2200, array['Heirloom', 'Kurume', 'Wolisho'], array['floral', 'citrus', 'stone_fruit', 'black_tea'], array['washed', 'natural']),
  ('Ethiopia', 'Guji', 1800, 2300, array['Heirloom'], array['blueberry', 'floral', 'sweet'], array['natural', 'washed']),
  ('Kenya', 'Nyeri', 1600, 2000, array['SL28', 'SL34', 'Ruiru 11'], array['blackcurrant', 'citrus', 'tomato'], array['washed']),
  ('Colombia', 'Huila', 1400, 1900, array['Caturra', 'Castillo', 'Pink Bourbon'], array['caramel', 'red_fruit', 'citrus'], array['washed', 'honey', 'anaerobic']),
  ('Brazil', 'Cerrado Mineiro', 800, 1300, array['Yellow Bourbon', 'Catuai'], array['chocolate', 'peanuts', 'caramel'], array['natural', 'honey']),
  ('Panama', 'Boquete', 1400, 1800, array['Gesha', 'Catuai'], array['jasmine', 'bergamot', 'peach'], array['washed', 'natural']),
  ('Guatemala', 'Antigua', 1500, 1700, array['Bourbon', 'Caturra'], array['cocoa', 'orange', 'brown_spice'], array['washed']),
  ('Indonesia', 'Sumatra', 1100, 1600, array['Typica', 'Ateng'], array['earthy', 'cedar', 'dark_chocolate'], array['wet_hulled']),
  ('Costa Rica', 'Tarrazu', 1200, 1900, array['Caturra', 'Villa Sarchi'], array['honey', 'citrus', 'almond'], array['washed', 'honey']),
  ('Rwanda', 'Nyamasheke', 1700, 2000, array['Red Bourbon'], array['red_fruit', 'floral', 'caramelized'], array['washed']);

insert into coffees (name, roaster_id, roaster_name, origin_country, origin_region, varietal, processing, elevation_m, harvest_year, roast_level, price_per_100g, bag_size_g, roaster_flavor_notes, is_system) values
  ('Konga', (select id from roasters where name = 'Nylon Coffee Roasters'), 'Nylon Coffee Roasters', 'Ethiopia', 'Yirgacheffe', 'Heirloom', 'washed', 1900, 2024, 'light', 9.00, 250, array['jasmine', 'lemon', 'black_tea'], true),
  ('Kayon Mountain', (select id from roasters where name = 'Nylon Coffee Roasters'), 'Nylon Coffee Roasters', 'Ethiopia', 'Guji', 'Heirloom', 'natural', 2050, 2024, 'light', 9.60, 250, array['blueberry', 'strawberry', 'floral'], true),
  ('Kirinyaga AA', (select id from roasters where name = 'Chye Seng Huat Hardware'), 'Chye Seng Huat Hardware', 'Kenya', 'Nyeri', 'SL28', 'washed', 1800, 2024, 'light_medium', 10.40, 200, array['blackcurrant', 'grapefruit', 'brown_sugar'], true),
  ('Finca El Paraiso', (select id from roasters where name = 'Apartment Coffee'), 'Apartment Coffee', 'Colombia', 'Huila', 'Pink Bourbon', 'anaerobic', 1750, 2024, 'light', 14.00, 200, array['lychee', 'rose', 'tropical'], true),
  ('House Espresso', (select id from roasters where name = 'Common Man Coffee Roasters'), 'Common Man Coffee Roasters', 'Brazil', 'Cerrado Mineiro', 'Yellow Bourbon', 'natural', 1100, 2024, 'medium_dark', 6.00, 250, array['dark_chocolate', 'hazelnut', 'caramelized'], true),
  ('Sumatra Mandheling', (select id from roasters where name = 'Tiong Hoe Specialty Coffee'), 'Tiong Hoe Specialty Coffee', 'Indonesia', 'Sumatra', 'Typica', 'wet_hulled', 1350, 2023, 'medium_dark', 5.60, 250, array['cedar', 'dark_chocolate', 'earthy'], true),
  ('Hacienda La Esmeralda', (select id from roasters where name = 'PPP Coffee'), 'PPP Coffee', 'Panama', 'Boquete', 'Gesha', 'washed', 1650, 2024, 'light', 28.00, 100, array['jasmine', 'bergamot', 'peach'], true),
  ('Antigua Bourbon', (select id from roasters where name = 'Dutch Colony Coffee Co.'), 'Dutch Colony Coffee Co.', 'Guatemala', 'Antigua', 'Bourbon', 'washed', 1600, 2024, 'medium', 7.20, 250, array['cocoa', 'orange', 'cinnamon'], true),
  ('Nyamasheke', (select id from roasters where name = 'Sarnies'), 'Sarnies', 'Rwanda', 'Nyamasheke', 'Red Bourbon', 'washed', 1850, 2024, 'light_medium', 8.40, 250, array['raspberry', 'floral', 'caramelized'], true),
  ('Tarrazu Honey', (select id from roasters where name = 'One Man Coffee'), 'One Man Coffee', 'Costa Rica', 'Tarrazu', 'Villa Sarchi', 'honey', 1550, 2024, 'medium', 7.80, 250, array['honey', 'almond', 'orange'], true),
  ('Geisha Natural', (select id from roasters where name = 'Onyx Coffee Lab'), 'Onyx Coffee Lab', 'Panama', 'Boquete', 'Gesha', 'natural', 1700, 2024, 'light', 32.00, 100, array['tropical', 'jasmine', 'candied'], true),
  ('Ombligo', (select id from roasters where name = 'The Barn'), 'The Barn', 'Colombia', 'Huila', 'Caturra', 'washed', 1600, 2024, 'light', 12.00, 250, array['red_fruit', 'caramel', 'citrus'], true);
