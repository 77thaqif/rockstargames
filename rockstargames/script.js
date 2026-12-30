
        /**
         * GLOBAL STATE
         */
        const AppState = {
            currentWorld: 0,
            isDeadEye: false,
            timeScale: 1.0,
            audioEnabled: false,
            radioPlaying: false,
            ambientReelActive: false,
            wantedLevel: 0,
            cash: 1250000,
            cheatBuffer: '',
            mouse: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
            activeTrailerIndex: 0,
            activeLightboxItem: null
        };

        /**
         * 4 WORLDS CONFIGURATION (Typography, Palettes, Verified Trailers & Radio)
         */
        const WORLDS = [
            {
                id: 0,
                tag: 'WORLD 01 // 1899 FRONTIER',
                subtitle: 'OUTLAWS FOR LIFE',
                title: 'RED DEAD REDEMPTION II',
                description: 'America, 1899. The end of the Wild West era has begun. After a robbery goes badly wrong in the western town of Blackwater, Arthur Morgan and the Van der Linde gang are forced to flee.',
                accent: '#D4AF37',
                glow: 'rgba(204, 0, 0, 0.58)',
                fontDisplay: "'Rye', 'Cinzel', serif",
                fontAccent: "'Courier Prime', monospace",
                reticleColor: '#D4AF37',
                trailerIndex: 1,
                heroImg: 'images/reddeadfirstimage.jpg',
                videoUrl: 'videos/rdr2_trailer_1.mp4',
                sceneType: 'rdr2',
                seed: 11,
                radioName: 'New Hanover Frontier FM',
                radioDesc: 'Dusty Acoustic Drone & Campfire Embers'
            },
            {
                id: 1,
                tag: 'WORLD 02 // VICE CITY, LEONIDA',
                subtitle: 'WELCOME TO LEONIDA',
                title: 'GRAND THEFT AUTO VI',
                description: 'Head to the sun-soaked streets of Vice City and beyond in the biggest, most immersive evolution of the Grand Theft Auto series yet. Follow Lucia and Jason across neon-drenched Leonida.',
                accent: '#FF2A85',
                glow: 'rgba(255, 42, 133, 0.58)',
                fontDisplay: "'Anton', sans-serif",
                fontAccent: "'Permanent Marker', cursive",
                reticleColor: '#00F0FF',
                trailerIndex: 0,
                heroImg: 'images/gta-6-firstimage.jpg',
                videoUrl: 'videos/gta6_trailer_1.mp4',
                sceneType: 'vice',
                seed: 22,
                radioName: 'Emotion 98.3 // Vice Synth',
                radioDesc: '80s Neon Arpeggios & Ocean Breeze'
            },
            {
                id: 2,
                tag: 'WORLD 03 // SÃO PAULO NOIR',
                subtitle: 'BULLET TIME & REDEMPTION',
                title: 'MAX PAYNE 3',
                description: 'No longer a New York City cop, Max Payne moves to São Paulo to protect a wealthy family in an effort to finally escape his troubled past—only to be pulled into a dark conspiracy.',
                accent: '#4DA6FF',
                glow: 'rgba(77, 166, 255, 0.55)',
                fontDisplay: "'Bebas Neue', sans-serif",
                fontAccent: "'JetBrains Mono', monospace",
                reticleColor: '#4DA6FF',
                trailerIndex: 3,
                heroImg: 'images/max_payne.jpg',
                videoUrl: 'videos/max_payne_trailer.mp4',
                sceneType: 'max',
                seed: 33,
                radioName: 'HEALTH // Tears Noir Radio',
                radioDesc: 'São Paulo Rain & Industrial Pulse'
            },
            {
                id: 3,
                tag: 'WORLD 04 // LOS SANTOS & BLAINE COUNTY',
                subtitle: 'BUILD YOUR CRIMINAL EMPIRE',
                title: 'GRAND THEFT AUTO ONLINE',
                description: 'Experience GTA Online, a dynamic and ever-evolving online universe for up to 30 players, where you can rise from street-level hustler to become kingpin of your own criminal empire.',
                accent: '#00E676',
                glow: 'rgba(0, 230, 118, 0.55)',
                fontDisplay: "'Archivo Black', sans-serif",
                fontAccent: "'Inter', sans-serif",
                reticleColor: '#00E676',
                trailerIndex: 4,
                heroImg: 'images/gtao_keyart.jpg',
                videoUrl: 'videos/gtao_gameplay.mp4',
                sceneType: 'gtao',
                seed: 44,
                radioName: 'Radio Los Santos 106.1 FM',
                radioDesc: 'West Coast Bass & Nightclub Beats'
            }
        ];

        /**
         * LOCAL VIDEO TRAILERS (LINKED DIRECTLY TO /videos/*.mp4 IN THE ZIP BUNDLE)
         */
        const TRAILERS = [
            {
                title: 'Grand Theft Auto VI — Official Trailer 1',
                subtitle: 'Welcome to Leonida. Experience the neon-lit coastlines, Vice Beach nightlife, and high-stakes drama of Vice City.',
                duration: '01:30',
                category: 'LOCAL HD MP4 // GTA VI',
                youtubeId: 'QdBZY2fkU-0',
                videoUrl: 'videos/gta6_trailer_1.mp4',
                thumbImg: 'images/gta-6-firstimage.jpg',
                sceneType: 'vice',
                seed: 101,
                chapters: [
                    { label: '00:00 Lucia Intro', sec: 0 },
                    { label: '00:18 Ocean Drive', sec: 18 },
                    { label: '00:42 Everglades Airboat', sec: 42 },
                    { label: '01:08 Trust.', sec: 68 }
                ]
            },
            {
                title: 'Red Dead Redemption 2 — Official Trailer',
                subtitle: 'America, 1899. Arthur Morgan and the Van der Linde gang rob, steal and fight their way across the rugged heartland.',
                duration: '01:08',
                category: 'LOCAL HD MP4 // RDR2',
                youtubeId: 'gmA6MrX81z4',
                videoUrl: 'videos/rdr2_trailer_1.mp4',
                thumbImg: 'images/reddeadfirstimage.jpg',
                sceneType: 'rdr2',
                seed: 102,
                chapters: [
                    { label: '00:00 Blackwater Aftermath', sec: 0 },
                    { label: '00:25 Frontier Valley', sec: 25 },
                    { label: '00:48 Outlaw Charge', sec: 48 }
                ]
            },
            {
                title: 'Red Dead Redemption 2 — Official Trailer #3',
                subtitle: 'By 1899, the age of gunslingers and outlaws had almost passed into myth. Watch the full Van der Linde gang story trailer.',
                duration: '02:09',
                category: 'LOCAL HD MP4 // RDR2',
                youtubeId: 'F63h3v9QV7w',
                videoUrl: 'videos/rdr2_trailer_3.mp4',
                thumbImg: 'images/rdr2_campfire.jpg',
                sceneType: 'rdr2',
                seed: 103,
                chapters: [
                    { label: '00:00 Midnight Train', sec: 0 },
                    { label: '00:40 Campfire Myth', sec: 40 },
                    { label: '01:10 Valentine Standoff', sec: 70 },
                    { label: '01:30 Sadie Adler', sec: 90 }
                ]
            },
            {
                title: 'Max Payne 3 — Official Launch Trailer',
                subtitle: 'Haunted by memories of New York, Max Payne takes a private security job in São Paulo that spirals into deadly betrayal.',
                duration: '01:45',
                category: 'LOCAL HD MP4 // MAX PAYNE 3',
                youtubeId: '4Uc_dbG7MR8',
                videoUrl: 'videos/max_payne_trailer.mp4',
                thumbImg: 'images/max_payne.jpg',
                sceneType: 'max',
                seed: 104,
                chapters: [
                    { label: '00:00 São Paulo Arrival', sec: 0 },
                    { label: '00:32 Bullet Time Shootout', sec: 32 },
                    { label: '01:05 Favela Ambush', sec: 65 }
                ]
            },
            {
                title: 'Grand Theft Auto Online — Official Gameplay Trailer',
                subtitle: 'Explore the vast open world of Los Santos and Blaine County with friends, high-stakes heists, supercars, and criminal enterprises.',
                duration: '03:04',
                category: 'LOCAL HD MP4 // GTA ONLINE',
                youtubeId: 'olEGtoYs_8A',
                videoUrl: 'videos/gtao_gameplay.mp4',
                thumbImg: 'images/gtao_keyart.jpg',
                sceneType: 'gtao',
                seed: 105,
                chapters: [
                    { label: '00:00 Welcome to Los Santos', sec: 0 },
                    { label: '00:50 Supercar Street Races', sec: 50 },
                    { label: '01:45 Armored Heists', sec: 105 }
                ]
            }
        ];

        /**
         * LOCAL IMAGE VERIFIER & PROCEDURAL KEY-ART FALLBACK
         */
        function handleMediaImgLoad(imgEl) {
            if (imgEl && imgEl.naturalWidth > 0 && imgEl.naturalWidth <= 10) {
                imgEl.dispatchEvent(new Event('error'));
            }
        }

        function handleMediaImgError(imgEl, _unused, sceneType, seed = 42) {
            imgEl.style.display = 'none';
            const canvas = imgEl.parentElement && imgEl.parentElement.querySelector('canvas');
            if (canvas) {
                canvas.classList.remove('hidden');
                renderWorldKeyArt(canvas, sceneType || 'rdr2', seed);
            }
        }

        function paintAllFallbackCanvases() {
            document.querySelectorAll('canvas[data-scene]').forEach(c => {
                renderWorldKeyArt(c, c.dataset.scene, Number(c.dataset.seed || 42));
            });
        }

        /**
         * PROCEDURAL WEB AUDIO ENGINE (Unlocks automatically on first user gesture)
         */
        const SoundEngine = {
            ctx: null,
            musicTimer: null,
            masterGain: null,
            noteStep: 0,

            init() {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    if (AudioCtx) {
                        this.ctx = new AudioCtx();
                    }
                }
                if (this.ctx && this.ctx.state === 'suspended') {
                    this.ctx.resume();
                }
            },

            playConfirmTone() {
                try {
                    this.init();
                    if (!this.ctx) return;
                    const now = this.ctx.currentTime;
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'triangle';
                    osc.frequency.setValueAtTime(220, now);
                    osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);
                    gain.gain.setValueAtTime(0.08, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.17);
                } catch (e) {}
            },

            playDeadEyePulse() {
                try {
                    this.init();
                    if (!this.ctx) return;
                    const now = this.ctx.currentTime;
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(95, now);
                    osc.frequency.exponentialRampToValueAtTime(38, now + 0.45);
                    gain.gain.setValueAtTime(0.22, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.5);
                } catch (e) {}
            },

            toggleRadio() {
                this.init();
                AppState.radioPlaying = !AppState.radioPlaying;
                const eq = document.getElementById('radio-eq');
                const icon = document.getElementById('radio-play-icon');
                const navIcon = document.getElementById('nav-music-icon');
                const navLabel = document.getElementById('nav-music-label');

                if (AppState.radioPlaying && this.ctx) {
                    this.masterGain = this.ctx.createGain();
                    this.masterGain.gain.value = 0.14;
                    this.masterGain.connect(this.ctx.destination);

                    const scales = [
                        [110.0, 130.81, 146.83, 164.81, 196.0, 220.0],   // RDR2 Frontier Minor Pentatonic
                        [146.83, 174.61, 220.0, 261.63, 293.66, 349.23], // GTA VI Vice City Synthwave
                        [98.0, 116.54, 146.83, 155.56, 196.0, 233.08],   // Max Payne 3 Dark Noir
                        [130.81, 155.56, 196.0, 233.08, 261.63, 311.13]  // GTA Online Nightclub Pulse
                    ];

                    this.noteStep = 0;
                    const playStep = () => {
                        if (!AppState.radioPlaying || !this.ctx) return;
                        const now = this.ctx.currentTime;
                        const scale = scales[AppState.currentWorld];
                        const freq = scale[this.noteStep % scale.length];

                        // Bass/Pad Voice
                        const osc = this.ctx.createOscillator();
                        const gain = this.ctx.createGain();
                        osc.type = AppState.currentWorld === 1 ? 'sawtooth' : (AppState.currentWorld === 2 ? 'sine' : 'triangle');
                        osc.frequency.setValueAtTime(this.noteStep % 4 === 0 ? freq * 0.5 : freq, now);

                        gain.gain.setValueAtTime(0.001, now);
                        gain.gain.exponentialRampToValueAtTime(0.28, now + 0.06);
                        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);

                        osc.connect(gain);
                        gain.connect(this.masterGain);
                        osc.start(now);
                        osc.stop(now + 0.55);

                        this.noteStep++;
                    };

                    playStep();
                    this.musicTimer = setInterval(playStep, 420);

                    eq.classList.add('eq-playing');
                    icon.className = 'fa-solid fa-pause text-sm';
                    if (navIcon) navIcon.className = 'fa-solid fa-volume-high text-rockstar-gold';
                    if (navLabel) navLabel.textContent = 'MUSIC: ON';
                    showToast(`Playing Soundtrack: ${WORLDS[AppState.currentWorld].radioName}`);
                } else {
                    if (this.musicTimer) {
                        clearInterval(this.musicTimer);
                        this.musicTimer = null;
                    }
                    eq.classList.remove('eq-playing');
                    icon.className = 'fa-solid fa-radio text-sm';
                    if (navIcon) navIcon.className = 'fa-solid fa-volume-xmark text-rockstar-gold';
                    if (navLabel) navLabel.textContent = 'MUSIC: OFF';
                }
            },

            updateRadioFrequency() {
                // Next step in musicTimer automatically reads AppState.currentWorld
            }
        };

        // Unlock Web Audio automatically on first user gesture anywhere on page
        ['pointerdown', 'keydown'].forEach(evt => {
            window.addEventListener(evt, () => SoundEngine.init(), { once: true });
        });

        document.getElementById('btn-radio-toggle')?.addEventListener('click', () => SoundEngine.toggleRadio());

        /**
         * TOAST NOTIFICATION HELPER (Never uses alert())
         */
        function showToast(msg) {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            toast.className = 'px-4 py-2.5 rounded-xl bg-black/90 border border-rockstar-gold/60 text-xs font-mono font-bold text-white shadow-2xl transition-all duration-300';
            toast.innerHTML = `<span class="text-rockstar-gold mr-2">R*</span>${msg}`;
            container.appendChild(toast);
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(8px)';
                setTimeout(() => toast.remove(), 300);
            }, 2600);
        }

        /**
         * WORLD SWITCHER & TYPOGRAPHY MORPHING
         */
        function switchWorld(index) {
            AppState.currentWorld = index;
            const w = WORLDS[index];

            document.body.setAttribute('data-world', String(index));
            document.documentElement.style.setProperty('--font-display', w.fontDisplay);
            document.documentElement.style.setProperty('--font-accent', w.fontAccent);
            document.documentElement.style.setProperty('--world-accent', w.accent);
            document.documentElement.style.setProperty('--world-glow', w.glow);

            if (!AppState.isDeadEye) {
                document.getElementById('reticle-ring').setAttribute('stroke', w.reticleColor);
                document.getElementById('reticle-dot').setAttribute('fill', w.reticleColor);
            }

            document.getElementById('hero-world-tag').textContent = w.tag;
            document.getElementById('hero-subtitle').textContent = w.subtitle;
            document.getElementById('hero-title').textContent = w.title;
            document.getElementById('hero-description').textContent = w.description;
            document.getElementById('hero-watch-btn').onclick = () => openTrailerModal(w.trailerIndex);
            document.getElementById('hero-theater-scroll-btn').onclick = () => jumpToTrailer(w.trailerIndex);

            document.getElementById('radio-station-name').textContent = w.radioName;
            document.getElementById('radio-track-info').textContent = w.radioDesc;
            SoundEngine.updateRadioFrequency();

            // Pre-render Hero Key-Art Fallback Canvas + Load HD Still
            const heroKeyartCanvas = document.getElementById('hero-keyart-canvas') || document.createElement('canvas');
            if (heroKeyartCanvas) {
                renderWorldKeyArt(heroKeyartCanvas, w.sceneType, w.seed || 11);
            }
            const heroKeyart = document.getElementById('hero-keyart-img');
            if (heroKeyart) {
                heroKeyart.style.display = 'block';
                heroKeyart.onload = () => handleMediaImgLoad(heroKeyart);
                heroKeyart.onerror = () => handleMediaImgError(heroKeyart, '', w.sceneType, w.seed || 11);
                heroKeyart.src = w.heroImg;
            }

            // Update Ambient Background HTML5 Video if active
            if (AppState.ambientReelActive) {
                const ambVideo = document.getElementById('hero-ambient-video');
                if (ambVideo && ambVideo.getAttribute('src') !== w.videoUrl) {
                    ambVideo.src = w.videoUrl;
                    ambVideo.play().catch(() => {});
                }
            }

            // Highlight active switcher pill
            document.querySelectorAll('.world-switch-btn').forEach((btn, i) => {
                if (i === index) {
                    btn.classList.add('border-rockstar-gold/70', 'bg-white/10');
                    btn.classList.remove('border-white/10');
                } else {
                    btn.classList.remove('border-rockstar-gold/70', 'bg-white/10');
                    btn.classList.add('border-white/10');
                }
            });

            // Sync Ambilight Theater to world's signature trailer
            selectTrailer(w.trailerIndex, false);
            SoundEngine.playConfirmTone();
        }

        /**
         * CINEMA AMBIENT BACKGROUND REEL TOGGLE IN HERO (HTML5 Video Loop)
         */
        document.getElementById('btn-ambient-reel')?.addEventListener('click', () => {
            AppState.ambientReelActive = !AppState.ambientReelActive;
            const wrap = document.getElementById('hero-ambient-video-wrap');
            const ambVideo = document.getElementById('hero-ambient-video');
            const dot = document.getElementById('ambient-dot');
            const label = document.getElementById('ambient-label');
            const w = WORLDS[AppState.currentWorld];

            if (AppState.ambientReelActive) {
                ambVideo.src = w.videoUrl;
                ambVideo.play().catch(() => {});
                wrap.classList.remove('opacity-0');
                wrap.classList.add('opacity-100');
                dot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-ping';
                label.textContent = 'CINEMA AMBIENT REEL: ON';
                showToast('Hero Ambient Cinema Reel Engaged');
            } else {
                wrap.classList.remove('opacity-100');
                wrap.classList.add('opacity-0');
                setTimeout(() => {
                    ambVideo.pause();
                    ambVideo.removeAttribute('src');
                    ambVideo.load();
                }, 600);
                dot.className = 'w-2 h-2 rounded-full bg-zinc-500';
                label.textContent = 'CINEMA AMBIENT REEL: OFF';
            }
            SoundEngine.playConfirmTone();
        });

        /**
         * INTERACTIVE 4-WORLD ATMOSPHERIC HERO CANVAS
         */
        const heroCanvas = document.getElementById('hero-canvas') || document.createElement('canvas');
        const heroCtx = heroCanvas?.getContext('2d');
        const particles = Array.from({ length: 75 }, (_, i) => ({
            x: Math.random(),
            y: Math.random(),
            speed: 0.001 + Math.random() * 0.004,
            size: 1 + Math.random() * 2.5,
            phase: i * 0.7
        }));

        function resizeHeroCanvas() {
            heroCanvas.width = window.innerWidth;
            heroCanvas.height = window.innerHeight;
        }

        function drawPalmSilhouette(ctx, x, baseY, height, lean) {
            ctx.save();
            ctx.translate(x, baseY);
            ctx.fillStyle = '#050509';
            ctx.beginPath();
            ctx.moveTo(-6, 0);
            ctx.quadraticCurveTo(lean * 40, -height * 0.5, lean * 75 - 3, -height);
            ctx.lineTo(lean * 75 + 3, -height);
            ctx.quadraticCurveTo(lean * 40 + 4, -height * 0.5, 6, 0);
            ctx.fill();

            // Fronds
            const topX = lean * 75;
            const topY = -height;
            for (let a = -2.4; a <= 0.8; a += 0.55) {
                ctx.beginPath();
                ctx.moveTo(topX, topY);
                ctx.quadraticCurveTo(
                    topX + Math.cos(a) * 48,
                    topY + Math.sin(a) * 26,
                    topX + Math.cos(a) * 84,
                    topY + Math.sin(a) * 58 + 18
                );
                ctx.lineWidth = 4;
                ctx.strokeStyle = '#050509';
                ctx.stroke();
            }
            ctx.restore();
        }

        function renderHeroCanvas(timestamp) {
            const w = heroCanvas.width;
            const h = heroCanvas.height;
            const t = timestamp * 0.001 * AppState.timeScale;
            const px = (AppState.mouse.x / w - 0.5) * 24;
            const py = (AppState.mouse.y / h - 0.5) * 14;

            // Clear canvas transparently so the HD Hero Key-Art image shines through cleanly
            heroCtx.clearRect(0, 0, w, h);

            if (AppState.currentWorld === 0) {
                // WORLD 0: Subtle Crimson Glow & Floating Campfire Embers
                const sun = heroCtx.createRadialGradient(w * 0.68 + px, h * 0.52 + py, 10, w * 0.68 + px, h * 0.52 + py, 320);
                sun.addColorStop(0, 'rgba(212, 175, 55, 0.25)');
                sun.addColorStop(1, 'transparent');
                heroCtx.fillStyle = sun;
                heroCtx.fillRect(0, 0, w, h);

                particles.forEach(p => {
                    p.y -= p.speed * AppState.timeScale * 0.6;
                    if (p.y < 0) p.y = 1;
                    const ex = p.x * w + Math.sin(t * 2 + p.phase) * 18;
                    const ey = p.y * h;
                    heroCtx.fillStyle = 'rgba(252, 175, 23, 0.85)';
                    heroCtx.beginPath();
                    heroCtx.arc(ex, ey, p.size, 0, Math.PI * 2);
                    heroCtx.fill();
                });

            } else if (AppState.currentWorld === 1) {
                // WORLD 1: Vice City Neon Bokeh & Twilight Tint
                const sun = heroCtx.createRadialGradient(w * 0.72 + px, h * 0.46 + py, 10, w * 0.72 + px, h * 0.46 + py, 280);
                sun.addColorStop(0, 'rgba(255, 42, 133, 0.28)');
                sun.addColorStop(1, 'transparent');
                heroCtx.fillStyle = sun;
                heroCtx.fillRect(0, 0, w, h);

                particles.forEach((p, idx) => {
                    p.x += p.speed * AppState.timeScale * 0.5;
                    if (p.x > 1) p.x = 0;
                    heroCtx.fillStyle = idx % 2 === 0 ? 'rgba(255, 42, 133, 0.7)' : 'rgba(0, 240, 255, 0.7)';
                    heroCtx.beginPath();
                    heroCtx.arc(p.x * w, p.y * h * 0.78, p.size * 1.3, 0, Math.PI * 2);
                    heroCtx.fill();
                });

            } else if (AppState.currentWorld === 2) {
                // WORLD 2: Max Payne 3 Noir Rain & Golden Brass Casings
                heroCtx.strokeStyle = 'rgba(125, 195, 255, 0.45)';
                heroCtx.lineWidth = 1.2;
                particles.forEach(p => {
                    p.y += p.speed * 4.5 * AppState.timeScale;
                    p.x -= p.speed * 1.1 * AppState.timeScale;
                    if (p.y > 1) { p.y = 0; p.x = Math.random(); }
                    const rx = p.x * w;
                    const ry = p.y * h;
                    heroCtx.beginPath();
                    heroCtx.moveTo(rx, ry);
                    heroCtx.lineTo(rx - 8, ry + 26);
                    heroCtx.stroke();
                });

                for (let c = 0; c < 6; c++) {
                    const cx = w * (0.58 + c * 0.06) + Math.sin(t + c) * 20;
                    const cy = h * (0.35 + ((c * 0.11 + t * 0.15) % 0.45));
                    heroCtx.save();
                    heroCtx.translate(cx, cy);
                    heroCtx.rotate(t * 4 + c);
                    heroCtx.fillStyle = '#FFB800';
                    heroCtx.fillRect(-6, -2.5, 12, 5);
                    heroCtx.restore();
                }

            } else {
                // WORLD 3: GTA Online Chopper Spotlight & City Bokeh
                heroCtx.save();
                heroCtx.translate(w * 0.72 + px, h * 0.2);
                heroCtx.rotate(Math.sin(t * 0.8) * 0.35 + 0.3);
                const beam = heroCtx.createLinearGradient(0, 0, 0, h * 0.75);
                beam.addColorStop(0, 'rgba(0, 230, 118, 0.32)');
                beam.addColorStop(1, 'transparent');
                heroCtx.fillStyle = beam;
                heroCtx.beginPath();
                heroCtx.moveTo(-8, 0);
                heroCtx.lineTo(8, 0);
                heroCtx.lineTo(130, h * 0.75);
                heroCtx.lineTo(-130, h * 0.75);
                heroCtx.fill();
                heroCtx.restore();

                particles.forEach((p, idx) => {
                    heroCtx.fillStyle = idx % 3 === 0 ? 'rgba(0, 230, 118, 0.6)' : 'rgba(255, 214, 0, 0.5)';
                    heroCtx.beginPath();
                    heroCtx.arc(p.x * w, h * 0.6 + p.y * h * 0.35, p.size, 0, Math.PI * 2);
                    heroCtx.fill();
                });
            }

            requestAnimationFrame(renderHeroCanvas);
        }

        /**
         * MULTI-LAYERED KEY-ART CANVAS PAINTER (For Cards, Playlist & 4K Wallpapers)
         */
        function renderWorldKeyArt(canvas, sceneType, seed = 1) {
            if (!canvas) return;
            const ctx = canvas?.getContext('2d');
            const w = canvas.width = 960;
            const h = canvas.height = 540;

            if (sceneType === 'rdr2') {
                // Golden-Hour Frontier Valley & Outlaw Rider
                const sky = ctx.createLinearGradient(0, 0, 0, h);
                sky.addColorStop(0, '#1e0805');
                sky.addColorStop(0.44, '#9a1b0e');
                sky.addColorStop(0.68, '#f59e0b');
                sky.addColorStop(1, '#140b06');
                ctx.fillStyle = sky;
                ctx.fillRect(0, 0, w, h);

                const sun = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, 250);
                sun.addColorStop(0, '#fef3c7');
                sun.addColorStop(0.4, 'rgba(245, 158, 11, 0.5)');
                sun.addColorStop(1, 'transparent');
                ctx.fillStyle = sun;
                ctx.fillRect(0, 0, w, h);

                ctx.fillStyle = '#331109';
                ctx.beginPath();
                ctx.moveTo(0, h * 0.62);
                ctx.lineTo(w * 0.25, h * 0.47);
                ctx.lineTo(w * 0.52, h * 0.56);
                ctx.lineTo(w * 0.76, h * 0.44);
                ctx.lineTo(w, h * 0.54);
                ctx.lineTo(w, h);
                ctx.lineTo(0, h);
                ctx.fill();

                ctx.fillStyle = '#120905';
                ctx.fillRect(0, h * 0.68, w, h * 0.32);

                // Rider Silhouette
                const rx = w * 0.65, ry = h * 0.69;
                ctx.fillStyle = '#070402';
                ctx.beginPath();
                ctx.ellipse(rx, ry - 26, 36, 16, -0.1, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillRect(rx - 26, ry - 16, 7, 28);
                ctx.fillRect(rx + 22, ry - 16, 7, 28);
                ctx.fillRect(rx - 6, ry - 64, 14, 28);
                ctx.beginPath();
                ctx.arc(rx + 1, ry - 70, 7, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillRect(rx - 14, ry - 74, 30, 3);

            } else if (sceneType === 'vice') {
                // Vice City Neon Coastal Dusk & Supercar
                const sky = ctx.createLinearGradient(0, 0, 0, h);
                sky.addColorStop(0, '#120426');
                sky.addColorStop(0.46, '#be185d');
                sky.addColorStop(0.68, '#fb923c');
                sky.addColorStop(1, '#080812');
                ctx.fillStyle = sky;
                ctx.fillRect(0, 0, w, h);

                const neons = ['#FF2A85', '#00F0FF', '#FACC15', '#A855F7'];
                for (let i = 0; i < 7; i++) {
                    const bx = w * 0.55 + i * 56;
                    const bh = 115 + (i % 3) * 44;
                    ctx.fillStyle = '#0b091c';
                    ctx.fillRect(bx, h * 0.62 - bh, 46, bh);
                    ctx.fillStyle = neons[i % neons.length];
                    ctx.fillRect(bx + 6, h * 0.62 - bh + 14, 34, 4);
                }

                ctx.fillStyle = '#0f0e1b';
                ctx.fillRect(0, h * 0.62, w, h * 0.38);

                // Supercar Rear Silhouette & Taillight Bar
                const cx = w * 0.48, cy = h * 0.78;
                ctx.fillStyle = '#060811';
                ctx.beginPath();
                ctx.roundRect(cx - 60, cy - 22, 120, 26, 8);
                ctx.fill();
                ctx.fillStyle = '#FF2A85';
                ctx.fillRect(cx - 50, cy - 12, 36, 5);
                ctx.fillRect(cx + 14, cy - 12, 36, 5);

                drawPalmSilhouette(ctx, w * 0.14, h * 0.68, 220, -0.15);
                drawPalmSilhouette(ctx, w * 0.30, h * 0.66, 175, 0.12);

            } else if (sceneType === 'max') {
                // São Paulo Rain-Slicked Noir Rooftop
                const sky = ctx.createLinearGradient(0, 0, 0, h);
                sky.addColorStop(0, '#020612');
                sky.addColorStop(0.6, '#0f172a');
                sky.addColorStop(1, '#02040a');
                ctx.fillStyle = sky;
                ctx.fillRect(0, 0, w, h);

                for (let i = 0; i < 10; i++) {
                    const bx = w * 0.32 + i * 60;
                    const bh = 165 + ((i * 37) % 150);
                    ctx.fillStyle = '#080e1c';
                    ctx.fillRect(bx, h * 0.78 - bh, 48, bh);
                    if (i % 2 === 0) {
                        ctx.fillStyle = i % 4 === 0 ? 'rgba(77, 166, 255, 0.4)' : 'rgba(255, 184, 0, 0.35)';
                        ctx.fillRect(bx + 8, h * 0.78 - bh + 28, 32, 20);
                    }
                }

                ctx.fillStyle = '#050810';
                ctx.fillRect(0, h * 0.74, w * 0.46, h * 0.26);
                ctx.fillRect(w * 0.35, h * 0.46, 28, 150);
                ctx.beginPath();
                ctx.arc(w * 0.365, h * 0.43, 11, 0, Math.PI * 2);
                ctx.fill();

                ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
                ctx.lineWidth = 1.2;
                for (let r = 0; r < 90; r++) {
                    const rx = (r * 73 + seed * 19) % w;
                    const ry = (r * 41) % h;
                    ctx.beginPath();
                    ctx.moveTo(rx, ry);
                    ctx.lineTo(rx - 6, ry + 22);
                    ctx.stroke();
                }

            } else {
                // Los Santos Night Highway Pursuit & Chopper Searchlight
                const sky = ctx.createLinearGradient(0, 0, 0, h);
                sky.addColorStop(0, '#030711');
                sky.addColorStop(0.55, '#07221c');
                sky.addColorStop(1, '#06080e');
                ctx.fillStyle = sky;
                ctx.fillRect(0, 0, w, h);

                for (let i = 0; i < 9; i++) {
                    const bx = 40 + i * 64;
                    const bh = 155 + ((i * 53) % 185);
                    ctx.fillStyle = '#08111d';
                    ctx.fillRect(bx, h * 0.72 - bh, 52, bh);
                    ctx.fillStyle = 'rgba(255, 214, 0, 0.38)';
                    for (let wy = h * 0.72 - bh + 16; wy < h * 0.7; wy += 18) {
                        ctx.fillRect(bx + 10, wy, 6, 8);
                        ctx.fillRect(bx + 32, wy, 6, 8);
                    }
                }

                ctx.save();
                ctx.translate(w * 0.68, h * 0.22);
                ctx.rotate(0.42);
                const spot = ctx.createLinearGradient(0, 0, 0, 340);
                spot.addColorStop(0, 'rgba(0, 230, 118, 0.45)');
                spot.addColorStop(1, 'transparent');
                ctx.fillStyle = spot;
                ctx.beginPath();
                ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.lineTo(85, 340); ctx.lineTo(-85, 340);
                ctx.fill();
                ctx.restore();

                ctx.fillStyle = '#0c1018';
                ctx.fillRect(0, h * 0.72, w, h * 0.28);
            }

            // Official R* Stamp
            ctx.fillStyle = '#fcaf17';
            ctx.fillRect(w - 58, h - 52, 36, 34);
            ctx.fillStyle = '#060609';
            ctx.font = '900 20px Inter, sans-serif';
            ctx.fillText('R*', w - 51, h - 28);
        }

        /**
         * HYBRID LOCAL MP4 & YOUTUBE PLAYER CONTROLLER (Cinema Theater & Fullscreen Modal)
         */
        AppState.useYouTubeEmbed = false;

        function buildYouTubeEmbedUrl(youtubeId, { autoplay = false, start = 0 } = {}) {
            const params = new URLSearchParams({
                rel: '0',
                playsinline: '1',
                autoplay: autoplay ? '1' : '0'
            });
            if (start > 0) {
                params.set('start', String(Math.floor(start)));
            }
            const host = window.location.protocol === 'file:'
                ? 'https://www.youtube-nocookie.com'
                : 'https://www.youtube.com';
            return `${host}/embed/${youtubeId}?${params.toString()}`;
        }

        function toggleTheaterPlayerSource() {
            AppState.useYouTubeEmbed = !AppState.useYouTubeEmbed;
            const label = document.getElementById('player-source-label');
            if (label) {
                label.textContent = AppState.useYouTubeEmbed
                    ? 'YOUTUBE EMBED // SWITCH TO LOCAL MP4'
                    : 'LOCAL HD VIDEO // SWITCH TO YT';
            }
            selectTrailer(AppState.activeTrailerIndex, true, 0);
            showToast(AppState.useYouTubeEmbed ? 'Switched to YouTube Embed Player' : 'Switched to Local HD MP4 Video');
        }

        function initTrailers() {
            const playlistEl = document.getElementById('trailer-playlist');
            if (!playlistEl) return;
            playlistEl.innerHTML = TRAILERS.map((t, idx) => `
                <button onclick="selectTrailer(${idx}, true)" class="trailer-item w-full text-left p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center gap-3 cursor-pointer">
                    <div class="relative w-24 aspect-video rounded-lg bg-black overflow-hidden shrink-0">
                        <canvas data-scene="${t.sceneType}" data-seed="${t.seed || (idx + 100)}" class="hidden w-full h-full object-cover"></canvas>
                        <img
                            src="${t.thumbImg}"
                            onload="handleMediaImgLoad(this)"
                            onerror="handleMediaImgError(this, '', '${t.sceneType}', ${t.seed || (idx + 100)})"
                            alt="${t.title}"
                            class="w-full h-full object-cover"
                        />
                        <span class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-[9px] font-mono text-white">${t.duration}</span>
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="text-[9px] font-mono text-rockstar-gold uppercase">${t.category}</div>
                        <div class="text-xs font-extrabold text-white line-clamp-2 leading-snug mt-0.5">${t.title}</div>
                    </div>
                </button>
            `).join('');
            paintAllFallbackCanvases();
            selectTrailer(0, false);
        }

        function selectTrailer(idx, autoplay = false, startSec = 0) {
            AppState.activeTrailerIndex = idx;
            const t = TRAILERS[idx];
            const extLink = document.getElementById('btn-open-youtube-ext');
            extLink.href = `https://www.youtube.com/watch?v=${t.youtubeId}${startSec > 0 ? `&t=${startSec}s` : ''}`;

            const html5Player = document.getElementById('trailer-html5-player');
            const ytPlayer = document.getElementById('trailer-youtube-player');

            if (AppState.useYouTubeEmbed) {
                if (html5Player) {
                    html5Player.pause();
                    html5Player.classList.add('hidden');
                }
                if (ytPlayer) {
                    ytPlayer.classList.remove('hidden');
                    ytPlayer.src = buildYouTubeEmbedUrl(t.youtubeId, { autoplay, start: startSec });
                }
            } else {
                if (ytPlayer) {
                    ytPlayer.src = '';
                    ytPlayer.classList.add('hidden');
                }
                if (html5Player) {
                    html5Player.classList.remove('hidden');
                    html5Player.poster = t.thumbImg;
                    if (html5Player.getAttribute('src') !== t.videoUrl) {
                        html5Player.setAttribute('src', t.videoUrl);
                        html5Player.load();
                    }
                    const applySeekAndPlay = () => {
                        if (startSec > 0) {
                            try { html5Player.currentTime = startSec; } catch (e) {}
                        }
                        if (autoplay) {
                            html5Player.play().catch(() => {});
                        }
                    };
                    if (html5Player.readyState >= 1) {
                        applySeekAndPlay();
                    } else {
                        html5Player.addEventListener('loadedmetadata', applySeekAndPlay, { once: true });
                    }
                }
            }

            document.getElementById('active-trailer-title').textContent = t.title;
            document.getElementById('active-trailer-subtitle').textContent = t.subtitle;
            document.getElementById('trailer-duration-badge').textContent = `${t.duration} // ${AppState.useYouTubeEmbed ? 'YOUTUBE EMBED' : t.videoUrl}`;

            document.getElementById('trailer-chapters').innerHTML = t.chapters.map(c => `
                <button onclick="seekTrailerChapter(${c.sec})" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-rockstar-gold hover:text-black text-[11px] font-mono font-bold text-zinc-200 transition-colors cursor-pointer">
                    ${c.label}
                </button>
            `).join('');

            document.querySelectorAll('.trailer-item').forEach((el, i) => {
                if (i === idx) {
                    el.classList.add('bg-white/10', 'border-rockstar-gold');
                    el.classList.remove('bg-white/5', 'border-white/10');
                } else {
                    el.classList.remove('bg-white/10', 'border-rockstar-gold');
                    el.classList.add('bg-white/5', 'border-white/10');
                }
            });
        }

        function seekTrailerChapter(seconds) {
            selectTrailer(AppState.activeTrailerIndex, true, seconds);
            SoundEngine.playConfirmTone();
        }

        function jumpToTrailer(idx) {
            selectTrailer(idx, true, 0);
            document.getElementById('videos-section').scrollIntoView({ behavior: 'smooth' });
        }

        function openTrailerModal(idx) {
            const t = TRAILERS[idx] || TRAILERS[0];
            selectTrailer(idx, false, 0);
            document.getElementById('modal-trailer-title').textContent = t.title;
            const modalHtml5 = document.getElementById('modal-html5-player');
            const modalYt = document.getElementById('modal-youtube-player');

            if (AppState.useYouTubeEmbed) {
                if (modalHtml5) {
                    modalHtml5.pause();
                    modalHtml5.classList.add('hidden');
                }
                if (modalYt) {
                    modalYt.classList.remove('hidden');
                    modalYt.src = buildYouTubeEmbedUrl(t.youtubeId, { autoplay: true, start: 0 });
                }
            } else {
                if (modalYt) {
                    modalYt.src = '';
                    modalYt.classList.add('hidden');
                }
                if (modalHtml5) {
                    modalHtml5.classList.remove('hidden');
                    modalHtml5.poster = t.thumbImg;
                    modalHtml5.setAttribute('src', t.videoUrl);
                    modalHtml5.load();
                    modalHtml5.play().catch(() => {});
                }
            }
            openModal('trailer-modal');
            SoundEngine.playConfirmTone();
        }

        function closeTrailerModal() {
            const modalHtml5 = document.getElementById('modal-html5-player');
            if (modalHtml5) {
                modalHtml5.pause();
                modalHtml5.removeAttribute('src');
                modalHtml5.load();
            }
            const modalYt = document.getElementById('modal-youtube-player');
            if (modalYt) {
                modalYt.src = '';
            }
            closeModal('trailer-modal');
        }

        document.getElementById('btn-letterbox-toggle')?.addEventListener('click', () => {
            document.getElementById('cinema-wrapper').classList.toggle('letterbox-active');
            showToast('2.39:1 Anamorphic Cinema Letterbox Toggled');
        });

        /**
         * FEATURED GAMES CATALOG & MEGA-DRAWER
         */
        const GAMES_CATALOG = [
            {
                worldIndex: 0,
                sceneType: 'rdr2',
                seed: 201,
                imgUrl: 'images/reddeadfirstimage.jpg',
                title: 'Red Dead Redemption II',
                fontClass: 'font-rye',
                genre: '1899 Frontier Epic',
                platforms: ['PS5', 'Xbox Series X|S', 'PC'],
                badge: '175+ GOTY AWARDS'
            },
            {
                worldIndex: 1,
                sceneType: 'vice',
                seed: 202,
                imgUrl: 'images/gta-6-firstimage.jpg',
                title: 'Grand Theft Auto VI',
                fontClass: 'font-anton tracking-wide',
                genre: 'Vice City // Leonida',
                platforms: ['PS5', 'Xbox Series X|S'],
                badge: 'TRAILER 1 LIVE'
            },
            {
                worldIndex: 2,
                sceneType: 'max',
                seed: 203,
                imgUrl: 'images/max_payne.jpg',
                title: 'Max Payne 3',
                fontClass: 'font-bebas tracking-wider text-2xl',
                genre: 'São Paulo Action Noir',
                platforms: ['PC', 'Xbox', 'PlayStation'],
                badge: 'BULLET TIME EDITION'
            },
            {
                worldIndex: 3,
                sceneType: 'gtao',
                seed: 204,
                imgUrl: 'images/gtao_keyart.jpg',
                title: 'Grand Theft Auto Online',
                fontClass: 'font-archivo',
                genre: 'Los Santos & Blaine County',
                platforms: ['PS5', 'Xbox Series X|S', 'PC'],
                badge: 'CRIMINAL ENTERPRISES'
            }
        ];

        function initGamesCatalog() {
            const grid = document.getElementById('games-catalog-grid');
            const drawerGrid = document.getElementById('mega-drawer-grid');

            grid.innerHTML = GAMES_CATALOG.map((g, idx) => `
                <div class="tilt-card group rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-rockstar-gold/60 flex flex-col justify-between shadow-xl">
                    <div>
                        <div class="relative aspect-video bg-black overflow-hidden">
                            <canvas id="game-card-canvas-${idx}" data-scene="${g.sceneType}" data-seed="${g.seed}" class="hidden w-full h-full object-cover"></canvas>
                            <img
                                src="${g.imgUrl}"
                                onload="handleMediaImgLoad(this)"
                                onerror="handleMediaImgError(this, '', '${g.sceneType}', ${g.seed})"
                                alt="${g.title}"
                                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 border border-rockstar-gold/50 text-[10px] font-mono font-bold text-rockstar-gold">${g.badge}</span>
                        </div>
                        <div class="p-5">
                            <div class="text-[11px] font-mono text-zinc-400 uppercase mb-1">${g.genre}</div>
                            <h3 class="${g.fontClass} text-xl text-white mb-3">${g.title}</h3>
                            <div class="flex flex-wrap gap-1.5 mb-4">
                                ${g.platforms.map(p => `<span class="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-zinc-300">${p}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                    <div class="px-5 pb-5 flex items-center gap-2">
                        <button onclick="switchWorld(${g.worldIndex}); window.scrollTo({top: 0, behavior: 'smooth'});" class="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-rockstar-gold hover:text-black text-white font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer">
                            Enter World
                        </button>
                        <button onclick="openStoreModal('${g.title}')" class="px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-rockstar-gold text-xs cursor-pointer" title="Select Edition">
                            <i class="fa-solid fa-bag-shopping"></i>
                        </button>
                    </div>
                </div>
            `).join('');

            drawerGrid.innerHTML = GAMES_CATALOG.map((g, idx) => `
                <button onclick="switchWorld(${g.worldIndex}); toggleGamesDrawer(false);" class="text-left rounded-xl overflow-hidden bg-white/5 hover:bg-white/10 border border-white/10 hover:border-rockstar-gold/60 transition-all cursor-pointer">
                    <div class="relative aspect-video w-full bg-black overflow-hidden">
                        <canvas id="drawer-canvas-${idx}" data-scene="${g.sceneType}" data-seed="${g.seed + 10}" class="hidden w-full h-full object-cover"></canvas>
                        <img
                            src="${g.imgUrl}"
                            onload="handleMediaImgLoad(this)"
                            onerror="handleMediaImgError(this, '', '${g.sceneType}', ${g.seed + 10})"
                            alt="${g.title}"
                            class="w-full h-full object-cover"
                        />
                    </div>
                    <div class="p-3">
                        <div class="text-xs font-extrabold text-white truncate">${g.title}</div>
                        <div class="text-[10px] font-mono text-rockstar-gold mt-0.5">${g.genre}</div>
                    </div>
                </button>
            `).join('');

            paintAllFallbackCanvases();

            document.querySelectorAll('.tilt-card').forEach(card => {
                card.addEventListener('mousemove', e => {
                    const rect = card.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width - 0.5;
                    const y = (e.clientY - rect.top) / rect.height - 0.5;
                    card.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px)`;
                });
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)';
                });
            });
        }

        function toggleGamesDrawer(forceState) {
            const drawer = document.getElementById('games-mega-drawer');
            const chevron = document.getElementById('drawer-chevron');
            const shouldOpen = typeof forceState === 'boolean' ? forceState : drawer.classList.contains('hidden');
            drawer.classList.toggle('hidden', !shouldOpen);
            chevron.style.transform = shouldOpen ? 'rotate(180deg)' : 'rotate(0deg)';
        }

        document.getElementById('btn-games-drawer')?.addEventListener('click', () => toggleGamesDrawer());

        /**
         * NEWSWIRE EDITORIAL FEED
         */
        const NEWSWIRE_POSTS = [
            {
                tag: 'GTA VI',
                date: 'NOV 2026',
                sceneType: 'vice',
                seed: 301,
                imgUrl: 'images/gta6_beach.jpg',
                title: 'Grand Theft Auto VI: Welcome to the State of Leonida',
                summary: 'Explore the neon-lit oceanfront boulevards of Vice City, the treacherous Grassrivers wetlands, and the criminal underworld awaiting Lucia and Jason.'
            },
            {
                tag: 'Red Dead',
                date: 'NOV 2026',
                sceneType: 'rdr2',
                seed: 302,
                imgUrl: 'images/rdr2_gang.jpg',
                title: 'Red Dead Redemption II: Inside the Van der Linde Gang',
                summary: 'By 1899, the age of gunslingers and outlaws had almost passed into myth. Follow Arthur Morgan, Dutch, and Sadie across the American heartland.'
            },
            {
                tag: 'Max Payne',
                date: 'NOV 2026',
                sceneType: 'max',
                seed: 303,
                imgUrl: 'images/max_payne_shootout.jpg',
                title: 'Max Payne 3: Mastering Shootdodge & Bullet Time',
                summary: 'Step into the rain-slicked corridors of São Paulo with seamless Euphoria physics, dual-wielding gunplay, and cinematic noir storytelling.'
            },
            {
                tag: 'GTA Online',
                date: 'NOV 2026',
                sceneType: 'gtao',
                seed: 304,
                imgUrl: 'images/gtao_supercar.jpg',
                title: 'GTA Online: High-Stakes Heists & Supercar Showdowns',
                summary: 'Take to the streets and skies of Los Santos with custom supercars, tactical chopper extractions, and multi-crew criminal enterprises.'
            }
        ];

        function renderNewswire(filter = 'All') {
            document.querySelectorAll('.news-filter-btn').forEach(btn => {
                const isActive = btn.textContent.trim() === filter;
                btn.className = isActive
                    ? 'news-filter-btn px-4 py-2 rounded-xl bg-rockstar-gold text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer'
                    : 'news-filter-btn px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-bold text-xs uppercase tracking-wider cursor-pointer';
            });
            const list = filter === 'All' ? NEWSWIRE_POSTS : NEWSWIRE_POSTS.filter(p => p.tag === filter);
            const grid = document.getElementById('newswire-grid');
            grid.innerHTML = list.map((p, idx) => `
                <article class="rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-rockstar-gold/50 transition-all flex flex-col justify-between">
                    <div>
                        <div class="relative aspect-video bg-black overflow-hidden">
                            <canvas id="news-canvas-${idx}" data-scene="${p.sceneType}" data-seed="${p.seed}" class="hidden w-full h-full object-cover"></canvas>
                            <img
                                src="${p.imgUrl}"
                                onload="handleMediaImgLoad(this)"
                                onerror="handleMediaImgError(this, '', '${p.sceneType}', ${p.seed})"
                                alt="${p.title}"
                                class="w-full h-full object-cover"
                            />
                        </div>
                        <div class="p-6">
                            <div class="flex items-center gap-3 text-[11px] font-mono mb-2">
                                <span class="text-rockstar-gold font-bold uppercase">${p.tag}</span>
                                <span class="text-zinc-500">// ${p.date}</span>
                            </div>
                            <h3 class="text-lg font-extrabold text-white leading-snug mb-2">${p.title}</h3>
                            <p class="text-xs text-zinc-400 leading-relaxed">${p.summary}</p>
                        </div>
                    </div>
                    <div class="px-6 pb-6">
                        <button onclick="showToast('Full Newswire Dispatch Opened')" class="text-xs font-mono font-bold uppercase tracking-wider text-rockstar-gold hover:underline cursor-pointer">
                            Read Full Dispatch →
                        </button>
                    </div>
                </article>
            `).join('');
            paintAllFallbackCanvases();
        }

        /**
         * SNAPMATIC GAMEPLAY & MEDIA GALLERY (12 LOCAL HD STILLS FROM THE 3 TRAILERS)
         */
        const GALLERY_ITEMS = [
            { id: 0, sceneType: 'rdr2', seed: 401, imgUrl: 'images/reddeadfirstimage.jpg', type: 'Promotional Art', title: 'Red Dead Redemption II — Official Key Art', game: 'Red Dead Redemption II' },
            { id: 1, sceneType: 'vice', seed: 402, imgUrl: 'images/gta-6-firstimage.jpg', type: 'Promotional Art', title: 'Grand Theft Auto VI — Lucia & Jason Key Art', game: 'Grand Theft Auto VI' },
            { id: 2, sceneType: 'max', seed: 403, imgUrl: 'images/max_payne.jpg', type: 'Promotional Art', title: 'Max Payne 3 — São Paulo Noir Key Art', game: 'Max Payne 3' },
            { id: 3, sceneType: 'gtao', seed: 404, imgUrl: 'images/gtao_keyart.jpg', type: 'Promotional Art', title: 'Grand Theft Auto Online — Criminal Enterprises', game: 'GTA Online' },
            { id: 4, sceneType: 'vice', seed: 405, imgUrl: 'images/gta6_sunset.jpg', type: 'Promotional Art', title: 'Vice City Sunset & Causeway Bridge', game: 'Grand Theft Auto VI' },
            { id: 5, sceneType: 'vice', seed: 406, imgUrl: 'images/gta6_beach.jpg', type: 'Gameplay', title: 'Vice Beach & Oceanfront Skyline', game: 'Grand Theft Auto VI' },
            { id: 6, sceneType: 'vice', seed: 407, imgUrl: 'images/gta6_highway.jpg', type: 'Gameplay', title: 'Kelly County & VCI Airport Expressway', game: 'Grand Theft Auto VI' },
            { id: 7, sceneType: 'vice', seed: 408, imgUrl: 'images/gta6_lucia.jpg', type: 'Trailers', title: 'Lucia & Jason — Vice City Getaway', game: 'Grand Theft Auto VI' },
            { id: 8, sceneType: 'gtao', seed: 409, imgUrl: 'images/gtao_supercar.jpg', type: 'Gameplay', title: 'Los Santos Boulevard Supercar Pursuit', game: 'GTA Online' },
            { id: 9, sceneType: 'gtao', seed: 410, imgUrl: 'images/gtao_chopper.jpg', type: 'Gameplay', title: 'Downtown Los Santos Tactical Chopper Extraction', game: 'GTA Online' },
            { id: 10, sceneType: 'max', seed: 411, imgUrl: 'images/max_payne_noir.jpg', type: 'Gameplay', title: 'São Paulo Corridors — Noir Shadows', game: 'Max Payne 3' },
            { id: 11, sceneType: 'max', seed: 412, imgUrl: 'images/max_payne_shootout.jpg', type: 'Trailers', title: 'Branco Headquarters — Bullet Time Standoff', game: 'Max Payne 3' },
            { id: 12, sceneType: 'rdr2', seed: 413, imgUrl: 'images/rdr2_frontier.jpg', type: 'Gameplay', title: 'New Hanover Frontier & Morning Mist', game: 'Red Dead Redemption II' },
            { id: 13, sceneType: 'rdr2', seed: 414, imgUrl: 'images/rdr2_campfire.jpg', type: 'Gameplay', title: 'Van der Linde Gang Campfire', game: 'Red Dead Redemption II' },
            { id: 14, sceneType: 'rdr2', seed: 415, imgUrl: 'images/rdr2_valley.jpg', type: 'Gameplay', title: 'Dakota River Valley & Grizzlies', game: 'Red Dead Redemption II' },
            { id: 15, sceneType: 'rdr2', seed: 416, imgUrl: 'images/rdr2_horses.jpg', type: 'Trailers', title: 'Wild Mustangs at Golden Hour', game: 'Red Dead Redemption II' },
            { id: 16, sceneType: 'rdr2', seed: 417, imgUrl: 'images/rdr2_gang.jpg', type: 'Trailers', title: 'Arthur, Dutch & Charles in Valentine', game: 'Red Dead Redemption II' },
            { id: 17, sceneType: 'rdr2', seed: 418, imgUrl: 'images/rdr2_canoe.jpg', type: 'Gameplay', title: 'Flat Iron Lake Morning Mist', game: 'Red Dead Redemption II' },
            { id: 18, sceneType: 'rdr2', seed: 419, imgUrl: 'images/rdr2_ride.jpg', type: 'Gameplay', title: 'Heartlands Outlaw Charge', game: 'Red Dead Redemption II' },
            { id: 19, sceneType: 'rdr2', seed: 420, imgUrl: 'images/rdr2_sadie.jpg', type: 'Trailers', title: 'Sadie Adler — Frontier Gunslinger', game: 'Red Dead Redemption II' }
        ];

        function renderGallery(filter = 'All') {
            document.querySelectorAll('.gal-filter-btn').forEach(btn => {
                const label = btn.textContent.trim();
                const isActive = (filter === 'All' && label === 'All Media') || label === filter;
                btn.className = isActive
                    ? 'gal-filter-btn px-4 py-2 rounded-xl bg-rockstar-gold text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer'
                    : 'gal-filter-btn px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-bold text-xs uppercase tracking-wider cursor-pointer';
            });
            const list = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.type === filter);
            const grid = document.getElementById('gallery-grid');
            grid.innerHTML = list.map(item => `
                <div onclick="openGalleryLightbox(${item.id})" class="group relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-rockstar-gold/70 cursor-pointer shadow-xl">
                    <div class="relative aspect-video bg-black overflow-hidden">
                        <canvas id="gal-canvas-${item.id}" data-scene="${item.sceneType}" data-seed="${item.seed}" class="hidden w-full h-full object-cover"></canvas>
                        <img
                            src="${item.imgUrl}"
                            onload="handleMediaImgLoad(this)"
                            onerror="handleMediaImgError(this, '', '${item.sceneType}', ${item.seed})"
                            alt="${item.title}"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 border border-white/15 text-[9px] font-mono uppercase tracking-wider text-rockstar-gold">${item.type}</span>
                    </div>
                    <div class="p-4 flex items-center justify-between gap-3">
                        <div class="min-w-0">
                            <div class="text-[10px] font-mono text-rockstar-gold uppercase">${item.game}</div>
                            <div class="text-sm font-extrabold text-white truncate mt-0.5">${item.title}</div>
                        </div>
                        <span class="w-9 h-9 rounded-lg bg-white/10 group-hover:bg-rockstar-gold group-hover:text-black flex items-center justify-center text-xs transition-colors shrink-0">
                            <i class="fa-solid fa-expand"></i>
                        </span>
                    </div>
                </div>
            `).join('');
            paintAllFallbackCanvases();
        }

        function openGalleryLightbox(id) {
            const item = GALLERY_ITEMS.find(i => i.id === id) || GALLERY_ITEMS[0];
            AppState.activeLightboxItem = item;
            document.getElementById('lightbox-title').textContent = item.title;
            document.getElementById('lightbox-subtitle').textContent = `${item.game} // 3840 x 2160 UHD EXPORT READY`;

            const webImg = document.getElementById('lightbox-web-img');
            const lbCanvas = document.getElementById('lightbox-canvas') || document.createElement('canvas');
            const customImg = document.getElementById('lightbox-custom-img');

            customImg.classList.add('hidden');
            lbCanvas.classList.add('hidden');
            renderWorldKeyArt(lbCanvas, item.sceneType, item.seed || (item.id + 20));

            webImg.style.display = 'block';
            webImg.onerror = () => {
                webImg.classList.add('hidden');
                lbCanvas.classList.remove('hidden');
            };
            webImg.src = item.imgUrl;
            webImg.classList.remove('hidden');
            openModal('lightbox-modal');
        }

        // Custom Snapmatic Image Upload Previewer
        document.getElementById('snapmatic-upload-input')?.addEventListener('change', e => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = ev => {
                AppState.activeLightboxItem = { title: file.name, customDataUrl: ev.target.result };
                document.getElementById('lightbox-title').textContent = `Snapmatic Preview: ${file.name}`;
                document.getElementById('lightbox-subtitle').textContent = 'CUSTOM SNAPMATIC FRAME // 4K EXPORT READY';
                const webImg = document.getElementById('lightbox-web-img');
                const lbCanvas = document.getElementById('lightbox-canvas') || document.createElement('canvas');
                const customImg = document.getElementById('lightbox-custom-img');
                webImg.classList.add('hidden');
                lbCanvas.classList.add('hidden');
                customImg.src = ev.target.result;
                customImg.classList.remove('hidden');
                openModal('lightbox-modal');
            };
            reader.readAsDataURL(file);
        });

        function export4KWallpaper() {
            const exportCanvas = document.createElement('canvas');
            exportCanvas.width = 3840;
            exportCanvas.height = 2160;
            const ctx = exportCanvas?.getContext('2d');

            const item = AppState.activeLightboxItem || GALLERY_ITEMS[0];
            const webImg = document.getElementById('lightbox-web-img');
            if (item && item.customDataUrl) {
                const img = document.getElementById('lightbox-custom-img');
                ctx.drawImage(img, 0, 0, 3840, 2160);
            } else if (webImg && !webImg.classList.contains('hidden') && webImg.complete && webImg.naturalWidth > 0) {
                ctx.drawImage(webImg, 0, 0, 3840, 2160);
            } else {
                const temp = document.createElement('canvas');
                renderWorldKeyArt(temp, item.sceneType || 'rdr2', (item.id || 0) + 20);
                ctx.drawImage(temp, 0, 0, 3840, 2160);
            }

            // Crisp R* Gold Corner Watermark
            ctx.fillStyle = '#fcaf17';
            ctx.fillRect(3540, 1860, 180, 180);
            ctx.fillStyle = '#060609';
            ctx.font = '900 105px Inter, sans-serif';
            ctx.fillText('R*', 3568, 1988);

            const link = document.createElement('a');
            link.download = `Rockstar_4K_Wallpaper_${Date.now()}.png`;
            link.href = exportCanvas.toDataURL('image/png');
            link.click();
            showToast('4K UHD Wallpaper (3840x2160) Downloaded!');
        }

        /**
         * DEAD EYE / BULLET-TIME, WANTED STARS & CLASSIC CHEAT CODES
         */
        function engageDeadEye() {
            if (AppState.isDeadEye) return;
            AppState.isDeadEye = true;
            AppState.timeScale = 0.2;
            document.body.classList.add('deadeye-active');
            document.getElementById('reticle-ring').setAttribute('stroke', '#ef4444');
            document.getElementById('reticle-dot').setAttribute('fill', '#ef4444');
            SoundEngine.playDeadEyePulse();
        }

        function disengageDeadEye() {
            if (!AppState.isDeadEye) return;
            AppState.isDeadEye = false;
            AppState.timeScale = 1.0;
            document.body.classList.remove('deadeye-active');
            const w = WORLDS[AppState.currentWorld];
            document.getElementById('reticle-ring').setAttribute('stroke', w.reticleColor);
            document.getElementById('reticle-dot').setAttribute('fill', w.reticleColor);
        }

        // Hold Left Mouse Button or Spacebar for Dead Eye
        window.addEventListener('mousedown', e => {
            if (e.button === 0 && !e.target.closest('button, a, input, label, iframe')) {
                engageDeadEye();
            }
        });
        window.addEventListener('mouseup', disengageDeadEye);

        document.getElementById('btn-deadeye-hud')?.addEventListener('mousedown', engageDeadEye);
        document.getElementById('btn-deadeye-hud')?.addEventListener('mouseup', disengageDeadEye);

        // Wanted Stars Interactive Toggle
        function setWantedLevel(stars) {
            AppState.wantedLevel = stars;
            document.querySelectorAll('.wanted-star').forEach((el, idx) => {
                if (idx < stars) {
                    el.classList.remove('text-zinc-600');
                    el.classList.add('text-rockstar-gold', 'animate-pulse');
                } else {
                    el.classList.add('text-zinc-600');
                    el.classList.remove('text-rockstar-gold', 'animate-pulse');
                }
            });
            document.body.classList.toggle('wanted-active', stars > 0);
            SoundEngine.playConfirmTone();
        }

        document.querySelectorAll('.wanted-star').forEach(btn => {
            btn.addEventListener('click', () => {
                const star = Number(btn.dataset.star);
                setWantedLevel(AppState.wantedLevel === star ? 0 : star);
            });
        });

        // Cheat Banner & Keyboard Listener
        function triggerCheatBanner(text) {
            const banner = document.getElementById('cheat-banner');
            document.getElementById('cheat-banner-text').textContent = text;
            banner.classList.add('active');
            SoundEngine.playConfirmTone();
            setTimeout(() => banner.classList.remove('active'), 3600);
        }

        window.addEventListener('keydown', e => {
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

            if (/^[a-zA-Z]$/.test(e.key)) {
                AppState.cheatBuffer = (AppState.cheatBuffer + e.key.toUpperCase()).slice(-16);
                if (AppState.cheatBuffer.endsWith('HESOYAM')) {
                    AppState.cheatBuffer = '';
                    AppState.cash += 250000;
                    document.getElementById('hud-cash-display').textContent = '$' + AppState.cash.toLocaleString();
                    triggerCheatBanner('HEALTH, ARMOR & +$250,000');
                } else if (AppState.cheatBuffer.endsWith('LEAVEMEALONE')) {
                    AppState.cheatBuffer = '';
                    setWantedLevel(0);
                    triggerCheatBanner('WANTED LEVEL CLEARED');
                } else if (AppState.cheatBuffer.endsWith('DEADEYE')) {
                    AppState.cheatBuffer = '';
                    engageDeadEye();
                    triggerCheatBanner('MAX DEAD EYE LEVEL ENGAGED');
                    setTimeout(disengageDeadEye, 3200);
                } else if (AppState.cheatBuffer.endsWith('ROCKSTAR')) {
                    AppState.cheatBuffer = '';
                    setWantedLevel(5);
                    triggerCheatBanner('5-STAR WANTED LEVEL // ALL STARS');
                }
            }

            if (e.code === 'Space') {
                e.preventDefault();
                engageDeadEye();
            } else if (e.key === '1') {
                switchWorld(0);
            } else if (e.key === '2') {
                switchWorld(1);
            } else if (e.key === '3') {
                switchWorld(2);
            } else if (e.key === '4') {
                switchWorld(3);
            } else if (e.key === 'Escape') {
                closeTrailerModal();
                ['store-modal', 'lightbox-modal', 'socialclub-modal'].forEach(closeModal);
                toggleGamesDrawer(false);
            }
        });

        window.addEventListener('keyup', e => {
            if (e.code === 'Space') disengageDeadEye();
        });

        // Custom Reticle Pointer Follow
        window.addEventListener('mousemove', e => {
            AppState.mouse.x = e.clientX;
            AppState.mouse.y = e.clientY;
            const reticle = document.getElementById('custom-reticle');
            if (reticle) {
                reticle.style.left = `${e.clientX}px`;
                reticle.style.top = `${e.clientY}px`;
            }
        });

        /**
         * MODAL HELPERS
         */
        function openModal(id) {
            document.getElementById(id).classList.remove('hidden');
        }
        function closeModal(id) {
            document.getElementById(id).classList.add('hidden');
        }
        function openStoreModal(title) {
            document.getElementById('store-modal-title').textContent = title;
            openModal('store-modal');
            SoundEngine.playConfirmTone();
        }

        /**
         * ZERO-CLICK AUTOMATIC INTRO & WINDOW ONLOAD INITIALIZATION
         */
        function runAutoCinematicIntro() {
            const splash = document.getElementById('intro-splash');
            if (!splash) return;
            setTimeout(() => {
                splash.style.opacity = '0';
                setTimeout(() => splash.remove(), 550);
            }, 1550);
        }

        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('visible');
            });
        }, { threshold: 0.12 });

        window.addEventListener('resize', resizeHeroCanvas);

        window.onload = function () {
            try { runAutoCinematicIntro(); } catch (e) {}
            try { resizeHeroCanvas(); } catch (e) {}
            try { initTrailers(); } catch (e) {}
            try { initGamesCatalog(); } catch (e) {}
            try { renderNewswire('All'); } catch (e) {}
            try { renderGallery('All'); } catch (e) {}
            try { switchWorld(0); } catch (e) {}

            document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));
            try { requestAnimationFrame(renderHeroCanvas); } catch (e) {}
        };
    
