/**
 * SEU-Hub Mobile Application
 * JavaScript Logic for Mobile OS Interface
 */

class MobileOS {
    constructor() {
        this.currentScreen = 'home';
        this.currentApp = null;
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.projects = [];
        this.wallpapers = [];
        this.pageIndex = 0;
        this.totalPages = 2;
        
        this.init();
    }
    
    init() {
        this.loadProjects();
        this.loadPreferences();
        this.updateStatusBar();
    this.initHomeScreen();
    this.initPaging();
        this.initGestures();
        this.initBottomNav();
        this.initControlCenter();
        
        // Update time every minute
        setInterval(() => this.updateStatusBar(), 60000);
    }

    // Paging between home pages
    initPaging() {
        const pages = document.getElementById('homePages');
        const indicators = document.querySelectorAll('.page-indicators .indicator');
        if (!pages) return;

        const setPage = (idx) => {
            this.pageIndex = Math.max(0, Math.min(this.totalPages - 1, idx));
            pages.style.transform = `translateX(-${this.pageIndex * 50}%)`;
            // because width is 200% for 2 pages => each page shift is 50%
            indicators.forEach((dot, i) => dot.classList.toggle('active', i === this.pageIndex));
        };

        let startX = 0;
        let deltaX = 0;
        pages.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            deltaX = 0;
        }, { passive: true });

        pages.addEventListener('touchmove', (e) => {
            deltaX = e.touches[0].clientX - startX;
        }, { passive: true });

        pages.addEventListener('touchend', () => {
            if (deltaX < -50) setPage(this.pageIndex + 1);
            else if (deltaX > 50) setPage(this.pageIndex - 1);
            else setPage(this.pageIndex);
        });

        // Initialize
        setPage(0);
    }

    // Load projects from JSON
    async loadProjects() {
        try {
            const response = await fetch('../shared/projects.json');
            const data = await response.json();
            this.projects = data.projects || [];
            this.wallpapers = data.wallpapers || [];
        } catch (error) {
            console.error('Failed to load projects:', error);
            this.projects = [
                { id: 'subject-search', title: 'Subject Search', url: 'https://subjectsearch.tech/', icon: '📚', description: 'منصة للبحث عن المواد' },
                { id: 'gpa-calculator', title: 'GPA Calculator', url: 'https://fxrg.github.io/GPA-SEU/', icon: '📊', description: 'حاسبة معدل تراكمي' }
            ];
            this.wallpapers = [
                { id: 'default', name: 'افتراضي', gradient: 'linear-gradient(135deg, #0A6ED1 0%, #055AAB 50%, #2A2D36 100%)' }
            ];
        }
    }

    // Load preferences from localStorage
    loadPreferences() {
        const prefs = localStorage.getItem('seu-hub-mobile-prefs');
        if (prefs) {
            try {
                const parsed = JSON.parse(prefs);
                
                // Apply theme
                if (parsed.theme) {
                    this.applyTheme(parsed.theme, false);
                }
                
                // Apply language
                if (parsed.language) {
                    document.documentElement.setAttribute('lang', parsed.language);
                    document.documentElement.setAttribute('dir', parsed.language === 'ar' ? 'rtl' : 'ltr');
                    if (typeof applyTranslations === 'function') {
                        applyTranslations(parsed.language);
                    }
                }
                
                // Apply text size
                if (parsed.textSize) {
                    document.documentElement.style.fontSize = `${parsed.textSize}%`;
                }
                
                // Apply wallpaper
                if (parsed.wallpaper) {
                    this.applyWallpaper(parsed.wallpaper, false);
                }
            } catch (error) {
                console.error('Failed to load preferences:', error);
            }
        }
    }

    // Save preferences to localStorage
    savePreferences() {
        const prefs = {
            theme: document.documentElement.getAttribute('data-theme') || 'light',
            language: document.documentElement.getAttribute('lang') || 'ar',
            textSize: parseInt(document.documentElement.style.fontSize) || 100,
            wallpaper: this.currentWallpaper || 'default',
            notifications: localStorage.getItem('seu-hub-notifications') !== 'false'
        };
        localStorage.setItem('seu-hub-mobile-prefs', JSON.stringify(prefs));
    }

    // Control Center
    initControlCenter() {
        const statusBar = document.querySelector('.status-bar');
        const controlCenter = document.getElementById('controlCenter');
        const btnClose = document.getElementById('btnCloseControl');
        
        let startY = 0;
        let currentY = 0;

        // Swipe down from status bar to open
        statusBar.addEventListener('touchstart', (e) => {
            startY = e.touches[0].clientY;
        });

        statusBar.addEventListener('touchmove', (e) => {
            currentY = e.touches[0].clientY;
            const deltaY = currentY - startY;
            
            if (deltaY > 50 && startY < 50) {
                this.openControlCenter();
            }
        });

        // Close button
        btnClose.addEventListener('click', () => {
            this.closeControlCenter();
        });

        // Control tiles
        const tiles = document.querySelectorAll('.control-tile');
        tiles.forEach(tile => {
            tile.addEventListener('click', () => {
                tile.classList.toggle('active');
                const control = tile.dataset.control;
                this.handleControlToggle(control, tile.classList.contains('active'));
            });
        });

        // Brightness slider
        const brightnessSlider = document.getElementById('brightnessControl');
        const brightnessPercent = document.getElementById('brightnessPercent');
        if (brightnessSlider) {
            brightnessSlider.addEventListener('input', (e) => {
                brightnessPercent.textContent = `${e.target.value}%`;
            });
        }

        // Volume slider
        const volumeSlider = document.getElementById('volumeControl');
        const volumePercent = document.getElementById('volumePercent');
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => {
                volumePercent.textContent = `${e.target.value}%`;
            });
        }
    }

    openControlCenter() {
        const controlCenter = document.getElementById('controlCenter');
        controlCenter.classList.add('active');
    }

    closeControlCenter() {
        const controlCenter = document.getElementById('controlCenter');
        controlCenter.classList.remove('active');
    }

    handleControlToggle(control, isActive) {
        const messages = {
            'wifi': isActive ? 'تم تفعيل Wi-Fi 📶' : 'تم إيقاف Wi-Fi',
            'bluetooth': isActive ? 'تم تفعيل Bluetooth 🔵' : 'تم إيقاف Bluetooth',
            'airplane': isActive ? 'تم تفعيل وضع الطيران ✈️' : 'تم إيقاف وضع الطيران',
            'dnd': isActive ? 'تم تفعيل عدم الإزعاج 🌙' : 'تم إيقاف عدم الإزعاج'
        };
        
        if (messages[control]) {
            this.showToast(messages[control]);
        }
    }
    
    // Status Bar
    updateStatusBar() {
        const timeEl = document.getElementById('statusTime');
        if (timeEl) {
            const now = new Date();
            const time = now.toLocaleTimeString('ar-SA', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: false
            });
            timeEl.textContent = time;
        }
    }
    
    // Check and expand pages if needed
    checkPageExpansion() {
        const MAX_ICONS_PER_PAGE = 8;
        const allPages = document.querySelectorAll('.home-page');
        
        // Check if any page has more than max icons
        let needsExpansion = false;
        allPages.forEach(page => {
            const grid = page.querySelector('.app-grid-mobile');
            if (grid && grid.children.length > MAX_ICONS_PER_PAGE) {
                needsExpansion = true;
            }
        });
        
        if (needsExpansion) {
            const homePages = document.getElementById('homePages');
            const newPageIdx = allPages.length;
            
            // Create new page
            const newPage = document.createElement('div');
            newPage.className = 'home-page';
            newPage.dataset.page = newPageIdx;
            newPage.innerHTML = '<div class="app-grid-mobile"></div>';
            homePages.appendChild(newPage);
            
            // Update total pages
            this.totalPages = newPageIdx + 1;
            homePages.style.width = `${this.totalPages * 100}%`;
            
            // Move overflow icons to new page
            allPages.forEach(page => {
                const grid = page.querySelector('.app-grid-mobile');
                if (grid && grid.children.length > MAX_ICONS_PER_PAGE) {
                    const overflow = [...grid.children].slice(MAX_ICONS_PER_PAGE);
                    const newGrid = newPage.querySelector('.app-grid-mobile');
                    overflow.forEach(icon => newGrid.appendChild(icon));
                }
            });
            
            // Update page indicators
            const indicators = document.querySelector('.page-indicators');
            if (indicators) {
                const newIndicator = document.createElement('span');
                newIndicator.className = 'indicator';
                indicators.appendChild(newIndicator);
            }
            
            // Re-initialize home screen
            this.initHomeScreen();
        }
    }

    // Home Screen
    initHomeScreen() {
        const allPages = document.querySelectorAll('.home-page');
        
        // Setup drag/drop for each page
        allPages.forEach((page, pageIdx) => {
            const grid = page.querySelector('.app-grid-mobile');
            if (!grid) return;

            // Apply saved order for this page
            const saved = localStorage.getItem(`seu-hub-mobile-page${pageIdx}`);
            if (saved) {
                try {
                    const order = JSON.parse(saved);
                    order.forEach(appId => {
                        const el = grid.querySelector(`.app-icon-mobile[data-app="${appId}"]`);
                        if (el) grid.appendChild(el);
                    });
                } catch (e) { /* ignore */ }
            }

            // Click to open
            grid.querySelectorAll('.app-icon-mobile').forEach(icon => {
                icon.addEventListener('click', () => {
                    const appName = icon.dataset.app;
                    this.openApp(appName);
                });
            });

            // Touch drag & drop with cross-page support
            let dragIcon = null;
            let dragStart = { x: 0, y: 0 };
            let isDragging = false;
            let longPressTimer = null;

            const savePageOrder = (targetGrid) => {
                const pageEl = targetGrid.closest('.home-page');
                const idx = parseInt(pageEl.dataset.page);
                const order = [...targetGrid.querySelectorAll('.app-icon-mobile')].map(el => el.dataset.app);
                localStorage.setItem(`seu-hub-mobile-page${idx}`, JSON.stringify(order));
            };

            const getTargetGrid = (x, y) => {
                const pages = document.getElementById('homePages');
                if (!pages) return null;
                const allPgs = document.querySelectorAll('.home-page');
                const pageWidth = pages.offsetWidth / this.totalPages;
                const relX = x + (this.pageIndex * pageWidth);
                const targetPageIdx = Math.floor(relX / pageWidth);
                const targetPage = allPgs[targetPageIdx];
                return targetPage ? targetPage.querySelector('.app-grid-mobile') : null;
            };

            grid.querySelectorAll('.app-icon-mobile').forEach(icon => {
                icon.addEventListener('touchstart', (e) => {
                    const t = e.touches[0];
                    dragIcon = icon;
                    dragStart = { x: t.clientX, y: t.clientY };
                    isDragging = false;
                    
                    // Long press detection
                    longPressTimer = setTimeout(() => {
                        if (!isDragging && dragIcon) {
                            dragIcon.style.transform = 'scale(1.1)';
                            dragIcon.style.opacity = '0.8';
                        }
                    }, 300);
                }, { passive: true });

                icon.addEventListener('touchmove', (e) => {
                    const t = e.touches[0];
                    const dx = Math.abs(t.clientX - dragStart.x);
                    const dy = Math.abs(t.clientY - dragStart.y);
                    
                    if (!isDragging && (dx > 12 || dy > 12)) {
                        clearTimeout(longPressTimer);
                        isDragging = true;
                        dragIcon.classList.add('dragging');
                        dragIcon.style.transform = 'scale(1.1)';
                        dragIcon.style.opacity = '0.8';
                    }
                    
                    if (isDragging && dragIcon) {
                        e.preventDefault();
                        // Find target grid (could be different page)
                        const targetGrid = getTargetGrid(t.clientX, t.clientY);
                        if (targetGrid) {
                            const over = [...targetGrid.querySelectorAll('.app-icon-mobile')]
                                .find(el => {
                                    const rect = el.getBoundingClientRect();
                                    return t.clientX >= rect.left && t.clientX <= rect.right &&
                                           t.clientY >= rect.top && t.clientY <= rect.bottom;
                                });
                            
                            if (over && over !== dragIcon) {
                                targetGrid.insertBefore(dragIcon, over);
                            } else if (!targetGrid.contains(dragIcon) && targetGrid.children.length === 0) {
                                targetGrid.appendChild(dragIcon);
                            }
                        }
                    }
                }, { passive: false });

                icon.addEventListener('touchend', () => {
                    clearTimeout(longPressTimer);
                    if (isDragging && dragIcon) {
                        dragIcon.classList.remove('dragging');
                        dragIcon.style.transform = '';
                        dragIcon.style.opacity = '';
                        
                        // Save order for all affected pages
                        document.querySelectorAll('.home-page').forEach(p => {
                            const g = p.querySelector('.app-grid-mobile');
                            if (g && g.children.length > 0) savePageOrder(g);
                        });
                        
                        // Check if we need to expand pages
                        this.checkPageExpansion();
                    }
                    isDragging = false;
                    dragIcon = null;
                });

                icon.addEventListener('touchcancel', () => {
                    clearTimeout(longPressTimer);
                    if (dragIcon) {
                        dragIcon.classList.remove('dragging');
                        dragIcon.style.transform = '';
                        dragIcon.style.opacity = '';
                    }
                    isDragging = false;
                    dragIcon = null;
                });
            });
        });

        // Dock items
        document.querySelectorAll('.dock .dock-item').forEach(item => {
            item.addEventListener('click', () => {
                const appName = item.dataset.app;
                this.openApp(appName);
            });
        });
    }
    
    // Open App
    openApp(appName, options = {}) {
        const appConfig = this.getAppConfig(appName);
        
        if (!appConfig) {
            console.error('App not found:', appName);
            return;
        }
        
        if (appName === 'settings') {
            this.openSettings();
            return;
        }
        
        const appView = document.getElementById('appView');
        const appTitle = document.getElementById('appTitle');
        const appContent = document.getElementById('appContent');
        
        // Update title
        appTitle.textContent = appConfig.title;
        appTitle.setAttribute('data-i18n', appConfig.title);
        if (typeof applyTranslations === 'function') {
            applyTranslations(document.documentElement.getAttribute('lang') || 'ar');
        }
        
        // Load content
        if (appName === 'browser' && options.initialUrl) {
            appContent.innerHTML = `
                <iframe src="${options.initialUrl}" 
                        sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-top-navigation"
                        style="width: 100%; height: 100%; border: none;">
                </iframe>
                <div class="browser-error" style="display: none; padding: 40px 20px; text-align: center; color: #666; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 80%;">
                    <h3 style="font-size: 18px; margin-bottom: 10px;">⚠️ لا يمكن تحميل الصفحة</h3>
                    <p style="font-size: 14px; margin-bottom: 20px;">بعض المواقع تمنع عرضها داخل إطار</p>
                    <button class="btn-open-external" style="padding: 12px 24px; background: #0EA5E9; color: white; border: none; border-radius: 8px; font-size: 16px;">فتح خارجياً</button>
                </div>
            `;
            
            // Add error handling
            const iframe = appContent.querySelector('iframe');
            const errorDiv = appContent.querySelector('.browser-error');
            const btnExternal = appContent.querySelector('.btn-open-external');
            
            if (iframe) {
                iframe.addEventListener('error', () => {
                    if (errorDiv) {
                        errorDiv.style.display = 'block';
                        iframe.style.display = 'none';
                    }
                });
            }
            
            if (btnExternal) {
                btnExternal.addEventListener('click', () => {
                    window.open(options.initialUrl, '_blank');
                });
            }
        } else if (appConfig.url) {
            appContent.innerHTML = `
                <iframe src="${appConfig.url}" 
                        sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-top-navigation"
                        style="width: 100%; height: 100%; border: none;">
                </iframe>
                <div class="browser-error" style="display: none; padding: 40px 20px; text-align: center; color: #666; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 80%;">
                    <h3 style="font-size: 18px; margin-bottom: 10px;">⚠️ لا يمكن تحميل الصفحة</h3>
                    <p style="font-size: 14px; margin-bottom: 20px;">بعض المواقع تمنع عرضها داخل إطار</p>
                    <button class="btn-open-external" style="padding: 12px 24px; background: #0EA5E9; color: white; border: none; border-radius: 8px; font-size: 16px;">فتح خارجياً</button>
                </div>
            `;
            
            // Add error handling
            const iframe = appContent.querySelector('iframe');
            const errorDiv = appContent.querySelector('.browser-error');
            const btnExternal = appContent.querySelector('.btn-open-external');
            
            if (iframe) {
                iframe.addEventListener('error', () => {
                    if (errorDiv) {
                        errorDiv.style.display = 'block';
                        iframe.style.display = 'none';
                    }
                });
            }
            
            if (btnExternal) {
                btnExternal.addEventListener('click', () => {
                    window.open(appConfig.url, '_blank');
                });
            }
        } else {
            appContent.innerHTML = appConfig.content || '<div class="loading"><div class="spinner"></div></div>';
        }
        
        // Show app view
        this.showScreen('app');
        this.currentApp = appName;

        // Initialize store listeners if needed
        if (appName === 'app-store') {
            this.initializeStoreMobile();
        }
        
        // Show toast
        this.showToast(`تم فتح ${appConfig.title}`);
    }
    
    getAppConfig(appName) {
        const apps = {
            'subject-search': {
                title: 'Subject Search',
                url: 'https://subjectsearch.tech/',
                icon: '📚'
            },
            'gpa-seu': {
                title: 'GPA Calculator',
                url: 'https://fxrg.github.io/GPA-SEU/',
                icon: '📊'
            },
            'browser': {
                title: 'Browser',
                url: 'https://www.wikipedia.org',
                icon: '🌐'
            },
            'app-store': {
                title: 'App Store',
                icon: '🛍️',
                content: this.createStoreContent()
            }
        };
        
        return apps[appName];
    }
    
    // Settings
    openSettings() {
        const settingsScreen = document.getElementById('settingsScreen');
        const homeScreen = document.getElementById('homeScreen');
        
           if (!settingsScreen || !homeScreen) {
               console.error('Settings screen elements not found');
               return;
           }
       
           homeScreen.classList.remove('active');
           settingsScreen.classList.add('active');
           this.currentScreen = 'settings';
       
           // Initialize settings listeners only once
           if (!this.settingsInitialized) {
               this.initializeSettingsListeners();
               this.settingsInitialized = true;
           }
       
           // Update active states based on current preferences
           this.updateSettingsUI();
       
           // Back button
           const btnBackSettings = document.getElementById('btnBackSettings');
           if (btnBackSettings) {
               btnBackSettings.onclick = () => {
                   this.closeSettings();
               };
           }
    }

       updateSettingsUI() {
           // Update theme button active state
           const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
           const themeButtons = document.querySelectorAll('.theme-btn-mobile');
           themeButtons.forEach(btn => {
               if (btn.dataset.theme === currentTheme) {
                   btn.classList.add('active');
               } else {
                   btn.classList.remove('active');
               }
           });
       
           // Update language button active state
           const currentLang = document.documentElement.getAttribute('lang') || 'ar';
           const langButtons = document.querySelectorAll('.lang-btn-mobile');
           langButtons.forEach(btn => {
               if (btn.dataset.lang === currentLang) {
                   btn.classList.add('active');
               } else {
                   btn.classList.remove('active');
               }
           });
       
           // Update wallpaper active state
           const wallpaperOptions = document.querySelectorAll('.wallpaper-option-mobile');
           wallpaperOptions.forEach(opt => {
               if (opt.dataset.wallpaper === this.currentWallpaper) {
                   opt.classList.add('active');
               } else {
                   opt.classList.remove('active');
               }
           });
       }
   
       closeSettings() {
           const settingsScreen = document.getElementById('settingsScreen');
           const homeScreen = document.getElementById('homeScreen');
       
           settingsScreen.classList.remove('active');
           homeScreen.classList.add('active');
           this.currentScreen = 'home';
       }
   
    // Store (Mobile)
    createStoreContent() {
        const currentLang = document.documentElement.getAttribute('lang') || 'ar';
        return `
            <div style="padding:16px;">
                <h3 style="margin-bottom:8px;">متجر تطبيقات SEU-Hub</h3>
                <p style="color:#555A66; font-size:13px; margin-bottom:12px;">افتح المشاريع في المتصفح أو ثبّت اختصاراً على الشاشة.</p>
                <div style="display:flex; flex-direction:column; gap:12px;">
                    ${this.projects.map(p => `
                        <div class="store-card-m" data-url="${p.url}" style="display:flex; align-items:center; gap:12px; background:#F7F8FA; border:1px solid #E6E7EB; border-radius:12px; padding:12px;">
                            <div style="font-size:28px;">${p.icon}</div>
                            <div style="flex:1;">
                                <div style="font-weight:600;">${currentLang === 'ar' ? p.titleAr || p.title : p.title}</div>
                                <div style="font-size:13px; color:#666;">${currentLang === 'ar' ? p.description : p.descriptionEn || p.description}</div>
                            </div>
                            <div style="display:flex; gap:8px;">
                                <button class="btn-open-m" style="padding:8px 12px; border-radius:8px; border:1px solid #0A6ED1; color:#0A6ED1; background:white;">فتح</button>
                                <button class="btn-install-m" style="padding:8px 12px; border-radius:8px; border:1px solid #0A6ED1; background:#0A6ED1; color:white;">تثبيت</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    initializeStoreMobile() {
        const root = document.getElementById('appContent');
        if (!root) return;
        root.querySelectorAll('.btn-open-m').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.store-card-m');
                const url = card.dataset.url;
                this.openApp('browser', { initialUrl: url });
            });
        });
        root.querySelectorAll('.btn-install-m').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.store-card-m');
                const url = card.dataset.url;
                const title = card.querySelector('div:nth-child(2) div:first-child').textContent;
                this.addHomeShortcut({ title, url });
                this.showToast(`تم تثبيت ${title} على الشاشة`);
            });
        });
    }

    addHomeShortcut({ title, url }) {
        const grid = document.querySelector('.app-grid-mobile');
        if (!grid) return;
        const icon = document.createElement('div');
        icon.className = 'app-icon-mobile';
        icon.dataset.app = 'browser';
        icon.dataset.url = url;
        icon.innerHTML = `
            <div class="app-icon-image">
                <svg width="56" height="56" viewBox="0 0 48 48">
                    <rect width="48" height="48" rx="12" fill="#0EA5E9"/>
                    <circle cx="24" cy="24" r="10" stroke="white" stroke-width="2" fill="none"/>
                    <path d="M14 24h20M24 14v20" stroke="white" stroke-width="2"/>
                </svg>
            </div>
            <span class="app-name">${title}</span>
        `;
        grid.appendChild(icon);
        icon.addEventListener('click', () => this.openApp('browser', { initialUrl: url }));
    }

    initializeSettingsListeners() {
        // Theme buttons
        const themeButtons = document.querySelectorAll('.theme-btn-mobile');
        themeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                themeButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const theme = btn.dataset.theme;
                this.applyTheme(theme, true);
            });
        });

        // Language buttons
        const langButtons = document.querySelectorAll('.lang-btn-mobile');
        langButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                langButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const lang = btn.dataset.lang;
                document.documentElement.setAttribute('lang', lang);
                document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
                
                // Apply translations to all interface elements
                if (typeof applyTranslations === 'function') {
                    applyTranslations(lang);
                }
                
                this.savePreferences();
                this.showToast(lang === 'ar' ? 'تم التبديل للعربية 🌐' : 'Switched to English 🌐');
            });
        });

        // Wallpaper selector
        const wallpaperOptions = document.querySelectorAll('.wallpaper-option-mobile');
        wallpaperOptions.forEach(option => {
            option.addEventListener('click', () => {
                wallpaperOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                const wallpaperId = option.dataset.wallpaper;
                this.applyWallpaper(wallpaperId, true);
            });
        });

        // Text size slider
        const textSlider = document.querySelector('.text-size-slider-mobile');
        const textSizeValue = document.getElementById('textSizeValue');
        if (textSlider && textSizeValue) {
            textSlider.addEventListener('input', (e) => {
                const value = e.target.value;
                const sizes = {
                    '75': 'صغير',
                    '100': 'متوسط',
                    '125': 'كبير',
                    '150': 'كبير جداً'
                };
                textSizeValue.textContent = sizes[value] || 'متوسط';
                document.documentElement.style.fontSize = `${value}%`;
                this.savePreferences();
            });
        }

        // Brightness slider
        const brightnessSlider = document.querySelector('.brightness-slider');
        const brightnessValue = document.getElementById('brightnessValue');
        if (brightnessSlider && brightnessValue) {
            brightnessSlider.addEventListener('input', (e) => {
                brightnessValue.textContent = `${e.target.value}%`;
            });
        }

        // Notification toggle
        const notifToggle = document.querySelector('.notif-toggle-mobile');
        if (notifToggle) {
            notifToggle.addEventListener('change', (e) => {
                localStorage.setItem('seu-hub-notifications', e.target.checked);
                this.savePreferences();
                if (e.target.checked) {
                    this.showToast('تم تفعيل الإشعارات 🔔');
                } else {
                    this.showToast('تم إيقاف الإشعارات 🔕');
                }
            });
        }
    }

    applyWallpaper(wallpaperId, save = true) {
        const wallpaper = this.wallpapers.find(w => w.id === wallpaperId);
        if (wallpaper) {
            const wallpaperEl = document.querySelector('.wallpaper-mobile');
            if (wallpaperEl) {
                wallpaperEl.style.background = wallpaper.gradient;
                this.currentWallpaper = wallpaperId;
                if (save) {
                    this.savePreferences();
                    this.showToast(`تم تغيير الخلفية: ${wallpaper.name} 🎨`);
                }
            }
        }
    }

    applyTheme(theme, save = true) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (save) {
                this.showToast('تم تفعيل الوضع الداكن 🌙');
                this.savePreferences();
            }
        } else if (theme === 'light') {
            document.documentElement.removeAttribute('data-theme');
            if (save) {
                this.showToast('تم تفعيل الوضع الفاتح ☀️');
                this.savePreferences();
            }
        } else {
            // Auto theme based on time
            const hour = new Date().getHours();
            if (hour >= 18 || hour < 6) {
                document.documentElement.setAttribute('data-theme', 'dark');
            } else {
                document.documentElement.removeAttribute('data-theme');
            }
            if (save) {
                this.showToast('تم تفعيل الوضع التلقائي 🌗');
                this.savePreferences();
            }
        }
    }
    
    closeSettings() {
        const settingsScreen = document.getElementById('settingsScreen');
        const homeScreen = document.getElementById('homeScreen');
        
        settingsScreen.classList.remove('active');
        homeScreen.classList.add('active');
        this.currentScreen = 'home';
    }
    
    // Screen Management
    showScreen(screenName) {
        const homeScreen = document.getElementById('homeScreen');
        const appView = document.getElementById('appView');
        const settingsScreen = document.getElementById('settingsScreen');
        
        // Hide all
        homeScreen.classList.remove('active');
        appView.classList.remove('active');
        settingsScreen.classList.remove('active');
        
        // Show requested
        if (screenName === 'home') {
            homeScreen.classList.add('active');
        } else if (screenName === 'app') {
            appView.classList.add('active');
        } else if (screenName === 'settings') {
            settingsScreen.classList.add('active');
        }
        
        this.currentScreen = screenName;
    }
    
    // Gestures
    initGestures() {
        const screenContainer = document.querySelector('.screen-container');
        
        screenContainer.addEventListener('touchstart', (e) => {
            this.touchStartX = e.touches[0].clientX;
            this.touchStartY = e.touches[0].clientY;
        });
        
        screenContainer.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            
            const deltaX = touchEndX - this.touchStartX;
            const deltaY = touchEndY - this.touchStartY;
            
            // Swipe right to go back (for RTL)
            if (deltaX < -100 && Math.abs(deltaY) < 50) {
                if (this.currentScreen === 'app') {
                    this.closeApp();
                } else if (this.currentScreen === 'settings') {
                    this.closeSettings();
                }
            }
            
            // Swipe down from top to show notification center (future feature)
            if (deltaY > 100 && this.touchStartY < 100) {
                // TODO: Show notification center
            }
        });
        
        // Back button handlers
        const btnBack = document.getElementById('btnBack');
        btnBack.addEventListener('click', () => {
            this.closeApp();
        });
    }
    
    closeApp() {
        const appView = document.getElementById('appView');
        const appContent = document.getElementById('appContent');
        
        // Clear content
        appContent.innerHTML = '';
        
        // Show home
        this.showScreen('home');
        this.currentApp = null;
    }
    
    // Bottom Navigation
    initBottomNav() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                // Remove active from all
                navItems.forEach(i => i.classList.remove('active'));
                
                // Add active to clicked
                item.classList.add('active');
                
                const tab = item.dataset.tab;
                this.switchTab(tab);
            });
        });
    }
    
    switchTab(tab) {
        const appContent = document.getElementById('appContent');
        
        if (tab === 'home') {
            if (this.currentApp === 'subject-search') {
                appContent.querySelector('iframe').src = 'https://subjectsearch.tech/';
            } else if (this.currentApp === 'gpa-seu') {
                appContent.querySelector('iframe').src = 'https://fxrg.github.io/GPA-SEU/';
            }
        } else if (tab === 'search') {
            this.showSearchTab();
        } else if (tab === 'profile') {
            this.showProfileTab();
        }
    }
    
    showSearchTab() {
        const appContent = document.getElementById('appContent');
        appContent.innerHTML = `
            <div style="padding: 24px;">
                <div style="margin-bottom: 16px;">
                    <input type="text" 
                           placeholder="ابحث عن مادة..." 
                           style="width: 100%; padding: 12px; border: 2px solid #E6E7EB; border-radius: 8px; font-size: 16px; font-family: var(--font-primary);">
                </div>
                <div style="color: #555A66; text-align: center; padding: 48px 0;">
                    <svg width="64" height="64" viewBox="0 0 24 24" style="margin: 0 auto 16px; opacity: 0.5;">
                        <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2" fill="none"/>
                        <path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    <p>ابحث عن المواد والمحاضرين</p>
                </div>
            </div>
        `;
    }
    
    showProfileTab() {
        const appContent = document.getElementById('appContent');
        appContent.innerHTML = `
            <div style="padding: 24px;">
                <div style="text-align: center; margin-bottom: 24px;">
                    <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #0A6ED1, #3B8DE0); margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; color: white; font-size: 32px; font-weight: 700;">
                        ط
                    </div>
                    <h3 style="font-size: 20px; font-weight: 600; margin-bottom: 4px;">الطالب</h3>
                    <p style="color: #555A66; font-size: 14px;">طالب في الجامعة السعودية الإلكترونية</p>
                </div>
                
                <div style="background: #F3F4F6; border-radius: 12px; padding: 16px; margin-bottom: 16px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                        <span style="color: #555A66;">المعدل التراكمي</span>
                        <span style="font-weight: 600;">--</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                        <span style="color: #555A66;">الساعات المكتملة</span>
                        <span style="font-weight: 600;">--</span>
                    </div>
                    <div style="display: flex; justify-content: space-between;">
                        <span style="color: #555A66;">الساعات المتبقية</span>
                        <span style="font-weight: 600;">--</span>
                    </div>
                </div>
                
                <button style="width: 100%; background: #0A6ED1; color: white; border: none; padding: 14px; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer;">
                    تحديث البيانات
                </button>
            </div>
        `;
    }
    
    // Toast Notification
    showToast(message, duration = 2000) {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }
        
        // Create new toast
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        // Auto remove
        setTimeout(() => {
            toast.style.animation = 'slideUpToast 0.3s ease-out reverse';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
    
    // Haptic Feedback (if supported)
    vibrate(duration = 10) {
        if ('vibrate' in navigator) {
            navigator.vibrate(duration);
        }
    }
}

// Initialize Mobile OS
const mobileOS = new MobileOS();

// Prevent default behaviors
document.addEventListener('touchmove', (e) => {
    // Allow scrolling within app content
    if (!e.target.closest('.app-content') && !e.target.closest('.settings-content')) {
        e.preventDefault();
    }
}, { passive: false });

// Handle device orientation
window.addEventListener('orientationchange', () => {
    // Reload on orientation change for better UX
    setTimeout(() => {
        window.location.reload();
    }, 100);
});

// PWA Install Prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Show custom install button (optional)
    mobileOS.showToast('يمكنك تثبيت التطبيق على الشاشة الرئيسية', 3000);
});

// Service Worker Registration (for PWA)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // TODO: Register service worker when ready
        // navigator.serviceWorker.register('/sw.js');
    });
}

// Welcome message
setTimeout(() => {
    mobileOS.showToast('مرحباً بك في SEU-Hub', 2000);
}, 500);
