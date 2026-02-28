insert into categories (name, slug, type) values
  ('PC Komponenten', 'components', 'components'),
  ('Reinigung', 'cleaning', 'cleaning'),
  ('PC Systeme', 'systems', 'components')
on conflict (slug) do nothing;

-- PC systems (slider configs)
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('Aurora Gaming X', 'aurora-gaming-x', 'RTX 4070 + Ryzen 7 7800X3D, 32GB DDR5.', 1799.00, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80', (select id from categories where slug = 'systems'), 8),
  ('Creator Studio Z', 'creator-studio-z', 'RTX 4080 + Ryzen 9 7900X, 64GB DDR5.', 2399.00, 'https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=900&q=80', (select id from categories where slug = 'systems'), 6),
  ('Office Silent S', 'office-silent-s', 'Leise Office Konfiguration für Alltag und Home Office.', 899.00, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80', (select id from categories where slug = 'systems'), 12)
on conflict (slug) do nothing;

-- Additional components with images
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('Vertex GPU 680', 'vertex-gpu-680', 'Midrange GPU für 1440p Gaming.', 369.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 14),
  ('Vertex GPU 790', 'vertex-gpu-790', 'High FPS GPU für kompetitives Gaming.', 589.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 9),
  ('CoreBurst CPU 10X', 'coreburst-cpu-10x', '10 Kerne für Creator und Gaming.', 349.00, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 10),
  ('CoreBurst CPU 12X', 'coreburst-cpu-12x', '12 Kerne für Render Jobs.', 429.00, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 8),
  ('Pulse RAM 128GB', 'pulse-ram-128gb', '4x32GB DDR5 für Workstations.', 339.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 6),
  ('Glacier AIO 420', 'glacier-aio-420', 'High-End AIO für Overclocking.', 189.00, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 5),
  ('Shield PSU 1000W', 'shield-psu-1000w', '1000W Netzteil für High-End Builds.', 189.00, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 7),
  ('Aero Case Elite', 'aero-case-elite', 'Premium Airflow Case mit Glas.', 159.00, 'https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 6)
on conflict (slug) do nothing;

-- Additional cleaning products with images
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('MicroFiber Duo Pack', 'microfiber-duo-pack', 'Zwei Mikrofasertücher für Displays.', 6.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 65),
  ('Case Brush Pro', 'case-brush-pro', 'Detailbürste für enge Stellen.', 4.20, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 80),
  ('AntiStatic Spray', 'antistatic-spray', 'Schutz gegen statische Aufladung.', 7.90, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 45),
  ('Port Dust Caps', 'port-dust-caps', 'Staubschutz für USB und Audio.', 5.90, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 50),
  ('CleanAir Station', 'cleanair-station', 'Druckluft Station für Werkstatt.', 29.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 18),
  ('Thermal Paste Kit', 'thermal-paste-kit', 'Wärmeleitpaste + Spatel Set.', 9.90, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 32)
on conflict (slug) do nothing;

-- More components
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('Nova GPU 750', 'nova-gpu-750', 'Leistungsstarke GPU für 1440p.', 479.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 11),
  ('Nova GPU 850', 'nova-gpu-850', 'High-End GPU für 4K Gaming.', 799.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 7),
  ('ZenBoard X870', 'zenboard-x870', 'Mainboard mit PCIe 5.0 Support.', 249.00, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 9),
  ('Spark SSD 2TB', 'spark-ssd-2tb', 'Schnelle NVMe für Games.', 159.00, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 13),
  ('Spark SSD 4TB', 'spark-ssd-4tb', 'High Capacity für Creator.', 299.00, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 5),
  ('Pulse RAM 96GB', 'pulse-ram-96gb', '3x32GB DDR5 für Workstations.', 279.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 6),
  ('Orbit Case XL', 'orbit-case-xl', 'Grosses Case für Wasserkühlung.', 189.00, 'https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 4),
  ('CoolWave Fan Kit', 'coolwave-fan-kit', 'RGB Lüfter Set 3x120mm.', 39.00, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 20)
on conflict (slug) do nothing;

-- More cleaning products
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('ScreenSafe Cloth Pack', 'screensafe-cloth-pack', '3x Mikrofasertuch für Displays.', 7.50, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 70),
  ('DustGuard Blower', 'dustguard-blower', 'Handblower für staubfreie PCs.', 11.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 55),
  ('Isopropanol 500ml', 'isopropanol-500ml', 'Isopropanol für Elektronik.', 8.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 60),
  ('AntiDust Case Spray', 'antidust-case-spray', 'Anti-Staub Spray für Gehäuse.', 6.90, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 45),
  ('ToolClean Kit', 'toolclean-kit', 'Reinigungsset mit Pinseln und Sticks.', 9.90, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 40),
  ('Keycap Cleaner', 'keycap-cleaner', 'Cleaner für Tastenkappen.', 5.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 65),
  ('Fan Blade Wipes', 'fan-blade-wipes', 'Wipes für Lüfterblätter.', 4.90, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 58)
on conflict (slug) do nothing;

-- GPUs (15)
insert into products (name, slug, description, price, category_id, stock) values
  ('AeroFlow GPU 760', 'aeroflow-gpu-760', 'Leise 1080p GPU für solide Frames.', 329.00, (select id from categories where slug = 'components'), 18),
  ('AeroFlow GPU 770', 'aeroflow-gpu-770', '1440p Performance mit effizientem Kühler.', 469.00, (select id from categories where slug = 'components'), 12),
  ('AeroFlow GPU 780', 'aeroflow-gpu-780', 'High FPS für kompetitives Gaming.', 599.00, (select id from categories where slug = 'components'), 9),
  ('Photon GPU 700', 'photon-gpu-700', 'Einsteiger GPU für eSports.', 249.00, (select id from categories where slug = 'components'), 22),
  ('Photon GPU 720', 'photon-gpu-720', 'Stabile Leistung für Creator Light.', 359.00, (select id from categories where slug = 'components'), 16),
  ('Photon GPU 740', 'photon-gpu-740', 'Guter Mix aus Preis und Power.', 419.00, (select id from categories where slug = 'components'), 14),
  ('Nebula GPU 800', 'nebula-gpu-800', '4K Einstieg mit viel VRAM.', 699.00, (select id from categories where slug = 'components'), 6),
  ('Nebula GPU 820', 'nebula-gpu-820', 'Creator Fokus für Render Jobs.', 799.00, (select id from categories where slug = 'components'), 5),
  ('Nebula GPU 840', 'nebula-gpu-840', 'Maximale Leistung für Workstations.', 949.00, (select id from categories where slug = 'components'), 4),
  ('Vector GPU 650', 'vector-gpu-650', 'Effiziente Budget GPU.', 219.00, (select id from categories where slug = 'components'), 20),
  ('Vector GPU 660', 'vector-gpu-660', 'Upgrade für 1080p Ultra.', 279.00, (select id from categories where slug = 'components'), 19),
  ('Vector GPU 670', 'vector-gpu-670', 'Solide Karte für Streaming.', 339.00, (select id from categories where slug = 'components'), 15),
  ('Orbit GPU 900', 'orbit-gpu-900', 'Enthusiast GPU für Benchmarking.', 1099.00, (select id from categories where slug = 'components'), 3),
  ('Orbit GPU 910', 'orbit-gpu-910', 'Silent Edition mit dicker Kühlung.', 1199.00, (select id from categories where slug = 'components'), 2),
  ('Orbit GPU 920', 'orbit-gpu-920', 'Creator Ultra mit 24GB VRAM.', 1399.00, (select id from categories where slug = 'components'), 2)
on conflict (slug) do nothing;

-- CPUs (12)
insert into products (name, slug, description, price, category_id, stock) values
  ('FluxCore CPU 6X', 'fluxcore-cpu-6x', '6 Kerne für Allround Builds.', 179.00, (select id from categories where slug = 'components'), 24),
  ('FluxCore CPU 8X', 'fluxcore-cpu-8x', '8 Kerne für Gaming und Streaming.', 239.00, (select id from categories where slug = 'components'), 20),
  ('FluxCore CPU 9X', 'fluxcore-cpu-9x', '12 Kerne für Creator Workflows.', 389.00, (select id from categories where slug = 'components'), 12),
  ('FluxCore CPU 11X', 'fluxcore-cpu-11x', '16 Kerne für Multitasking.', 499.00, (select id from categories where slug = 'components'), 8),
  ('ZenPulse CPU 5', 'zenpulse-cpu-5', 'Effizient für Office Builds.', 149.00, (select id from categories where slug = 'components'), 30),
  ('ZenPulse CPU 7', 'zenpulse-cpu-7', 'Gaming Fokus mit hohem Takt.', 269.00, (select id from categories where slug = 'components'), 16),
  ('ZenPulse CPU 9', 'zenpulse-cpu-9', 'Creator Fokus mit viel Cache.', 429.00, (select id from categories where slug = 'components'), 10),
  ('Nova CPU 4', 'nova-cpu-4', 'Budget CPU für leise Systeme.', 109.00, (select id from categories where slug = 'components'), 35),
  ('Nova CPU 6', 'nova-cpu-6', 'Starker Einstieg für Casual Gaming.', 159.00, (select id from categories where slug = 'components'), 28),
  ('Nova CPU 8', 'nova-cpu-8', 'Mehr Kerne für Creator Lite.', 219.00, (select id from categories where slug = 'components'), 18),
  ('Lumen CPU 10', 'lumen-cpu-10', '10 Kerne für Workstation Light.', 329.00, (select id from categories where slug = 'components'), 14),
  ('Lumen CPU 12', 'lumen-cpu-12', '12 Kerne für Render und Encode.', 389.00, (select id from categories where slug = 'components'), 11)
on conflict (slug) do nothing;

-- RAM (12)
insert into products (name, slug, description, price, category_id, stock) values
  ('Pulse RAM 16GB', 'pulse-ram-16gb', '2x8GB DDR4 3200 für Mainstream.', 59.00, (select id from categories where slug = 'components'), 40),
  ('Pulse RAM 32GB', 'pulse-ram-32gb', '2x16GB DDR4 3600 für Creator.', 99.00, (select id from categories where slug = 'components'), 32),
  ('Pulse RAM 64GB', 'pulse-ram-64gb', '2x32GB DDR4 für Workstations.', 189.00, (select id from categories where slug = 'components'), 16),
  ('Spark RAM 16GB', 'spark-ram-16gb', 'Low Profile für Small Form Factor.', 65.00, (select id from categories where slug = 'components'), 22),
  ('Spark RAM 32GB', 'spark-ram-32gb', 'Schnelle Timings für Gaming.', 115.00, (select id from categories where slug = 'components'), 18),
  ('Spark RAM 64GB', 'spark-ram-64gb', 'Creator RAM für 4K Workflows.', 210.00, (select id from categories where slug = 'components'), 10),
  ('Orbit RAM 16GB', 'orbit-ram-16gb', 'RGB Kit mit niedriger Spannung.', 79.00, (select id from categories where slug = 'components'), 26),
  ('Orbit RAM 32GB', 'orbit-ram-32gb', 'RGB Kit für Enthusiasten.', 129.00, (select id from categories where slug = 'components'), 20),
  ('Orbit RAM 64GB', 'orbit-ram-64gb', 'RGB Kit für Creator Pro.', 239.00, (select id from categories where slug = 'components'), 8),
  ('Wave RAM 16GB', 'wave-ram-16gb', 'Einsteiger Kit für Office.', 49.00, (select id from categories where slug = 'components'), 38),
  ('Wave RAM 32GB', 'wave-ram-32gb', 'Budget Kit für Gaming.', 89.00, (select id from categories where slug = 'components'), 24),
  ('Wave RAM 64GB', 'wave-ram-64gb', 'Budget Kit für Creator.', 169.00, (select id from categories where slug = 'components'), 12)
on conflict (slug) do nothing;

-- Cases (10)
insert into products (name, slug, description, price, category_id, stock) values
  ('Bubble Case Airflow', 'bubble-case-airflow', 'Mesh Front und cleanes Layout.', 109.00, (select id from categories where slug = 'components'), 14),
  ('Bubble Case Glass', 'bubble-case-glass', 'Seitenteil aus Glas, RGB ready.', 129.00, (select id from categories where slug = 'components'), 12),
  ('Bubble Case Mini', 'bubble-case-mini', 'Small Form Factor für kompakte Builds.', 119.00, (select id from categories where slug = 'components'), 9),
  ('Bubble Case Pro', 'bubble-case-pro', 'Premium Build mit extra Platz.', 169.00, (select id from categories where slug = 'components'), 6),
  ('Bubble Case Studio', 'bubble-case-studio', 'Leise Materialien für Recording.', 149.00, (select id from categories where slug = 'components'), 7),
  ('Bubble Case Lite', 'bubble-case-lite', 'Günstig und clean.', 79.00, (select id from categories where slug = 'components'), 18),
  ('Bubble Case Flow', 'bubble-case-flow', 'Airflow optimiert für Gaming.', 119.00, (select id from categories where slug = 'components'), 11),
  ('Bubble Case Neo', 'bubble-case-neo', 'Modernes Frontpanel mit USB-C.', 139.00, (select id from categories where slug = 'components'), 8),
  ('Bubble Case Edge', 'bubble-case-edge', 'Sharp Lines und RGB Strips.', 159.00, (select id from categories where slug = 'components'), 5),
  ('Bubble Case Vault', 'bubble-case-vault', 'Extra HDD Bays für Storage.', 129.00, (select id from categories where slug = 'components'), 7)
on conflict (slug) do nothing;

-- PSUs (8)
insert into products (name, slug, description, price, category_id, stock) values
  ('Pulse PSU 550W', 'pulse-psu-550w', '80+ Bronze, stabil für Budget Builds.', 59.00, (select id from categories where slug = 'components'), 24),
  ('Pulse PSU 650W', 'pulse-psu-650w', '80+ Gold, leise und effizient.', 89.00, (select id from categories where slug = 'components'), 18),
  ('Pulse PSU 750W', 'pulse-psu-750w', 'Für Gaming Systeme mit starker GPU.', 109.00, (select id from categories where slug = 'components'), 14),
  ('Pulse PSU 850W', 'pulse-psu-850w', 'Für Creator Workstations.', 139.00, (select id from categories where slug = 'components'), 10),
  ('Core PSU 500W', 'core-psu-500w', 'Basic PSU für Office Builds.', 49.00, (select id from categories where slug = 'components'), 30),
  ('Core PSU 600W', 'core-psu-600w', 'Stabiler Allrounder.', 69.00, (select id from categories where slug = 'components'), 22),
  ('Core PSU 700W', 'core-psu-700w', 'Für Midrange Gaming.', 89.00, (select id from categories where slug = 'components'), 16),
  ('Core PSU 900W', 'core-psu-900w', 'High End für Multi GPU.', 159.00, (select id from categories where slug = 'components'), 6)
on conflict (slug) do nothing;

-- CPU Coolers (8)
insert into products (name, slug, description, price, category_id, stock) values
  ('Breeze Cooler 120', 'breeze-cooler-120', 'Leiser Tower Kühler.', 39.00, (select id from categories where slug = 'components'), 26),
  ('Breeze Cooler 140', 'breeze-cooler-140', 'Mehr Luftstrom für Gaming CPUs.', 49.00, (select id from categories where slug = 'components'), 20),
  ('Glacier AIO 240', 'glacier-aio-240', 'AIO Wasserkühler für Clean Builds.', 99.00, (select id from categories where slug = 'components'), 12),
  ('Glacier AIO 280', 'glacier-aio-280', 'Mehr Radiatorfläche für Creator.', 119.00, (select id from categories where slug = 'components'), 10),
  ('Glacier AIO 360', 'glacier-aio-360', 'Top Performance für High End.', 149.00, (select id from categories where slug = 'components'), 7),
  ('Nimbus Cooler 92', 'nimbus-cooler-92', 'SFF Kühler für Mini Cases.', 29.00, (select id from categories where slug = 'components'), 18),
  ('Nimbus Cooler 120', 'nimbus-cooler-120', 'Kompakt und effizient.', 35.00, (select id from categories where slug = 'components'), 22),
  ('Nimbus Cooler 140', 'nimbus-cooler-140', 'Für leise Workstations.', 55.00, (select id from categories where slug = 'components'), 14)
on conflict (slug) do nothing;

-- Motherboards (8)
insert into products (name, slug, description, price, category_id, stock) values
  ('Pulse Board B550', 'pulse-board-b550', 'Mainstream Board für Gaming.', 129.00, (select id from categories where slug = 'components'), 16),
  ('Pulse Board X570', 'pulse-board-x570', 'Creator Board mit mehr Slots.', 199.00, (select id from categories where slug = 'components'), 10),
  ('Nova Board B760', 'nova-board-b760', 'Stabiles Board für Office Builds.', 119.00, (select id from categories where slug = 'components'), 18),
  ('Nova Board Z790', 'nova-board-z790', 'High End Board für OC.', 249.00, (select id from categories where slug = 'components'), 8),
  ('Orbit Board ITX', 'orbit-board-itx', 'Mini ITX für kompakte Builds.', 159.00, (select id from categories where slug = 'components'), 12),
  ('Orbit Board ATX', 'orbit-board-atx', 'Viel Platz für Erweiterungen.', 179.00, (select id from categories where slug = 'components'), 14),
  ('Zen Board A520', 'zen-board-a520', 'Budget Board für Einsteiger.', 89.00, (select id from categories where slug = 'components'), 20),
  ('Zen Board B650', 'zen-board-b650', 'Modernes Board für neue CPUs.', 169.00, (select id from categories where slug = 'components'), 11)
on conflict (slug) do nothing;

-- Storage SSD (7)
insert into products (name, slug, description, price, category_id, stock) values
  ('Swift SSD 500GB', 'swift-ssd-500gb', 'Schnelle NVMe für OS.', 59.00, (select id from categories where slug = 'components'), 30),
  ('Swift SSD 1TB', 'swift-ssd-1tb', 'Genug Platz für Games.', 99.00, (select id from categories where slug = 'components'), 24),
  ('Swift SSD 2TB', 'swift-ssd-2tb', 'Creator Storage für Projekte.', 189.00, (select id from categories where slug = 'components'), 12),
  ('Drift SSD 500GB', 'drift-ssd-500gb', 'Budget NVMe für Einsteiger.', 49.00, (select id from categories where slug = 'components'), 28),
  ('Drift SSD 1TB', 'drift-ssd-1tb', 'Gutes Preis Leistungs Verhältnis.', 79.00, (select id from categories where slug = 'components'), 20),
  ('Drift SSD 2TB', 'drift-ssd-2tb', 'Mehr Platz für Creator.', 149.00, (select id from categories where slug = 'components'), 10),
  ('Vault SSD 4TB', 'vault-ssd-4tb', 'High Capacity für Workstations.', 329.00, (select id from categories where slug = 'components'), 6)
on conflict (slug) do nothing;

-- Cleaning products (30)
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('CryoClean Air Blast', 'cryoclean-air-blast', 'Druckluft für empfindliche Komponenten.', 12.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 40),
  ('CryoClean Air Pro', 'cryoclean-air-pro', 'Starker Luftstrom für Radiatoren.', 15.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 34),
  ('CryoClean Air Mini', 'cryoclean-air-mini', 'Kompaktes Druckluft Set.', 9.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 50),
  ('PureIso 99', 'pureiso-99', 'Isopropanol 99 Prozent, 250ml.', 7.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 60),
  ('PureIso 70', 'pureiso-70', 'Isopropanol 70 Prozent, 500ml.', 6.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 48),
  ('PureIso Wipes', 'pureiso-wipes', 'Alkoholtücher für Oberflächen.', 5.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 70),
  ('StaticSafe Brush Set', 'staticsafe-brush-set', 'Antistatische Pinsel für Mainboards.', 11.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 28),
  ('StaticSafe Cloth', 'staticsafe-cloth', 'Mikrofasertuch antistatisch.', 4.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 80),
  ('CableClean Kit', 'cableclean-kit', 'Reinigung für Kabel und Ports.', 8.90, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 36),
  ('DustGuard Vacuum Mini', 'dustguard-vacuum-mini', 'Mini Staubsauger für PC Innenraum.', 24.90, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 14),
  ('DustGuard Filter Pack', 'dustguard-filter-pack', 'Ersatz Staubfilter für Cases.', 9.50, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 44),
  ('ThermalClean Paste Remover', 'thermalclean-paste-remover', 'Löst alte Wärmeleitpaste.', 6.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 38),
  ('ThermalClean Applicator', 'thermalclean-applicator', 'Tools für saubere Paste.', 5.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 42),
  ('ScreenSafe Cleaner', 'screensafe-cleaner', 'Bildschirmreiniger ohne Streifen.', 7.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 32),
  ('ScreenSafe Wipes', 'screensafe-wipes', 'Display Wipes für Monitore.', 6.00, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 45),
  ('KeyFresh Gel', 'keyfresh-gel', 'Gel für Keyboard Reinigung.', 8.00, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 30),
  ('KeyFresh Brush', 'keyfresh-brush', 'Bürste für Tasten und Switches.', 4.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 55),
  ('CaseFoam Cleaner', 'casefoam-cleaner', 'Schaumreiniger für Gehäuse.', 9.00, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 33),
  ('FanClean Kit', 'fanclean-kit', 'Kit für Lüfterblätter und Lager.', 10.50, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 27),
  ('PortClean Sticks', 'portclean-sticks', 'Reinigung für USB und Audio Ports.', 5.20, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 52),
  ('Air Duster Pro XL', 'air-duster-pro-xl', 'Druckluft XXL für Gehäuse.', 18.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 22),
  ('ElectroSafe Gloves', 'electrosafe-gloves', 'Antistatische Handschuhe.', 6.90, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 40),
  ('Dust Seal Strips', 'dust-seal-strips', 'Staubschutz für Case Spalten.', 7.20, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 28),
  ('Fan Bearing Oil', 'fan-bearing-oil', 'Öl für ruhige Lüfterlager.', 5.40, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 35),
  ('Cable Ties Pack', 'cable-ties-pack', 'Kabelbinder für saubere Builds.', 4.20, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 80),
  ('Screen Gel', 'screen-gel', 'Gelreiniger für Displays.', 6.70, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 38),
  ('Brush Ultra', 'brush-ultra', 'Detailbürste für Ports.', 3.90, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 60),
  ('PortCover Kit', 'portcover-kit', 'Schutzkappen für Ports.', 4.80, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 55),
  ('Travel Clean Kit', 'travel-clean-kit', 'Kompaktes Reise Set.', 9.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 31)
on conflict (slug) do nothing;

-- Price offers (placeholder until real APIs are connected)
insert into price_offers (product_id, shop_name, shop_url, price, currency) values
  ((select id from products where slug = 'aeroflow-gpu-770'), 'Hersteller Shop', 'https://example.com/hersteller/aeroflow-gpu-770', 469.00, 'EUR'),
  ((select id from products where slug = 'aeroflow-gpu-770'), 'TechMarket', 'https://example.com/techmarket/aeroflow-gpu-770', 459.00, 'EUR'),
  ((select id from products where slug = 'fluxcore-cpu-9x'), 'Hersteller Shop', 'https://example.com/hersteller/fluxcore-cpu-9x', 389.00, 'EUR'),
  ((select id from products where slug = 'fluxcore-cpu-9x'), 'PCDirect', 'https://example.com/pcdirect/fluxcore-cpu-9x', 379.00, 'EUR'),
  ((select id from products where slug = 'bubble-case-airflow'), 'CaseHub', 'https://example.com/casehub/bubble-case-airflow', 109.00, 'EUR'),
  ((select id from products where slug = 'cryoclean-air-blast'), 'CleanLab', 'https://example.com/cleanlab/cryoclean-air-blast', 12.90, 'EUR');

-- Ensure specs column exists for updates below
alter table products add column if not exists specs jsonb;

-- Set images for products without image_url
update products
set image_url = case
  when name ilike '%GPU%' then 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80'
  when name ilike '%CPU%' then 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=700&q=80'
  when name ilike '%RAM%' then 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80'
  when name ilike '%SSD%' then 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80'
  when name ilike '%PSU%' then 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80'
  when name ilike '%Board%' then 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=700&q=80'
  when name ilike '%Case%' then 'https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=700&q=80'
  when name ilike '%Cooler%' or name ilike '%AIO%' then 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80'
  when category_id = (select id from categories where slug = 'cleaning') then 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80'
  when category_id = (select id from categories where slug = 'systems') then 'https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=900&q=80'
  else image_url
end
where image_url is null or image_url = '';

-- Real component names + license-free images
update products
set name = case slug
  when 'aeroflow-gpu-760' then 'NVIDIA GeForce RTX 4060 GPU 8GB'
  when 'aeroflow-gpu-770' then 'NVIDIA GeForce RTX 4070 GPU 12GB'
  when 'aeroflow-gpu-780' then 'NVIDIA GeForce RTX 4070 Ti GPU 12GB'
  when 'photon-gpu-700' then 'AMD Radeon RX 7600 GPU 8GB'
  when 'photon-gpu-720' then 'AMD Radeon RX 7700 XT GPU 12GB'
  when 'photon-gpu-740' then 'AMD Radeon RX 7800 XT GPU 16GB'
  when 'nebula-gpu-800' then 'AMD Radeon RX 7900 XT GPU 20GB'
  when 'nebula-gpu-820' then 'AMD Radeon RX 7900 XTX GPU 24GB'
  when 'nebula-gpu-840' then 'NVIDIA GeForce RTX 4080 SUPER GPU 16GB'
  when 'vector-gpu-650' then 'Intel Arc A750 GPU 8GB'
  when 'vector-gpu-660' then 'Intel Arc A770 GPU 16GB'
  when 'vector-gpu-670' then 'NVIDIA GeForce RTX 4060 Ti GPU 16GB'
  when 'orbit-gpu-900' then 'NVIDIA GeForce RTX 4090 GPU 24GB'
  when 'orbit-gpu-910' then 'NVIDIA GeForce RTX 4090 GPU OC 24GB'
  when 'orbit-gpu-920' then 'NVIDIA RTX 6000 Ada GPU 48GB'
  else name
end,
description = case slug
  when 'aeroflow-gpu-760' then 'Effiziente 1080p GPU mit DLSS 3.'
  when 'aeroflow-gpu-770' then 'Starke 1440p GPU für moderne Games.'
  when 'aeroflow-gpu-780' then 'High FPS GPU für kompetitives Gaming.'
  when 'photon-gpu-700' then 'Solide Einsteiger GPU für 1080p.'
  when 'photon-gpu-720' then 'Starke 1440p Leistung für Creator Light.'
  when 'photon-gpu-740' then 'Guter Mix aus Preis und Power.'
  when 'nebula-gpu-800' then '4K Einstieg mit viel VRAM.'
  when 'nebula-gpu-820' then 'Creator Fokus für Render Jobs.'
  when 'nebula-gpu-840' then 'Maximale Leistung für 4K.'
  when 'vector-gpu-650' then 'Effiziente GPU für Budget Builds.'
  when 'vector-gpu-660' then 'Upgrade für 1080p Ultra.'
  when 'vector-gpu-670' then 'Solide Karte für Streaming.'
  when 'orbit-gpu-900' then 'Enthusiast GPU für Benchmarking.'
  when 'orbit-gpu-910' then 'Silent Edition mit starker Kühlung.'
  when 'orbit-gpu-920' then 'Workstation GPU für Pro Apps.'
  else description
end,
image_url = 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80'
where slug in (
  'aeroflow-gpu-760','aeroflow-gpu-770','aeroflow-gpu-780',
  'photon-gpu-700','photon-gpu-720','photon-gpu-740',
  'nebula-gpu-800','nebula-gpu-820','nebula-gpu-840',
  'vector-gpu-650','vector-gpu-660','vector-gpu-670',
  'orbit-gpu-900','orbit-gpu-910','orbit-gpu-920'
);

update products
set name = case slug
  when 'fluxcore-cpu-6x' then 'AMD Ryzen 5 7600 CPU'
  when 'fluxcore-cpu-8x' then 'AMD Ryzen 7 7700X CPU'
  when 'fluxcore-cpu-9x' then 'AMD Ryzen 9 7900X CPU'
  when 'fluxcore-cpu-11x' then 'AMD Ryzen 9 7950X CPU'
  when 'zenpulse-cpu-5' then 'Intel Core i5-13600K CPU'
  when 'zenpulse-cpu-7' then 'Intel Core i7-13700K CPU'
  when 'zenpulse-cpu-9' then 'Intel Core i9-13900K CPU'
  when 'nova-cpu-4' then 'Intel Core i5-12400F CPU'
  when 'nova-cpu-6' then 'Intel Core i5-14600K CPU'
  when 'nova-cpu-8' then 'Intel Core i7-14700K CPU'
  when 'lumen-cpu-10' then 'Intel Core i9-14900K CPU'
  when 'lumen-cpu-12' then 'AMD Ryzen 7 7800X3D CPU'
  else name
end,
description = case slug
  when 'fluxcore-cpu-6x' then '6 Kerne für Allround Builds.'
  when 'fluxcore-cpu-8x' then '8 Kerne für Gaming und Streaming.'
  when 'fluxcore-cpu-9x' then '12 Kerne für Creator Workflows.'
  when 'fluxcore-cpu-11x' then '16 Kerne für Multitasking.'
  when 'zenpulse-cpu-5' then 'Starker Allrounder für Gaming.'
  when 'zenpulse-cpu-7' then 'Gaming Fokus mit hohem Takt.'
  when 'zenpulse-cpu-9' then 'Creator Fokus mit viel Cache.'
  when 'nova-cpu-4' then 'Budget CPU für Office Builds.'
  when 'nova-cpu-6' then 'Starker Einstieg für Casual Gaming.'
  when 'nova-cpu-8' then 'Mehr Kerne für Creator Lite.'
  when 'lumen-cpu-10' then 'High-End CPU für maximale Performance.'
  when 'lumen-cpu-12' then 'Gaming CPU mit 3D-Cache.'
  else description
end,
image_url = 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80'
where slug in (
  'fluxcore-cpu-6x','fluxcore-cpu-8x','fluxcore-cpu-9x','fluxcore-cpu-11x',
  'zenpulse-cpu-5','zenpulse-cpu-7','zenpulse-cpu-9',
  'nova-cpu-4','nova-cpu-6','nova-cpu-8',
  'lumen-cpu-10','lumen-cpu-12'
);

update products
set name = case slug
  when 'pulse-ram-16gb' then 'Corsair Vengeance RAM 16GB DDR4-3200'
  when 'pulse-ram-32gb' then 'Corsair Vengeance RAM 32GB DDR5-6000'
  when 'pulse-ram-64gb' then 'Corsair Vengeance RAM 64GB DDR5-6000'
  when 'spark-ram-16gb' then 'G.Skill Ripjaws RAM 16GB DDR4-3600'
  when 'spark-ram-32gb' then 'G.Skill Trident Z5 RAM 32GB DDR5-6400'
  when 'spark-ram-64gb' then 'G.Skill Trident Z5 RAM 64GB DDR5-6400'
  when 'orbit-ram-16gb' then 'Kingston Fury RAM 16GB DDR4-3600'
  when 'orbit-ram-32gb' then 'Kingston Fury RAM 32GB DDR5-5600'
  when 'orbit-ram-64gb' then 'Kingston Fury RAM 64GB DDR5-5600'
  when 'wave-ram-16gb' then 'Crucial Pro RAM 16GB DDR4-3200'
  when 'wave-ram-32gb' then 'Crucial Pro RAM 32GB DDR5-5600'
  when 'wave-ram-64gb' then 'Crucial Pro RAM 64GB DDR5-5600'
  else name
end,
description = case slug
  when 'pulse-ram-16gb' then '2x8GB Kit für Mainstream Builds.'
  when 'pulse-ram-32gb' then '2x16GB DDR5 für Creator.'
  when 'pulse-ram-64gb' then '2x32GB DDR5 für Workstations.'
  when 'spark-ram-16gb' then 'Low Profile RAM für SFF.'
  when 'spark-ram-32gb' then 'Schnelle Timings für Gaming.'
  when 'spark-ram-64gb' then 'Creator RAM für 4K Workflows.'
  when 'orbit-ram-16gb' then 'RGB Kit mit niedriger Spannung.'
  when 'orbit-ram-32gb' then 'RGB Kit für Enthusiasten.'
  when 'orbit-ram-64gb' then 'RGB Kit für Creator Pro.'
  when 'wave-ram-16gb' then 'Einsteiger Kit für Office.'
  when 'wave-ram-32gb' then 'Budget Kit für Gaming.'
  when 'wave-ram-64gb' then 'Budget Kit für Creator.'
  else description
end,
image_url = 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80'
where slug in (
  'pulse-ram-16gb','pulse-ram-32gb','pulse-ram-64gb',
  'spark-ram-16gb','spark-ram-32gb','spark-ram-64gb',
  'orbit-ram-16gb','orbit-ram-32gb','orbit-ram-64gb',
  'wave-ram-16gb','wave-ram-32gb','wave-ram-64gb'
);

update products
set name = case slug
  when 'bubble-case-airflow' then 'Corsair 4000D Airflow Case'
  when 'bubble-case-glass' then 'Lian Li O11 Dynamic Case'
  when 'bubble-case-mini' then 'NZXT H210 Case'
  when 'bubble-case-pro' then 'Fractal Design Meshify 2 Case'
  when 'bubble-case-studio' then 'be quiet! Pure Base 500DX Case'
  when 'bubble-case-lite' then 'Phanteks P300A Case'
  when 'bubble-case-flow' then 'NZXT H5 Flow Case'
  when 'bubble-case-neo' then 'Corsair 5000D Airflow Case'
  when 'bubble-case-edge' then 'Lian Li Lancool 216 Case'
  when 'bubble-case-vault' then 'Fractal Design Define 7 Case'
  else name
end,
description = case slug
  when 'bubble-case-airflow' then 'Airflow Case mit Mesh Front.'
  when 'bubble-case-glass' then 'Glas Case für Showcase Builds.'
  when 'bubble-case-mini' then 'Kompaktes Mini-ITX Case.'
  when 'bubble-case-pro' then 'Premium Case mit viel Platz.'
  when 'bubble-case-studio' then 'Leises Case für Studio Builds.'
  when 'bubble-case-lite' then 'Günstiges Case mit gutem Airflow.'
  when 'bubble-case-flow' then 'Airflow optimiert für Gaming.'
  when 'bubble-case-neo' then 'Modernes Case mit USB-C.'
  when 'bubble-case-edge' then 'Case mit starkem Airflow.'
  when 'bubble-case-vault' then 'Case mit vielen Laufwerksplätzen.'
  else description
end,
image_url = 'https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=900&q=80'
where slug in (
  'bubble-case-airflow','bubble-case-glass','bubble-case-mini','bubble-case-pro',
  'bubble-case-studio','bubble-case-lite','bubble-case-flow','bubble-case-neo',
  'bubble-case-edge','bubble-case-vault'
);

update products
set name = case slug
  when 'pulse-psu-550w' then 'Corsair RM550x PSU 550W'
  when 'pulse-psu-650w' then 'Corsair RM650x PSU 650W'
  when 'pulse-psu-750w' then 'Corsair RM750x PSU 750W'
  when 'pulse-psu-850w' then 'Corsair RM850x PSU 850W'
  when 'core-psu-500w' then 'be quiet! Pure Power PSU 500W'
  when 'core-psu-600w' then 'be quiet! Pure Power PSU 600W'
  when 'core-psu-700w' then 'Seasonic Focus PSU 700W'
  when 'core-psu-900w' then 'Seasonic Focus PSU 900W'
  else name
end,
description = case slug
  when 'pulse-psu-550w' then '80+ Gold Netzteil für Budget Builds.'
  when 'pulse-psu-650w' then 'Leises 80+ Gold Netzteil.'
  when 'pulse-psu-750w' then 'Für Gaming Systeme mit starker GPU.'
  when 'pulse-psu-850w' then 'Für Creator Workstations.'
  when 'core-psu-500w' then 'Basic PSU für Office Builds.'
  when 'core-psu-600w' then 'Stabiler Allrounder.'
  when 'core-psu-700w' then 'Für Midrange Gaming.'
  when 'core-psu-900w' then 'High End PSU für Multi GPU.'
  else description
end,
image_url = 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=900&q=80'
where slug in (
  'pulse-psu-550w','pulse-psu-650w','pulse-psu-750w','pulse-psu-850w',
  'core-psu-500w','core-psu-600w','core-psu-700w','core-psu-900w'
);

update products
set name = case slug
  when 'breeze-cooler-120' then 'Noctua NH-U12S Cooler'
  when 'breeze-cooler-140' then 'be quiet! Dark Rock 4 Cooler'
  when 'glacier-aio-240' then 'Corsair iCUE H100i AIO 240'
  when 'glacier-aio-280' then 'NZXT Kraken X63 AIO 280'
  when 'glacier-aio-360' then 'Corsair iCUE H150i AIO 360'
  when 'nimbus-cooler-92' then 'Noctua NH-L9a Cooler'
  when 'nimbus-cooler-120' then 'be quiet! Pure Rock 2 Cooler'
  when 'nimbus-cooler-140' then 'DeepCool AK620 Cooler'
  else name
end,
description = case slug
  when 'breeze-cooler-120' then 'Leiser Tower Cooler für Gaming CPUs.'
  when 'breeze-cooler-140' then 'Starker Air Cooler mit 140mm Fan.'
  when 'glacier-aio-240' then 'AIO Wasserkühler für Clean Builds.'
  when 'glacier-aio-280' then 'Mehr Radiatorfläche für Creator.'
  when 'glacier-aio-360' then 'Top Performance für High End.'
  when 'nimbus-cooler-92' then 'SFF Cooler für Mini Cases.'
  when 'nimbus-cooler-120' then 'Kompakt und effizient.'
  when 'nimbus-cooler-140' then 'Leiser Workstation Cooler.'
  else description
end,
image_url = 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=900&q=80'
where slug in (
  'breeze-cooler-120','breeze-cooler-140','glacier-aio-240','glacier-aio-280',
  'glacier-aio-360','nimbus-cooler-92','nimbus-cooler-120','nimbus-cooler-140'
);

update products
set name = case slug
  when 'pulse-board-b550' then 'MSI B550 Tomahawk Board'
  when 'pulse-board-x570' then 'ASUS ROG X570-E Board'
  when 'nova-board-b760' then 'MSI B760 Gaming Plus Board'
  when 'nova-board-z790' then 'ASUS ROG Z790 Hero Board'
  when 'orbit-board-itx' then 'ASUS ROG Strix B650-I Board'
  when 'orbit-board-atx' then 'Gigabyte X670 Aorus Elite Board'
  when 'zen-board-a520' then 'ASRock A520M Pro4 Board'
  when 'zen-board-b650' then 'MSI B650 Tomahawk Board'
  else name
end,
description = case slug
  when 'pulse-board-b550' then 'Mainstream Board für Gaming.'
  when 'pulse-board-x570' then 'Creator Board mit mehr Slots.'
  when 'nova-board-b760' then 'Stabiles Board für Office Builds.'
  when 'nova-board-z790' then 'High End Board für OC.'
  when 'orbit-board-itx' then 'Mini ITX für kompakte Builds.'
  when 'orbit-board-atx' then 'ATX Board mit viel Platz.'
  when 'zen-board-a520' then 'Budget Board für Einsteiger.'
  when 'zen-board-b650' then 'Modernes Board für neue CPUs.'
  else description
end,
image_url = 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80'
where slug in (
  'pulse-board-b550','pulse-board-x570','nova-board-b760','nova-board-z790',
  'orbit-board-itx','orbit-board-atx','zen-board-a520','zen-board-b650'
);

update products
set name = case slug
  when 'swift-ssd-500gb' then 'Samsung 970 EVO Plus SSD 500GB'
  when 'swift-ssd-1tb' then 'Samsung 990 PRO SSD 1TB'
  when 'swift-ssd-2tb' then 'Samsung 990 PRO SSD 2TB'
  when 'drift-ssd-500gb' then 'Crucial P3 SSD 500GB'
  when 'drift-ssd-1tb' then 'Crucial P3 SSD 1TB'
  when 'drift-ssd-2tb' then 'WD Black SN770 SSD 2TB'
  when 'vault-ssd-4tb' then 'Samsung 990 PRO SSD 4TB'
  else name
end,
description = case slug
  when 'swift-ssd-500gb' then 'Schnelle NVMe für OS.'
  when 'swift-ssd-1tb' then 'Genug Platz für Games.'
  when 'swift-ssd-2tb' then 'Creator Storage für Projekte.'
  when 'drift-ssd-500gb' then 'Budget NVMe für Einsteiger.'
  when 'drift-ssd-1tb' then 'Gutes Preis Leistungs Verhältnis.'
  when 'drift-ssd-2tb' then 'Mehr Platz für Creator.'
  when 'vault-ssd-4tb' then 'High Capacity für Workstations.'
  else description
end,
image_url = 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=900&q=80'
where slug in (
  'swift-ssd-500gb','swift-ssd-1tb','swift-ssd-2tb',
  'drift-ssd-500gb','drift-ssd-1tb','drift-ssd-2tb','vault-ssd-4tb'
);

update products
set name = case
  when slug ilike '%air%' then 'Druckluftspray 400ml'
  when slug ilike '%iso%' then 'Isopropanol 99% 500ml'
  when slug ilike '%wipe%' then 'Display Wipes 50 Stück'
  when slug ilike '%brush%' then 'ESD Pinsel Set'
  when slug ilike '%cloth%' then 'Mikrofaser Tuch Set'
  when slug ilike '%gel%' then 'Reinigungsgel für Tastaturen'
  else name
end,
description = case
  when slug ilike '%air%' then 'Druckluft zur staubfreien Reinigung.'
  when slug ilike '%iso%' then 'Isopropanol für Elektronik und Kontakte.'
  when slug ilike '%wipe%' then 'Für Displays und Oberflächen.'
  when slug ilike '%brush%' then 'Pinsel für enge Stellen und Ports.'
  when slug ilike '%cloth%' then 'Sanftes Tuch für Monitore.'
  when slug ilike '%gel%' then 'Gel für Keyboard Reinigung.'
  else description
end,
image_url = case
  when slug ilike '%air%' then 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80'
  when slug ilike '%iso%' then 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80'
  when slug ilike '%brush%' then 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80'
  when slug ilike '%cloth%' then 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80'
  else 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=80'
end
where category_id = (select id from categories where slug = 'cleaning');

-- Set specs per product type
update products
set specs = case
  when name ilike '%GPU%' then jsonb_build_object(
    'vram_gb', case
      when slug like '%-650' then '8'
      when slug like '%-660' then '10'
      when slug like '%-670' then '12'
      when slug like '%-700' then '8'
      when slug like '%-720' then '10'
      when slug like '%-740' then '12'
      when slug like '%-760' then '12'
      when slug like '%-770' then '12'
      when slug like '%-780' then '16'
      when slug like '%-800' then '16'
      when slug like '%-820' then '20'
      when slug like '%-840' then '24'
      when slug like '%-900' then '20'
      when slug like '%-910' then '20'
      when slug like '%-920' then '24'
      else '12'
    end,
    'boost_mhz', case
      when slug like '%-650' then '2350'
      when slug like '%-660' then '2450'
      when slug like '%-670' then '2550'
      when slug like '%-700' then '2300'
      when slug like '%-720' then '2450'
      when slug like '%-740' then '2550'
      when slug like '%-760' then '2600'
      when slug like '%-770' then '2650'
      when slug like '%-780' then '2700'
      when slug like '%-800' then '2750'
      when slug like '%-820' then '2800'
      when slug like '%-840' then '2850'
      when slug like '%-900' then '2900'
      when slug like '%-910' then '2950'
      when slug like '%-920' then '3000'
      else '2600'
    end,
    'tdp_w', case
      when slug like '%-650' then '165'
      when slug like '%-660' then '175'
      when slug like '%-670' then '190'
      when slug like '%-700' then '150'
      when slug like '%-720' then '180'
      when slug like '%-740' then '200'
      when slug like '%-760' then '220'
      when slug like '%-770' then '230'
      when slug like '%-780' then '260'
      when slug like '%-800' then '285'
      when slug like '%-820' then '300'
      when slug like '%-840' then '320'
      when slug like '%-900' then '350'
      when slug like '%-910' then '370'
      when slug like '%-920' then '390'
      else '220'
    end
  )
  when name ilike '%CPU%' then jsonb_build_object(
    'cores', case
      when slug like '%-4%' then '4'
      when slug like '%-5%' then '6'
      when slug like '%-6%' then '6'
      when slug like '%-7%' then '8'
      when slug like '%-8%' then '8'
      when slug like '%-9%' then '12'
      when slug like '%-10%' then '10'
      when slug like '%-11%' then '16'
      when slug like '%-12%' then '12'
      else '8'
    end,
    'threads', case
      when slug like '%-4%' then '8'
      when slug like '%-5%' then '12'
      when slug like '%-6%' then '12'
      when slug like '%-7%' then '16'
      when slug like '%-8%' then '16'
      when slug like '%-9%' then '24'
      when slug like '%-10%' then '20'
      when slug like '%-11%' then '32'
      when slug like '%-12%' then '24'
      else '16'
    end,
    'boost_ghz', case
      when slug like '%-4%' then '4.4'
      when slug like '%-5%' then '4.8'
      when slug like '%-6%' then '4.9'
      when slug like '%-7%' then '5.0'
      when slug like '%-8%' then '5.1'
      when slug like '%-9%' then '5.2'
      when slug like '%-10%' then '5.3'
      when slug like '%-11%' then '5.4'
      when slug like '%-12%' then '5.5'
      else '5.0'
    end,
    'tdp_w', case
      when slug like '%-4%' then '65'
      when slug like '%-5%' then '65'
      when slug like '%-6%' then '95'
      when slug like '%-7%' then '105'
      when slug like '%-8%' then '105'
      when slug like '%-9%' then '120'
      when slug like '%-10%' then '125'
      when slug like '%-11%' then '140'
      when slug like '%-12%' then '125'
      else '95'
    end
  )
  when name ilike '%RAM%' then jsonb_build_object(
    'capacity_gb', regexp_replace(slug, '\\D', '', 'g'),
    'speed_mhz', case
      when name ilike 'Pulse%' then '3600'
      when name ilike 'Spark%' then '6000'
      when name ilike 'Orbit%' then '5600'
      when name ilike 'Wave%' then '3200'
      else '5200'
    end,
    'type', 'DDR5'
  )
  when name ilike '%SSD%' then jsonb_build_object(
    'capacity', case
      when name ilike '%500GB%' then '500GB'
      when name ilike '%1TB%' then '1TB'
      when name ilike '%2TB%' then '2TB'
      when name ilike '%4TB%' then '4TB'
      else '1TB'
    end,
    'interface', 'NVMe PCIe 4.0'
  )
  when name ilike '%PSU%' then jsonb_build_object(
    'wattage', regexp_replace(name, '\\D', '', 'g'),
    'efficiency', case
      when name ilike '%Pulse%' then '80+ Gold'
      else '80+ Bronze'
    end
  )
  when name ilike '%Cooler%' or name ilike '%AIO%' then jsonb_build_object(
    'type', case when name ilike '%AIO%' then 'AIO' else 'Air' end,
    'size_mm', case
      when name ilike '%240%' then '240'
      when name ilike '%280%' then '280'
      when name ilike '%360%' then '360'
      when name ilike '%420%' then '420'
      else '120'
    end
  )
  when name ilike '%Case%' then jsonb_build_object(
    'form_factor', case
      when name ilike '%Mini%' then 'Mini'
      else 'Mid'
    end,
    'panel', case when name ilike '%Glass%' then 'Tempered Glass' else 'Mesh' end
  )
  when category_id = (select id from categories where slug = 'cleaning') then jsonb_build_object(
    'type', case
      when name ilike '%Air%' then 'Druckluft'
      when name ilike '%Iso%' then 'Isopropanol'
      when name ilike '%Wipe%' then 'Wipes'
      when name ilike '%Brush%' then 'Pinsel'
      else 'Reinigung'
    end
  )
  else specs
end;


-- Update image_url with provided product images
update products
set image_url = case
  when slug = 'aero-case-elite' then 'https://www.cyberport.de/pc-und-zubehoer/komponenten/gehaeuse/gehaeuse-midi-tower/nzxt/pdp/2a42-01v/nzxt-h7-flow-black-2024-midi-tower-atx-gaming-gehaeuse-schwarz-mit-glasfenster.html?APID=639&adgroup=144912758357&campaign=19461371995&gad_campaignid=19461371995&gad_source=1&gclid=Cj0KCQiApfjKBhC0ARIsAMiR_ItlAWulvDxDK0PpPz-hiaVCc_Gio_GQbEHcEbpbkjYeJYfvounEn2waAoOIEALw_wcB&prodid=2A42-01V'
  when slug = 'aeroflow-gpu-760' then 'https://www.notebooksbilliger.de/komp+gigabyte+geforce+rtx+5060+windforce+max+oc+8g+902291?nbbct=4004_idealo'
  when slug = 'aeroflow-gpu-770' then 'https://www.notebooksbilliger.de/palit+geforce+rtx+5070+infinity+3+881714?nbbct=6002&adid=&targetid=&device=c&cid=21319422143&agid=&pid=881714&kw=&kwmt=&kat1id=&kat2id=&gad_source=1&gad_campaignid=21319422209&gclid=Cj0KCQiApfjKBhC0ARIsAMiR_IvM1GA1ZidHHRa7KoEA9G-gLjjiq2y5zhOjXCdOJVICEi8IQoOclC8aAhxSEALw_wcB'
  when slug = 'aeroflow-gpu-780' then 'https://www.notebooksbilliger.de/gigabyte+geforce+rtx+5080+aero+oc+sff+16g+876604'
  when slug = 'air-duster-pro-xl' then 'https://www.proshop.de/Gehaeusezubehoer/DUTZO-Air-Duster-Pro-3-speed/3117672?utm_source=google&utm_medium=cpc&utm_campaign=searchengine&gad_source=1&gad_campaignid=21874506657&gclid=Cj0KCQiApfjKBhC0ARIsAMiR_Itn1RcbIcPye7qyQHdqYdSP3K2jPeFP59XF114lyPpnC_qTIyW_bSEaAjRdEALw_wcB'
  when slug = 'antidust-case-spray' then 'https://www.reichelt.de/de/de/shop/produkt/druckluftspray_dust_clean_pb_400_ml-287893?PROVID=2788&gad_source=1&gad_campaignid=18347782207&gclid=Cj0KCQiApfjKBhC0ARIsAMiR_Isfbd7JOMS-kbjwur1B_wbQMtrYw1Vfek4mYSL187wsK3AaoJPIDQoaAtSbEALw_wcB'
  when slug = 'antistatic-spray' then 'https://www.reichelt.de/de/de/shop/produkt/antistatikspray_antistatik_100_200_ml-326605?PROVID=2788&gad_source=1&gad_campaignid=18347782207&gclid=Cj0KCQiApfjKBhC0ARIsAMiR_IuTqCWqSAZhEMlHR2IYGcPF6cL4Tvuy3RzIFxAADeYrXSXPu6uJWsYaAsQlEALw_wcB'
  when slug = 'aurora-gaming-x' then '/products/systems/pc_gaming.png'
  when slug = 'breeze-cooler-120' then 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREUhAcDOqHFnzLqAhI1onV3jZ4Kq1VAKJd3g&s'
  when slug = 'breeze-cooler-140' then 'https://www.pcstudio.in/wp-content/uploads/2025/01/Corsair-A115-Twin-Tower-Air-Cpu-Cooler-1-1.webp'
  when slug = 'brush-ultra' then 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCiGSpfT-XcZb_ClFisbWgFaoci0erGbk4wg&s'
  when slug = 'bubble-case-airflow' then 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjt74BfwlKVueU-a0Q8gxP7_7Ukp8S_9viEQ&s'
  when slug = 'bubble-case-edge' then 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2RVp1nK006PBu08F7T6qwo3hH4zJIMA_w8Q&s'
  when slug = 'bubble-case-flow' then 'https://aerocool.io/wp-content/uploads/2025/08/aerocool_p500a_product-image_w.png'
  when slug = 'bubble-case-glass' then 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd_UZwcifwiBcMRp6IgtONXHzhtuBiPv8C3g&s'
  when slug = 'bubble-case-lite' then 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUgcSZbFKS3aU8TN_CM1X6c8_rUDMQWH6IdA&s'
  when slug = 'bubble-case-mini' then 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS87GNBFdefdBah-CMy3hd-oreSlK-s4yWOvg&s'
  when slug = 'bubble-case-neo' then 'data:image/jpeg;base64'
  when slug = 'bubble-case-pro' then 'data:image/jpeg;base64'
  when slug = 'bubble-case-studio' then 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBGkeRv7WllQmpHc7v4hDNYBqMayQGjxO8WA&s'
  when slug = 'bubble-case-vault' then 'data:image/jpeg;base64'
  when slug = 'cable-ties-pack' then 'data:image/jpeg;base64'
  when slug = 'cableclean-kit' then 'data:image/jpeg;base64'
  when slug = 'case-brush-pro' then 'data:image/jpeg;base64'
  when slug = 'casefoam-cleaner' then 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRMVsMAII-tnyamPGEc7D8wWOxzqPLxU0Qkwi8PrB77jsBuyz_yCj3rWX80iNQSNL-EytUxUsFZ7qbJ8_xnk1SzNIBhld2HE0s1l2zEntxQk5PZD3FeSawa6dEs2--7W8YymxcnAgc&usqp=CAc'
  when slug = 'coolwave-fan-kit' then 'data:image/jpeg;base64'
  when slug = 'core-psu-500w' then 'data:image/jpeg;base64'
  when slug = 'core-psu-600w' then 'data:image/jpeg;base64'
  when slug = 'core-psu-700w' then 'data:image/jpeg;base64'
  when slug = 'core-psu-900w' then 'data:image/jpeg;base64'
  when slug = 'coreburst-cpu-10x' then 'data:image/jpeg;base64'
  when slug = 'coreburst-cpu-12x' then 'data:image/jpeg;base64'
  when slug = 'creator-studio-z' then '/products/systems/pc_creator.png'
  when slug = 'cryoclean-air-blast' then 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80'
  when slug = 'cryoclean-air-mini' then 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80'
  when slug = 'cryoclean-air-pro' then 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80'
  when slug = 'drift-ssd-1tb' then 'data:image/jpeg;base64'
  when slug = 'drift-ssd-2tb' then 'data:image/jpeg;base64'
  when slug = 'drift-ssd-500gb' then 'data:image/jpeg;base64'
  when slug = 'dustguard-blower' then 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTneWpIqiDXiT5vWt4dOgwy232x7DJl3zp81A&s'
  when slug = 'dustguard-filter-pack' then 'https://m.media-amazon.com/images/I/81MyxyS2CyL._AC_UF894'
  when slug = 'electrosafe-gloves' then 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSmmnt-ogEAcc5geQ8sDJmG_aD4-AibfAeVXzt0d6umvWol5QYBqojBbKxd5JwfLzIDoP9YrbRBS93UFPqwW90wiTJtrsHnguS8O9b7Enzvbh0dili-17s2pCtW5-hlBEv2-jaEt0w&usqp=CAc'
  when slug = 'fluxcore-cpu-11x' then 'data:image/jpeg;base64'
  when slug = 'fluxcore-cpu-6x' then 'data:image/jpeg;base64'
  when slug = 'fluxcore-cpu-8x' then 'data:image/jpeg;base64'
  when slug = 'fluxcore-cpu-9x' then 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRryk3jjm90FlWcBNpfWih3_QgRrrH8QXvKaQYJo9Ee2mTQO32JvOPtWzHlednEtKybrE2zxEr5KmDUTiAs95cDalgvhcu1m8eU0bAdd4vu02AsgMNFdsq8k9zfOfmWgL_8Kb40WEw&usqp=CAc'
  when slug = 'glacier-aio-240' then 'data:image/jpeg;base64'
  when slug = 'glacier-aio-280' then 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQxF15ie1YV_zKqVZhxpfLzrChLwWIvvQgAJt43d4jGsIwE-mUlRSPtGHPzGuS4LoUHRA4wx_SRu2zzJYmwkPtyJJNzBq-fJj5OaAm91Pdt_xwgRPccGfUBc_5b&usqp=CAc'
  when slug = 'glacier-aio-360' then 'data:image/jpeg;base64'
  when slug = 'glacier-aio-420' then 'data:image/jpeg;base64'
  when slug = 'isopropanol-500ml' then 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcT0XVZxbWMBBqHFhNApkB_xOzqYUtI0Tvnn6C6JKgr3qbVP0kn7utBRP_x71qZA87HAssvORt1X77pwnqPpq2B1gOIT11DyoqIiUFkS5DrkHUJXPCM2ZR0N&usqp=CAc'
  when slug = 'keycap-cleaner' then 'data:image/webp;base64'
  when slug = 'lumen-cpu-10' then 'data:image/jpeg;base64'
  when slug = 'lumen-cpu-12' then 'data:image/jpeg;base64'
  when slug = 'nova-board-b760' then 'data:image/jpeg;base64'
  when slug = 'nova-board-z790' then 'data:image/jpeg;base64'
  when slug = 'nova-gpu-750' then 'data:image/jpeg;base64'
  when slug = 'nova-gpu-850' then 'data:image/jpeg;base64'
  when slug = 'office-silent-s' then '/products/systems/pc_office.png'
  when slug = 'orbit-board-atx' then 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTuMicoEFhi7xkgGUGMTXFVDyoCLTDuLyuw4fHiEx1uosRdJZ66ZNgb4_PzNx2iW4BjzC50LXbVqyzKcBlcda0MFUmPdHawvsdSMBxPl9mkgDPVjmKvR_oWOgAQ0w&usqp=CAc'
  when slug = 'orbit-board-itx' then 'data:image/webp;base64'
  when slug = 'orbit-case-xl' then 'data:image/webp;base64'
  when slug = 'orbit-gpu-900' then 'data:image/jpeg;base64'
  when slug = 'orbit-gpu-910' then 'data:image/webp;base64'
  when slug = 'orbit-gpu-920' then 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT6RGqKTCC4ZfAHpJk_Lg9eQeSub9bbtjdzWHsVhsDx3QAw6Bm2Jn14apvf4f-VG0Y5w57gOjsJwnavRsPc-vwWuBYZpl0FwADHGlZEDrlHbCmIcB16812rrKE2Jw&usqp=CAc'
  when slug = 'orbit-ram-16gb' then 'data:image/jpeg;base64'
  when slug = 'orbit-ram-32gb' then 'data:image/jpeg;base64'
  when slug = 'orbit-ram-64gb' then 'data:image/jpeg;base64'
  when slug = 'pulse-board-b550' then 'data:image/jpeg;base64'
  when slug = 'pulse-board-x570' then 'data:image/jpeg;base64'
  when slug = 'pulse-psu-550w' then 'data:image/jpeg;base64'
  when slug = 'pulse-psu-650w' then 'data:image/jpeg;base64'
  when slug = 'pulse-psu-750w' then 'data:image/webp;base64'
  when slug = 'pulse-psu-850w' then 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRlFl5xf2TSb2LhPAevvjQIsnJryDqzuDa9Z8td0W17dOvkcQFAnj2ualXM6-woXjDTnSQUIi4VSTxGia5BLSajhQIv2QkxUIp19QJhNcdVl08tMmIE5DvI6Q_k6Q&usqp=CAc'
  when slug = 'pulse-ram-128gb' then 'data:image/jpeg;base64'
  when slug = 'pulse-ram-16gb' then 'data:image/jpeg;base64'
  when slug = 'pulse-ram-32gb' then 'data:image/jpeg;base64'
  when slug = 'pulse-ram-64gb' then 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTD8Q2P3q4TQ0e6GNor9npfzqK8Cb4xM2SWIObmxTlOwbbVZB22e-7IOnlFvRYJuGyAIqrOkFsMQadx2DisFlzqrXbPF3rgYlpauEw9RhvhHGu_4hvRZuPfLDVrxQ&usqp=CAc'
  when slug = 'pulse-ram-96gb' then 'data:image/jpeg;base64'
  when slug = 'shield-psu-1000w' then 'data:image/jpeg;base64'
  when slug = 'spark-ssd-2tb' then 'data:image/jpeg;base64'
  when slug = 'spark-ssd-4tb' then 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTNsTTNTJ7rHN-lHfCkt1I03II0oRz-uT0gbu80rum7EtnMkWoD1jIviLsqHozpvTTld9Q8ahEJsva0wGAoyStSNGJRU_W869Jp9lGGzrolQBAaDGbVGJbC-YDzNP84hoLDJ3doi7g&usqp=CAc'
  when slug = 'thermal-paste-kit' then 'data:image/webp;base64'
  when slug = 'thermalclean-applicator' then 'data:image/jpeg;base64'
  when slug = 'thermalclean-paste-remover' then 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQE7wjncA52TdfSgZgk4y2hXqyQ1wTetrmGy40Yz7oLyt37EowYSz4wRjaaFmGhY9wZrPGSbBGgfmD1xGX8fueLlNl2JkCHmBwretGcjXzwhPPxE1oMIjaTN7kPVHfe&usqp=CAc'
  when slug = 'toolclean-kit' then 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTjSUobp9om_MqguUWVy3p1e-YP4abiypmb3yV26AvPOvPD_Z1hP3lpfbtAoJmu1WvVWfoJm_vL9_drE6C9D_phS72W4HENcGQ13ardPQdvyJQf2hxO3hXT9GZPM6gfmaCdzcsUttN7&usqp=CAc'
  when slug = 'vector-gpu-650' then 'data:image/jpeg;base64'
  when slug = 'vector-gpu-660' then 'data:image/jpeg;base64'
  when slug = 'vector-gpu-670' then 'data:image/jpeg;base64'
  when slug = 'vertex-gpu-680' then 'data:image/jpeg;base64'
  when slug = 'vertex-gpu-790' then 'data:image/jpeg;base64'
  when slug = 'wave-ram-16gb' then 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSUDntnswwO0Zv_mpqrYt45k5IEf83v8IFajFaDOS0xfhke-f17ChHPJTBpysi7r5wIWMy_RHguUB1eKOw4KvJ2PCzmr6p_PBZwVShtMqaHclfKi1IcfWculjWw&usqp=CAc'
  when slug = 'wave-ram-32gb' then 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSUDntnswwO0Zv_mpqrYt45k5IEf83v8IFajFaDOS0xfhke-f17ChHPJTBpysi7r5wIWMy_RHguUB1eKOw4KvJ2PCzmr6p_PBZwVShtMqaHclfKi1IcfWculjWw&usqp=CAc'
  when slug = 'wave-ram-64gb' then 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSUDntnswwO0Zv_mpqrYt45k5IEf83v8IFajFaDOS0xfhke-f17ChHPJTBpysi7r5wIWMy_RHguUB1eKOw4KvJ2PCzmr6p_PBZwVShtMqaHclfKi1IcfWculjWw&usqp=CAc'
  when slug = 'zenboard-x870' then 'data:image/jpeg;base64'
  else image_url
end;

-- Final image override for RAM + AMD GPUs
-- Replace the two URLs below with your final hosted image URLs if needed.
update products
set image_url = '/products/components/ram.png'
where name ilike '%RAM%';

update products
set image_url = '/products/components/amd_radeon_gpu.png'
where name ilike '%Radeon%';

update products
set image_url = '/products/components/intel_chip.png'
where name ilike '%Intel Core%';

update products
set image_url = '/products/components/m2_ssd.png'
where name ilike '%SSD%';

update products
set image_url = '/products/components/mainboard.png'
where name ilike '%Board%';

update products
set image_url = '/products/components/nvidia_gpu.png'
where name ilike '%GeForce%';

update products
set image_url = '/products/components/netzteil.png'
where name ilike '%PSU%';

update products
set image_url = '/products/components/luftkuehler.png'
where name ilike '%Cooler%';

update products
set image_url = '/products/components/wasserkuehlung.png'
where name ilike '%AIO%';

update products
set image_url = '/products/components/amd_cpu.png'
where name ilike '%AMD Ryzen%';

update products
set image_url = case
  when slug in ('aero-case-elite', 'bubble-case-airflow', 'bubble-case-lite', 'bubble-case-neo') then '/products/components/case-1.png'
  when slug in ('bubble-case-glass', 'bubble-case-mini', 'bubble-case-flow', 'bubble-case-vault', 'orbit-case-xl') then '/products/components/case-2.png'
  else '/products/components/case-3.png'
end
where category_id = (select id from categories where slug = 'components')
  and name ilike '%Case%';


-- Final image override for cleaning products (local assets)
update products
set image_url = '/products/cleaning/druck_reini.png'
where slug in ('cryoclean-air-blast', 'cryoclean-air-pro', 'cryoclean-air-mini', 'air-duster-pro-xl', 'dustguard-blower', 'cleanair-station');

update products
set image_url = '/products/cleaning/iso_reini.png'
where slug in ('pureiso-99', 'pureiso-70', 'isopropanol-500ml');

update products
set image_url = '/products/cleaning/pinsel_reini.png'
where slug in ('staticsafe-brush-set', 'case-brush-pro', 'keyfresh-brush', 'brush-ultra');

update products
set image_url = '/products/cleaning/mikrotuch_reini.png'
where slug in ('pureiso-wipes', 'screensafe-wipes', 'screensafe-cloth-pack', 'microfiber-duo-pack', 'staticsafe-cloth');

update products
set image_url = '/products/cleaning/toolclean_reini.png'
where slug in ('toolclean-kit', 'travel-clean-kit');

update products
set image_url = '/products/cleaning/handschu_reini.png'
where slug in ('electrosafe-gloves');

update products
set image_url = '/products/cleaning/sprueh_reini.png'
where slug in ('antidust-case-spray');

-- remove placeholder/empty image values
update products
set image_url = null
where trim(coalesce(image_url, '')) = '' or image_url like 'data:image%';


-- Remove deprecated cleaning products from catalog
delete from products
where slug in (
  'cableclean-kit',
  'casefoam-cleaner',
  'thermalclean-applicator',
  'dustguard-filter-pack',
  'dustguard-vacuum-mini',
  'thermalclean-paste-remover',
  'dust-seal-strips',
  'cable-ties-pack',
  'fan-bearing-oil',
  'portcover-kit',
  'port-dust-caps',
  'thermal-paste-kit',
  'antistatic-spray',
  'screensafe-wipes',
  'keycap-cleaner',
  'keyfresh-gel',
  'screensafe-cleaner',
  'fanclean-kit',
  'portclean-sticks',
);