;

(function(){try{
var $=function(q){return document.querySelector(q)};
function hide(e){if(e)e.style.display='none'}
var c=$('#hud-cash-display');hide(c&&c.parentElement);
hide($('#btn-deadeye-hud'));
var rt=$('#btn-radio-toggle');hide(rt&&rt.closest('.glass-panel'));
var kb=$('#hero-section kbd');hide(kb&&kb.parentElement&&kb.parentElement.parentElement);
hide($('#hero-theater-scroll-btn'));
var up=$('#snapmatic-upload-input');hide(up&&up.closest('label'));
var amb=[].slice.call(document.querySelectorAll('span')).filter(function(x){return x.textContent.trim()==='Ambilight Sync Engine'})[0];hide(amb&&amb.parentElement);
var ws=$('.world-switch-btn');if(ws)ws.parentElement.classList.add('ws-row');
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,sd=navigator.connection&&navigator.connection.saveData;
function go(){if(rm||sd||typeof AppState==='undefined'||AppState.ambientReelActive)return;var b=$('#btn-ambient-reel');if(b)b.click()}

}catch(e){console.warn('clean-pass',e)}})();

;

(function(){try{
var h=document.querySelector('header'),b=document.getElementById('m-burger'),m=document.getElementById('m-menu');
function sc(){h.classList.toggle('solid',scrollY>40)}addEventListener('scroll',sc,{passive:true});sc();
b.addEventListener('click',function(){var o=m.classList.toggle('hidden')===false;b.setAttribute('aria-expanded',o)});
m.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;if(a.id==='m-games'){e.preventDefault();if(typeof toggleGamesDrawer==='function')toggleGamesDrawer(true)}m.classList.add('hidden');b.setAttribute('aria-expanded','false')});
}catch(e){console.warn('nav-pass',e)}})();

