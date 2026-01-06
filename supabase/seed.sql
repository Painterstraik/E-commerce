insert into categories (name, slug, type) values
  ('PC Komponenten', 'components', 'components'),
  ('Reinigung', 'cleaning', 'cleaning'),
  ('PC Systeme', 'systems', 'components')
on conflict (slug) do nothing;

-- PC systems (slider configs)
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('Aurora Gaming X', 'aurora-gaming-x', 'RTX 4070 + Ryzen 7 7800X3D, 32GB DDR5.', 1799.00, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80', (select id from categories where slug = 'systems'), 8),
  ('Creator Studio Z', 'creator-studio-z', 'RTX 4080 + Ryzen 9 7900X, 64GB DDR5.', 2399.00, 'https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=900&q=80', (select id from categories where slug = 'systems'), 6),
  ('Office Silent S', 'office-silent-s', 'Leise Office Konfiguration fuer Alltag und Home Office.', 899.00, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80', (select id from categories where slug = 'systems'), 12)
on conflict (slug) do nothing;

-- Additional components with images
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('Vertex GPU 680', 'vertex-gpu-680', 'Midrange GPU fuer 1440p Gaming.', 369.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 14),
  ('Vertex GPU 790', 'vertex-gpu-790', 'High FPS GPU fuer kompetitives Gaming.', 589.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 9),
  ('CoreBurst CPU 10X', 'coreburst-cpu-10x', '10 Kerne fuer Creator und Gaming.', 349.00, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 10),
  ('CoreBurst CPU 12X', 'coreburst-cpu-12x', '12 Kerne fuer Render Jobs.', 429.00, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 8),
  ('Pulse RAM 128GB', 'pulse-ram-128gb', '4x32GB DDR5 fuer Workstations.', 339.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 6),
  ('Glacier AIO 420', 'glacier-aio-420', 'High-End AIO fuer Overclocking.', 189.00, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 5),
  ('Shield PSU 1000W', 'shield-psu-1000w', '1000W Netzteil fuer High-End Builds.', 189.00, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 7),
  ('Aero Case Elite', 'aero-case-elite', 'Premium Airflow Case mit Glas.', 159.00, 'https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 6)
on conflict (slug) do nothing;

-- Additional cleaning products with images
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('MicroFiber Duo Pack', 'microfiber-duo-pack', 'Zwei Mikrofasertuecher fuer Displays.', 6.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 65),
  ('Case Brush Pro', 'case-brush-pro', 'Detailbuerste fuer enge Stellen.', 4.20, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 80),
  ('AntiStatic Spray', 'antistatic-spray', 'Schutz gegen statische Aufladung.', 7.90, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 45),
  ('Port Dust Caps', 'port-dust-caps', 'Staubschutz fuer USB und Audio.', 5.90, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 50),
  ('CleanAir Station', 'cleanair-station', 'Druckluft Station fuer Werkstatt.', 29.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 18),
  ('Thermal Paste Kit', 'thermal-paste-kit', 'Waermeleitpaste + Spatel Set.', 9.90, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 32)
on conflict (slug) do nothing;

-- More components
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('Nova GPU 750', 'nova-gpu-750', 'Leistungsstarke GPU fuer 1440p.', 479.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 11),
  ('Nova GPU 850', 'nova-gpu-850', 'High-End GPU fuer 4K Gaming.', 799.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 7),
  ('ZenBoard X870', 'zenboard-x870', 'Mainboard mit PCIe 5.0 Support.', 249.00, 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 9),
  ('Spark SSD 2TB', 'spark-ssd-2tb', 'Schnelle NVMe fuer Games.', 159.00, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 13),
  ('Spark SSD 4TB', 'spark-ssd-4tb', 'High Capacity fuer Creator.', 299.00, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 5),
  ('Pulse RAM 96GB', 'pulse-ram-96gb', '3x32GB DDR5 fuer Workstations.', 279.00, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 6),
  ('Orbit Case XL', 'orbit-case-xl', 'Grosses Case fuer Wasserkuehlung.', 189.00, 'https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 4),
  ('CoolWave Fan Kit', 'coolwave-fan-kit', 'RGB Luefter Set 3x120mm.', 39.00, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80', (select id from categories where slug = 'components'), 20)
on conflict (slug) do nothing;

-- More cleaning products
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('ScreenSafe Cloth Pack', 'screensafe-cloth-pack', '3x Mikrofasertuch fuer Displays.', 7.50, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 70),
  ('DustGuard Blower', 'dustguard-blower', 'Handblower fuer staubfreie PCs.', 11.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 55),
  ('Isopropanol 500ml', 'isopropanol-500ml', 'Isopropanol fuer Elektronik.', 8.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 60),
  ('AntiDust Case Spray', 'antidust-case-spray', 'Anti-Staub Spray fuer Gehaeuse.', 6.90, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 45),
  ('ToolClean Kit', 'toolclean-kit', 'Reinigungsset mit Pinseln und Sticks.', 9.90, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 40),
  ('Keycap Cleaner', 'keycap-cleaner', 'Cleaner fuer Tastenkappen.', 5.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 65),
  ('Fan Blade Wipes', 'fan-blade-wipes', 'Wipes fuer Luefterblaetter.', 4.90, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 58)
on conflict (slug) do nothing;

-- GPUs (15)
insert into products (name, slug, description, price, category_id, stock) values
  ('AeroFlow GPU 760', 'aeroflow-gpu-760', 'Leise 1080p GPU fuer solide Frames.', 329.00, (select id from categories where slug = 'components'), 18),
  ('AeroFlow GPU 770', 'aeroflow-gpu-770', '1440p Performance mit effizientem Kuehler.', 469.00, (select id from categories where slug = 'components'), 12),
  ('AeroFlow GPU 780', 'aeroflow-gpu-780', 'High FPS fuer kompetitives Gaming.', 599.00, (select id from categories where slug = 'components'), 9),
  ('Photon GPU 700', 'photon-gpu-700', 'Einsteiger GPU fuer eSports.', 249.00, (select id from categories where slug = 'components'), 22),
  ('Photon GPU 720', 'photon-gpu-720', 'Stabile Leistung fuer Creator Light.', 359.00, (select id from categories where slug = 'components'), 16),
  ('Photon GPU 740', 'photon-gpu-740', 'Guter Mix aus Preis und Power.', 419.00, (select id from categories where slug = 'components'), 14),
  ('Nebula GPU 800', 'nebula-gpu-800', '4K Einstieg mit viel VRAM.', 699.00, (select id from categories where slug = 'components'), 6),
  ('Nebula GPU 820', 'nebula-gpu-820', 'Creator Fokus fuer Render Jobs.', 799.00, (select id from categories where slug = 'components'), 5),
  ('Nebula GPU 840', 'nebula-gpu-840', 'Maximale Leistung fuer Workstations.', 949.00, (select id from categories where slug = 'components'), 4),
  ('Vector GPU 650', 'vector-gpu-650', 'Effiziente Budget GPU.', 219.00, (select id from categories where slug = 'components'), 20),
  ('Vector GPU 660', 'vector-gpu-660', 'Upgrade fuer 1080p Ultra.', 279.00, (select id from categories where slug = 'components'), 19),
  ('Vector GPU 670', 'vector-gpu-670', 'Solide Karte fuer Streaming.', 339.00, (select id from categories where slug = 'components'), 15),
  ('Orbit GPU 900', 'orbit-gpu-900', 'Enthusiast GPU fuer Benchmarking.', 1099.00, (select id from categories where slug = 'components'), 3),
  ('Orbit GPU 910', 'orbit-gpu-910', 'Silent Edition mit dicker Kuehlung.', 1199.00, (select id from categories where slug = 'components'), 2),
  ('Orbit GPU 920', 'orbit-gpu-920', 'Creator Ultra mit 24GB VRAM.', 1399.00, (select id from categories where slug = 'components'), 2)
on conflict (slug) do nothing;

-- CPUs (12)
insert into products (name, slug, description, price, category_id, stock) values
  ('FluxCore CPU 6X', 'fluxcore-cpu-6x', '6 Kerne fuer Allround Builds.', 179.00, (select id from categories where slug = 'components'), 24),
  ('FluxCore CPU 8X', 'fluxcore-cpu-8x', '8 Kerne fuer Gaming und Streaming.', 239.00, (select id from categories where slug = 'components'), 20),
  ('FluxCore CPU 9X', 'fluxcore-cpu-9x', '12 Kerne fuer Creator Workflows.', 389.00, (select id from categories where slug = 'components'), 12),
  ('FluxCore CPU 11X', 'fluxcore-cpu-11x', '16 Kerne fuer Multitasking.', 499.00, (select id from categories where slug = 'components'), 8),
  ('ZenPulse CPU 5', 'zenpulse-cpu-5', 'Effizient fuer Office Builds.', 149.00, (select id from categories where slug = 'components'), 30),
  ('ZenPulse CPU 7', 'zenpulse-cpu-7', 'Gaming Fokus mit hohem Takt.', 269.00, (select id from categories where slug = 'components'), 16),
  ('ZenPulse CPU 9', 'zenpulse-cpu-9', 'Creator Fokus mit viel Cache.', 429.00, (select id from categories where slug = 'components'), 10),
  ('Nova CPU 4', 'nova-cpu-4', 'Budget CPU fuer leise Systeme.', 109.00, (select id from categories where slug = 'components'), 35),
  ('Nova CPU 6', 'nova-cpu-6', 'Starker Einstieg fuer Casual Gaming.', 159.00, (select id from categories where slug = 'components'), 28),
  ('Nova CPU 8', 'nova-cpu-8', 'Mehr Kerne fuer Creator Lite.', 219.00, (select id from categories where slug = 'components'), 18),
  ('Lumen CPU 10', 'lumen-cpu-10', '10 Kerne fuer Workstation Light.', 329.00, (select id from categories where slug = 'components'), 14),
  ('Lumen CPU 12', 'lumen-cpu-12', '12 Kerne fuer Render und Encode.', 389.00, (select id from categories where slug = 'components'), 11)
on conflict (slug) do nothing;

-- RAM (12)
insert into products (name, slug, description, price, category_id, stock) values
  ('Pulse RAM 16GB', 'pulse-ram-16gb', '2x8GB DDR4 3200 fuer Mainstream.', 59.00, (select id from categories where slug = 'components'), 40),
  ('Pulse RAM 32GB', 'pulse-ram-32gb', '2x16GB DDR4 3600 fuer Creator.', 99.00, (select id from categories where slug = 'components'), 32),
  ('Pulse RAM 64GB', 'pulse-ram-64gb', '2x32GB DDR4 fuer Workstations.', 189.00, (select id from categories where slug = 'components'), 16),
  ('Spark RAM 16GB', 'spark-ram-16gb', 'Low Profile fuer Small Form Factor.', 65.00, (select id from categories where slug = 'components'), 22),
  ('Spark RAM 32GB', 'spark-ram-32gb', 'Schnelle Timings fuer Gaming.', 115.00, (select id from categories where slug = 'components'), 18),
  ('Spark RAM 64GB', 'spark-ram-64gb', 'Creator RAM fuer 4K Workflows.', 210.00, (select id from categories where slug = 'components'), 10),
  ('Orbit RAM 16GB', 'orbit-ram-16gb', 'RGB Kit mit niedriger Spannung.', 79.00, (select id from categories where slug = 'components'), 26),
  ('Orbit RAM 32GB', 'orbit-ram-32gb', 'RGB Kit fuer Enthusiasten.', 129.00, (select id from categories where slug = 'components'), 20),
  ('Orbit RAM 64GB', 'orbit-ram-64gb', 'RGB Kit fuer Creator Pro.', 239.00, (select id from categories where slug = 'components'), 8),
  ('Wave RAM 16GB', 'wave-ram-16gb', 'Einsteiger Kit fuer Office.', 49.00, (select id from categories where slug = 'components'), 38),
  ('Wave RAM 32GB', 'wave-ram-32gb', 'Budget Kit fuer Gaming.', 89.00, (select id from categories where slug = 'components'), 24),
  ('Wave RAM 64GB', 'wave-ram-64gb', 'Budget Kit fuer Creator.', 169.00, (select id from categories where slug = 'components'), 12)
on conflict (slug) do nothing;

-- Cases (10)
insert into products (name, slug, description, price, category_id, stock) values
  ('Bubble Case Airflow', 'bubble-case-airflow', 'Mesh Front und cleanes Layout.', 109.00, (select id from categories where slug = 'components'), 14),
  ('Bubble Case Glass', 'bubble-case-glass', 'Seitenteil aus Glas, RGB ready.', 129.00, (select id from categories where slug = 'components'), 12),
  ('Bubble Case Mini', 'bubble-case-mini', 'Small Form Factor fuer kompakte Builds.', 119.00, (select id from categories where slug = 'components'), 9),
  ('Bubble Case Pro', 'bubble-case-pro', 'Premium Build mit extra Platz.', 169.00, (select id from categories where slug = 'components'), 6),
  ('Bubble Case Studio', 'bubble-case-studio', 'Leise Materialien fuer Recording.', 149.00, (select id from categories where slug = 'components'), 7),
  ('Bubble Case Lite', 'bubble-case-lite', 'Guenstig und clean.', 79.00, (select id from categories where slug = 'components'), 18),
  ('Bubble Case Flow', 'bubble-case-flow', 'Airflow optimiert fuer Gaming.', 119.00, (select id from categories where slug = 'components'), 11),
  ('Bubble Case Neo', 'bubble-case-neo', 'Modernes Frontpanel mit USB-C.', 139.00, (select id from categories where slug = 'components'), 8),
  ('Bubble Case Edge', 'bubble-case-edge', 'Sharp Lines und RGB Strips.', 159.00, (select id from categories where slug = 'components'), 5),
  ('Bubble Case Vault', 'bubble-case-vault', 'Extra HDD Bays fuer Storage.', 129.00, (select id from categories where slug = 'components'), 7)
on conflict (slug) do nothing;

-- PSUs (8)
insert into products (name, slug, description, price, category_id, stock) values
  ('Pulse PSU 550W', 'pulse-psu-550w', '80+ Bronze, stabil fuer Budget Builds.', 59.00, (select id from categories where slug = 'components'), 24),
  ('Pulse PSU 650W', 'pulse-psu-650w', '80+ Gold, leise und effizient.', 89.00, (select id from categories where slug = 'components'), 18),
  ('Pulse PSU 750W', 'pulse-psu-750w', 'Fuer Gaming Systeme mit starker GPU.', 109.00, (select id from categories where slug = 'components'), 14),
  ('Pulse PSU 850W', 'pulse-psu-850w', 'Fuer Creator Workstations.', 139.00, (select id from categories where slug = 'components'), 10),
  ('Core PSU 500W', 'core-psu-500w', 'Basic PSU fuer Office Builds.', 49.00, (select id from categories where slug = 'components'), 30),
  ('Core PSU 600W', 'core-psu-600w', 'Stabiler Allrounder.', 69.00, (select id from categories where slug = 'components'), 22),
  ('Core PSU 700W', 'core-psu-700w', 'Fuer Midrange Gaming.', 89.00, (select id from categories where slug = 'components'), 16),
  ('Core PSU 900W', 'core-psu-900w', 'High End fuer Multi GPU.', 159.00, (select id from categories where slug = 'components'), 6)
on conflict (slug) do nothing;

-- CPU Coolers (8)
insert into products (name, slug, description, price, category_id, stock) values
  ('Breeze Cooler 120', 'breeze-cooler-120', 'Leiser Tower Kuehler.', 39.00, (select id from categories where slug = 'components'), 26),
  ('Breeze Cooler 140', 'breeze-cooler-140', 'Mehr Luftstrom fuer Gaming CPUs.', 49.00, (select id from categories where slug = 'components'), 20),
  ('Glacier AIO 240', 'glacier-aio-240', 'AIO Wasserkuehler fuer Clean Builds.', 99.00, (select id from categories where slug = 'components'), 12),
  ('Glacier AIO 280', 'glacier-aio-280', 'Mehr Radiatorflaeche fuer Creator.', 119.00, (select id from categories where slug = 'components'), 10),
  ('Glacier AIO 360', 'glacier-aio-360', 'Top Performance fuer High End.', 149.00, (select id from categories where slug = 'components'), 7),
  ('Nimbus Cooler 92', 'nimbus-cooler-92', 'SFF Kuehler fuer Mini Cases.', 29.00, (select id from categories where slug = 'components'), 18),
  ('Nimbus Cooler 120', 'nimbus-cooler-120', 'Kompakt und effizient.', 35.00, (select id from categories where slug = 'components'), 22),
  ('Nimbus Cooler 140', 'nimbus-cooler-140', 'Fuer leise Workstations.', 55.00, (select id from categories where slug = 'components'), 14)
on conflict (slug) do nothing;

-- Motherboards (8)
insert into products (name, slug, description, price, category_id, stock) values
  ('Pulse Board B550', 'pulse-board-b550', 'Mainstream Board fuer Gaming.', 129.00, (select id from categories where slug = 'components'), 16),
  ('Pulse Board X570', 'pulse-board-x570', 'Creator Board mit mehr Slots.', 199.00, (select id from categories where slug = 'components'), 10),
  ('Nova Board B760', 'nova-board-b760', 'Stabiles Board fuer Office Builds.', 119.00, (select id from categories where slug = 'components'), 18),
  ('Nova Board Z790', 'nova-board-z790', 'High End Board fuer OC.', 249.00, (select id from categories where slug = 'components'), 8),
  ('Orbit Board ITX', 'orbit-board-itx', 'Mini ITX fuer kompakte Builds.', 159.00, (select id from categories where slug = 'components'), 12),
  ('Orbit Board ATX', 'orbit-board-atx', 'Viel Platz fuer Erweiterungen.', 179.00, (select id from categories where slug = 'components'), 14),
  ('Zen Board A520', 'zen-board-a520', 'Budget Board fuer Einsteiger.', 89.00, (select id from categories where slug = 'components'), 20),
  ('Zen Board B650', 'zen-board-b650', 'Modernes Board fuer neue CPUs.', 169.00, (select id from categories where slug = 'components'), 11)
on conflict (slug) do nothing;

-- Storage SSD (7)
insert into products (name, slug, description, price, category_id, stock) values
  ('Swift SSD 500GB', 'swift-ssd-500gb', 'Schnelle NVMe fuer OS.', 59.00, (select id from categories where slug = 'components'), 30),
  ('Swift SSD 1TB', 'swift-ssd-1tb', 'Genug Platz fuer Games.', 99.00, (select id from categories where slug = 'components'), 24),
  ('Swift SSD 2TB', 'swift-ssd-2tb', 'Creator Storage fuer Projekte.', 189.00, (select id from categories where slug = 'components'), 12),
  ('Drift SSD 500GB', 'drift-ssd-500gb', 'Budget NVMe fuer Einsteiger.', 49.00, (select id from categories where slug = 'components'), 28),
  ('Drift SSD 1TB', 'drift-ssd-1tb', 'Gutes Preis Leistungs Verh?ltnis.', 79.00, (select id from categories where slug = 'components'), 20),
  ('Drift SSD 2TB', 'drift-ssd-2tb', 'Mehr Platz fuer Creator.', 149.00, (select id from categories where slug = 'components'), 10),
  ('Vault SSD 4TB', 'vault-ssd-4tb', 'High Capacity fuer Workstations.', 329.00, (select id from categories where slug = 'components'), 6)
on conflict (slug) do nothing;

-- Cleaning products (30)
insert into products (name, slug, description, price, image_url, category_id, stock) values
  ('CryoClean Air Blast', 'cryoclean-air-blast', 'Druckluft fuer empfindliche Komponenten.', 12.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 40),
  ('CryoClean Air Pro', 'cryoclean-air-pro', 'Starker Luftstrom fuer Radiatoren.', 15.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 34),
  ('CryoClean Air Mini', 'cryoclean-air-mini', 'Kompaktes Druckluft Set.', 9.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 50),
  ('PureIso 99', 'pureiso-99', 'Isopropanol 99 Prozent, 250ml.', 7.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 60),
  ('PureIso 70', 'pureiso-70', 'Isopropanol 70 Prozent, 500ml.', 6.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 48),
  ('PureIso Wipes', 'pureiso-wipes', 'Alkoholtuecher fuer Oberflaechen.', 5.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 70),
  ('StaticSafe Brush Set', 'staticsafe-brush-set', 'Antistatische Pinsel fuer Mainboards.', 11.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 28),
  ('StaticSafe Cloth', 'staticsafe-cloth', 'Mikrofasertuch antistatisch.', 4.90, 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 80),
  ('CableClean Kit', 'cableclean-kit', 'Reinigung fuer Kabel und Ports.', 8.90, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 36),
  ('DustGuard Vacuum Mini', 'dustguard-vacuum-mini', 'Mini Staubsauger fuer PC Innenraum.', 24.90, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 14),
  ('DustGuard Filter Pack', 'dustguard-filter-pack', 'Ersatz Staubfilter fuer Cases.', 9.50, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 44),
  ('ThermalClean Paste Remover', 'thermalclean-paste-remover', 'Loest alte Waermeleitpaste.', 6.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 38),
  ('ThermalClean Applicator', 'thermalclean-applicator', 'Tools fuer saubere Paste.', 5.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 42),
  ('ScreenSafe Cleaner', 'screensafe-cleaner', 'Bildschirmreiniger ohne Streifen.', 7.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 32),
  ('ScreenSafe Wipes', 'screensafe-wipes', 'Display Wipes fuer Monitore.', 6.00, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 45),
  ('KeyFresh Gel', 'keyfresh-gel', 'Gel fuer Keyboard Reinigung.', 8.00, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 30),
  ('KeyFresh Brush', 'keyfresh-brush', 'Buerste fuer Tasten und Switches.', 4.50, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 55),
  ('CaseFoam Cleaner', 'casefoam-cleaner', 'Schaumreiniger fuer Gehaeuse.', 9.00, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 33),
  ('FanClean Kit', 'fanclean-kit', 'Kit fuer Luefterblaetter und Lager.', 10.50, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 27),
  ('PortClean Sticks', 'portclean-sticks', 'Reinigung fuer USB und Audio Ports.', 5.20, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 52),
  ('Air Duster Pro XL', 'air-duster-pro-xl', 'Druckluft XXL fuer Gehaeuse.', 18.90, 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 22),
  ('ElectroSafe Gloves', 'electrosafe-gloves', 'Antistatische Handschuhe.', 6.90, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 40),
  ('Dust Seal Strips', 'dust-seal-strips', 'Staubschutz fuer Case Spalten.', 7.20, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 28),
  ('Fan Bearing Oil', 'fan-bearing-oil', 'Oel fuer ruhige Luefterlager.', 5.40, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 35),
  ('Cable Ties Pack', 'cable-ties-pack', 'Kabelbinder fuer saubere Builds.', 4.20, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 80),
  ('Screen Gel', 'screen-gel', 'Gelreiniger fuer Displays.', 6.70, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 38),
  ('Brush Ultra', 'brush-ultra', 'Detailbuerste fuer Ports.', 3.90, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 60),
  ('PortCover Kit', 'portcover-kit', 'Schutzkappen fuer Ports.', 4.80, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80', (select id from categories where slug = 'cleaning'), 55),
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