;

(()=>{
const $=s=>document.querySelector(s),el=(t,p)=>Object.assign(document.createElement(t),p);
/* site music: bgmusic1.mp3, carries on from page to page */
const bgmusic1=new Audio('bgmusic1.mp3');bgmusic1.loop=true;
const label=on=>{AppState.radioPlaying=on;$('#nav-music-label').textContent=on?'MUSIC: ON':'MUSIC: OFF';$('#nav-music-icon').className='fa-solid text-rockstar-gold '+(on?'fa-volume-high':'fa-volume-xmark')};
const save=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},read=k=>{try{return sessionStorage.getItem(k)}catch(e){}};
const music=on=>{save('music',on?'on':'off');if(!on){bgmusic1.pause();return label(false)}bgmusic1.play().then(()=>label(true)).catch(()=>label(false))};
SoundEngine.toggleRadio=()=>music(!AppState.radioPlaying);
document.addEventListener('play',e=>{if(!e.target.muted&&AppState.radioPlaying)music(false)},true);
addEventListener('pagehide',()=>save('time',bgmusic1.currentTime));
bgmusic1.addEventListener('loadedmetadata',()=>{bgmusic1.currentTime=+read('time')||0},{once:true});
if(read('music')=='on')music(true);
window.jumpToTrailer=(f=>i=>document.getElementById('videos-section')?f(i):location.href='videos.html')(window.jumpToTrailer);
})();

// choosing a game outside Home opens Home
document.addEventListener('click',e=>{if(!document.getElementById('hero-section')&&e.target.closest('#games-catalog-grid button,#mega-drawer-grid button')?.getAttribute('onclick')?.includes('switchWorld')){e.stopPropagation();location.href='index.html'}},true);
