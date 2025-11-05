/**
 * SEU-Hub Desktop Application
 * JavaScript Logic for Windows OS Interface
 */

class DesktopOS {
    constructor() {
        this.windows = [];
        this.activeWindow = null;
        this.windowIdCounter = 0;
        this.zIndexCounter = 100;
        this.projects = [];
        this.wallpapers = [];
        
        this.init();
    }
    
    init() {
        this.loadProjects();
        this.loadPreferences();
        this.initTaskbar();
        this.initStartMenu();
        this.initNotificationCenter();
        this.initDesktopIcons();
        this.updateClock();
        
        // Close menus when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.start-menu') && !e.target.closest('.start-btn')) {
                this.closeStartMenu();
            }
            if (!e.target.closest('.notification-center') && !e.target.closest('#notificationBtn')) {
                this.closeNotificationCenter();
            }
        });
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
            // Fallback to hardcoded data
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
        const prefs = localStorage.getItem('seu-hub-desktop-prefs');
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
        localStorage.setItem('seu-hub-desktop-prefs', JSON.stringify(prefs));
    }
    
    // Taskbar Management
    initTaskbar() {
        const startBtn = document.getElementById('startBtn');
        startBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleStartMenu();
        });
        
        const notificationBtn = document.getElementById('notificationBtn');
        notificationBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleNotificationCenter();
        });
        
        const taskbarSearch = document.getElementById('taskbarSearch');
        taskbarSearch.addEventListener('focus', () => {
            this.openStartMenu();
        });
    }
    
    // Start Menu
    initStartMenu() {
        const appTiles = document.querySelectorAll('.app-tile, .app-list-item');
        appTiles.forEach(tile => {
            tile.addEventListener('click', () => {
                const appName = tile.dataset.app;
                this.openApp(appName);
                this.closeStartMenu();
            });
        });
        
        const startSearch = document.getElementById('startSearch');
        startSearch.addEventListener('input', (e) => {
            this.searchApps(e.target.value);
        });
    }
    
    toggleStartMenu() {
        const startMenu = document.getElementById('startMenu');
        startMenu.classList.toggle('active');
    }
    
    openStartMenu() {
        const startMenu = document.getElementById('startMenu');
        startMenu.classList.add('active');
    }
    
    closeStartMenu() {
        const startMenu = document.getElementById('startMenu');
        startMenu.classList.remove('active');
    }
    
    searchApps(query) {
        const appTiles = document.querySelectorAll('.app-tile, .app-list-item');
        const lowerQuery = query.toLowerCase();
        
        appTiles.forEach(tile => {
            const text = tile.textContent.toLowerCase();
            tile.style.display = text.includes(lowerQuery) ? '' : 'none';
        });
    }
    
    // Notification Center
    initNotificationCenter() {
        const clearBtn = document.querySelector('.btn-clear-all');
        clearBtn.addEventListener('click', () => {
            this.clearNotifications();
        });
    }
    
    toggleNotificationCenter() {
        const notificationCenter = document.getElementById('notificationCenter');
        notificationCenter.classList.toggle('active');
    }
    
    closeNotificationCenter() {
        const notificationCenter = document.getElementById('notificationCenter');
        notificationCenter.classList.remove('active');
    }
    
    addNotification(title, message, icon = '🔔') {
        const notificationList = document.getElementById('notificationList');
        const notification = document.createElement('div');
        notification.className = 'notification-item';
        
        const now = new Date();
        const time = now.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
        
        notification.innerHTML = `
            <div class="notification-icon">${icon}</div>
            <div class="notification-content">
                <h4>${title}</h4>
                <p>${message}</p>
                <span class="notification-time">${time}</span>
            </div>
        `;
        
        notificationList.insertBefore(notification, notificationList.firstChild);
        
        // Update badge
        const badge = document.querySelector('.notification-badge');
        const count = notificationList.children.length;
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
    
    clearNotifications() {
        const notificationList = document.getElementById('notificationList');
        notificationList.innerHTML = '';
        
        const badge = document.querySelector('.notification-badge');
        badge.style.display = 'none';
    }
    
    // Desktop Icons with Free Positioning
    initDesktopIcons() {
        const container = document.querySelector('.desktop-icons');
        const icons = Array.from(document.querySelectorAll('.desktop-icon'));
        const recycleBinIcon = icons.find(icon => icon.dataset.app === 'recycle-bin');

        // Hide deleted icons
        const deletedItems = JSON.parse(localStorage.getItem('seu-hub-deleted-items') || '[]');
        const deletedApps = deletedItems.map(item => item.app);
        icons.forEach(icon => {
            if (deletedApps.includes(icon.dataset.app)) {
                icon.remove();
            }
        });

        // Refresh icons list after removal
        const remainingIcons = Array.from(document.querySelectorAll('.desktop-icon'));

        // Load saved positions
        const savedPositions = localStorage.getItem('seu-hub-desktop-positions');
        if (savedPositions) {
            try {
                const positions = JSON.parse(savedPositions);
                remainingIcons.forEach(icon => {
                    const appId = icon.dataset.app;
                    if (positions[appId]) {
                        icon.style.position = 'absolute';
                        icon.style.left = positions[appId].x + 'px';
                        icon.style.top = positions[appId].y + 'px';
                    }
                });
            } catch (e) { /* ignore */ }
        }

        // Double click to open
        remainingIcons.forEach(icon => {
            icon.addEventListener('dblclick', () => {
                const appName = icon.dataset.app;
                const url = icon.dataset.url;
                this.openApp(appName, url ? { initialUrl: url } : {});
            });
        });

        // Free drag & drop positioning with recycle bin support
        let draggedIcon = null;
        let startX = 0;
        let startY = 0;
        let isDragging = false;

        // Snap to grid helper
        const GRID_SIZE = 100; // Grid cell size
        const snapToGrid = (value) => Math.round(value / GRID_SIZE) * GRID_SIZE;

        remainingIcons.forEach(icon => {
            icon.addEventListener('mousedown', (e) => {
                if (e.detail === 2) return; // Ignore double click
                
                draggedIcon = icon;
                startX = e.clientX;
                startY = e.clientY;
                isDragging = false;
                
                draggedIcon.style.position = 'absolute';
                
                // Get current position or calculate from grid
                const rect = icon.getBoundingClientRect();
                const containerRect = container.getBoundingClientRect();
                
                if (!icon.style.left) {
                    icon.style.left = (rect.left - containerRect.left) + 'px';
                    icon.style.top = (rect.top - containerRect.top) + 'px';
                }
                
                e.preventDefault();
            });
        });

        document.addEventListener('mousemove', (e) => {
            if (!draggedIcon) return;
            
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            
            // Start dragging after 5px movement
            if (!isDragging && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
                isDragging = true;
                draggedIcon.classList.add('dragging');
                draggedIcon.style.zIndex = '1000';
            }
            
            if (isDragging) {
                const containerRect = container.getBoundingClientRect();
                const currentLeft = parseInt(draggedIcon.style.left) || 0;
                const currentTop = parseInt(draggedIcon.style.top) || 0;
                
                let newX = currentLeft + (e.clientX - startX);
                let newY = currentTop + (e.clientY - startY);
                
                // Constrain to desktop area
                newX = Math.max(-containerRect.left + 10, Math.min(newX, window.innerWidth - containerRect.left - 100));
                newY = Math.max(-containerRect.top + 10, Math.min(newY, window.innerHeight - containerRect.top - 150));
                
                draggedIcon.style.left = newX + 'px';
                draggedIcon.style.top = newY + 'px';
                
                startX = e.clientX;
                startY = e.clientY;
                
                // Highlight recycle bin if dragging over it
                if (recycleBinIcon && draggedIcon !== recycleBinIcon) {
                    const binRect = recycleBinIcon.getBoundingClientRect();
                    const iconRect = draggedIcon.getBoundingClientRect();
                    
                    const isOverBin = !(iconRect.right < binRect.left || 
                                       iconRect.left > binRect.right || 
                                       iconRect.bottom < binRect.top || 
                                       iconRect.top > binRect.bottom);
                    
                    if (isOverBin) {
                        recycleBinIcon.style.backgroundColor = 'rgba(239, 68, 68, 0.3)';
                        recycleBinIcon.style.transform = 'scale(1.1)';
                    } else {
                        recycleBinIcon.style.backgroundColor = '';
                        recycleBinIcon.style.transform = '';
                    }
                }
            }
        });

        document.addEventListener('mouseup', (e) => {
            if (!draggedIcon) return;
            
            if (isDragging) {
                draggedIcon.classList.remove('dragging');
                draggedIcon.style.zIndex = '';

                // Check if dropped on recycle bin
                if (recycleBinIcon && draggedIcon !== recycleBinIcon) {
                    const binRect = recycleBinIcon.getBoundingClientRect();
                    const iconRect = draggedIcon.getBoundingClientRect();

                    const isOverBin = !(iconRect.right < binRect.left ||
                        iconRect.left > binRect.right ||
                        iconRect.bottom < binRect.top ||
                        iconRect.top > binRect.bottom);

                    if (isOverBin) {
                        // Save deleted item info
                        const appName = draggedIcon.dataset.app;
                        const appConfig = this.getAppConfig(appName);
                        const iconLabel = draggedIcon.querySelector('.icon-label').textContent;

                        const deletedItems = JSON.parse(localStorage.getItem('seu-hub-deleted-items') || '[]');
                        deletedItems.push({
                            app: appName,
                            name: iconLabel,
                            icon: appConfig ? appConfig.icon : '📦',
                            deletedAt: new Date().toLocaleString('ar-SA'),
                            position: {
                                x: parseInt(draggedIcon.style.left) || 0,
                                y: parseInt(draggedIcon.style.top) || 0
                            }
                        });
                        localStorage.setItem('seu-hub-deleted-items', JSON.stringify(deletedItems));

                        // Remove icon from desktop
                        draggedIcon.remove();

                        // Remove from saved positions
                        const savedPos = localStorage.getItem('seu-hub-desktop-positions');
                        if (savedPos) {
                            const positions = JSON.parse(savedPos);
                            delete positions[appName];
                            localStorage.setItem('seu-hub-desktop-positions', JSON.stringify(positions));
                        }

                        // Show notification
                        this.addNotification(
                            'تم نقل التطبيق إلى سلة المحذوفات',
                            'يمكنك استعادته لاحقاً',
                            '🗑️'
                        );

                        // Reset recycle bin style
                        recycleBinIcon.style.backgroundColor = '';
                        recycleBinIcon.style.transform = '';

                        draggedIcon = null;
                        isDragging = false;
                        return;
                    }
                }

                // Save positions with snapping and prevent overlap
                const positions = {};
                const currentIcons = Array.from(document.querySelectorAll('.desktop-icon'));
                // Build a set of occupied grid cells
                const occupied = new Set();
                currentIcons.forEach(icon => {
                    if (icon !== draggedIcon && icon.style.position === 'absolute' && icon.parentElement) {
                        let x = snapToGrid(parseInt(icon.style.left) || 0);
                        let y = snapToGrid(parseInt(icon.style.top) || 0);
                        occupied.add(`${x},${y}`);
                        positions[icon.dataset.app] = { x, y };
                    }
                });

                // Snap dragged icon to grid
                let x = snapToGrid(parseInt(draggedIcon.style.left) || 0);
                let y = snapToGrid(parseInt(draggedIcon.style.top) || 0);
                // If cell is occupied, find nearest free cell
                const maxTries = 100;
                let found = false;
                let radius = 1;
                let origX = x, origY = y;
                let tryCount = 0;
                while (occupied.has(`${x},${y}`) && tryCount < maxTries) {
                    // Spiral search for free cell
                    let foundCell = false;
                    for (let dx = -radius; dx <= radius; dx++) {
                        for (let dy = -radius; dy <= radius; dy++) {
                            if (Math.abs(dx) !== radius && Math.abs(dy) !== radius) continue; // Only border
                            let tx = origX + dx * GRID_SIZE;
                            let ty = origY + dy * GRID_SIZE;
                            if (!occupied.has(`${tx},${ty}`) && tx >= 0 && ty >= 0 && tx < window.innerWidth && ty < window.innerHeight) {
                                x = tx;
                                y = ty;
                                foundCell = true;
                                found = true;
                                break;
                            }
                        }
                        if (foundCell) break;
                    }
                    radius++;
                    tryCount++;
                }
                // Place icon
                draggedIcon.style.left = x + 'px';
                draggedIcon.style.top = y + 'px';
                positions[draggedIcon.dataset.app] = { x, y };
                localStorage.setItem('seu-hub-desktop-positions', JSON.stringify(positions));

                // Reset recycle bin style
                if (recycleBinIcon) {
                    recycleBinIcon.style.backgroundColor = '';
                    recycleBinIcon.style.transform = '';
                }
            }

            draggedIcon = null;
            isDragging = false;
        });
    }
    
    // Window Management
    openApp(appName, options = {}) {
        let appConfig = this.getAppConfig(appName, options);
        
        if (!appConfig) {
            console.error('App not found:', appName);
            return;
        }
        
    const window = this.createWindow(appConfig, appName);
        this.windows.push(window);
        
        this.addNotification(
            `تم فتح ${appConfig.title}`,
            'التطبيق جاهز للاستخدام',
            appConfig.icon
        );
        
        // Initialize settings listeners if it's settings window
        if (appName === 'settings') {
            this.initializeSettingsListeners(window.element.querySelector('.window-content'));
        }
        if (appName === 'browser') {
            this.initializeBrowserListeners(window.element, options);
        }
        if (appName === 'app-store') {
            this.initializeStoreListeners(window.element);
        }
        if (appName === 'recycle-bin') {
            this.initializeRecycleBinListeners(window.element);
        }
        if (appName === 'file-explorer') {
            this.initializeFileExplorerListeners(window.element);
        }
        }
    // File Explorer: تفعيل الشريط الجانبي والملفات
    initializeFileExplorerListeners(windowEl) {
        const sidebar = windowEl.querySelector('.explorer-sidebar');
        const sidebarItems = sidebar ? sidebar.querySelectorAll('.sidebar-item') : [];
        const content = windowEl.querySelector('.explorer-content');
        const pathBar = windowEl.querySelector('.path-bar');

        // تفعيل الشريط الجانبي
        sidebarItems.forEach(item => {
            item.addEventListener('click', () => {
                sidebarItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                // تحديث المسار
                if (pathBar) {
                    const icon = item.querySelector('.item-icon')?.textContent || '';
                    const label = item.querySelector('span:last-child')?.textContent || '';
                    pathBar.innerHTML = `<span class="path-segment">${icon} ${label}</span>`;
                }
                // تحديث المحتوى (وهمي)
                if (content) {
                    // مثال: عرض مجلدات/ملفات مختلفة حسب القسم
                    let html = '';
                    if (label === 'Documents' || label === 'المستندات') {
                        html = `<div class="file-item" data-type="file"><div class="file-icon">📄</div><div class="file-name">doc1.pdf</div><div class="file-meta">120 KB</div></div>`;
                    } else if (label === 'Pictures' || label === 'الصور') {
                        html = `<div class="file-item" data-type="file"><div class="file-icon">🖼️</div><div class="file-name">photo1.jpg</div><div class="file-meta">2.1 MB</div></div>`;
                    } else if (label === 'Music' || label === 'الموسيقى') {
                        html = `<div class="file-item" data-type="file"><div class="file-icon">🎵</div><div class="file-name">song.mp3</div><div class="file-meta">5.2 MB</div></div>`;
                    } else if (label === 'Videos' || label === 'الفيديوهات') {
                        html = `<div class="file-item" data-type="file"><div class="file-icon">🎬</div><div class="file-name">video.mp4</div><div class="file-meta">20 MB</div></div>`;
                    } else if (label === 'Downloads' || label === 'التنزيلات') {
                        html = `<div class="file-item" data-type="file"><div class="file-icon">📥</div><div class="file-name">setup.exe</div><div class="file-meta">15 MB</div></div>`;
                    } else {
                        // This PC
                        html = `
                            <div class="file-item" data-type="folder"><div class="file-icon">📁</div><div class="file-name">Projects</div><div class="file-meta">5 items</div></div>
                            <div class="file-item" data-type="folder"><div class="file-icon">📁</div><div class="file-name">SEU-Hub</div><div class="file-meta">12 items</div></div>
                            <div class="file-item" data-type="file"><div class="file-icon">📄</div><div class="file-name">README.md</div><div class="file-meta">2.4 KB</div></div>
                            <div class="file-item" data-type="file"><div class="file-icon">📝</div><div class="file-name">notes.txt</div><div class="file-meta">1.1 KB</div></div>
                            <div class="file-item" data-type="file"><div class="file-icon">🖼️</div><div class="file-name">wallpaper.jpg</div><div class="file-meta">3.2 MB</div></div>
                        `;
                    }
                    content.innerHTML = html;
                    // إعادة تفعيل الملفات بعد كل تحديث
                    this.activateFileItems(content);
                }
            });
        });
        // تفعيل الملفات والمجلدات الافتراضية عند الفتح
        if (content) this.activateFileItems(content);
    }
    
    getAppConfig(appName, options = {}) {
        const apps = {
            'subject-search': {
                title: 'Subject Search',
                url: 'https://subjectsearch.tech/',
                icon: '📚',
                color: '#0A6ED1',
                width: 1000,
                height: 700
            },
            'gpa-seu': {
                title: 'GPA Calculator',
                url: 'https://fxrg.github.io/GPA-SEU/',
                icon: '📊',
                color: '#16A34A',
                width: 800,
                height: 600
            },
            'browser': {
                title: 'Browser',
                url: null,
                icon: '🌐',
                color: '#0EA5E9',
                width: 1000,
                height: 700,
                content: this.createBrowserContent(options.initialUrl || 'https://www.wikipedia.org')
            },
            'app-store': {
                title: 'App Store',
                url: null,
                icon: '🛍️',
                color: '#8B5CF6',
                width: 900,
                height: 620,
                content: this.createStoreContent()
            },
            'settings': {
                title: 'Settings',
                url: null,
                icon: '⚙️',
                color: '#6B7280',
                width: 700,
                height: 500,
                content: this.createSettingsContent()
            },
            'file-explorer': {
                title: 'File Explorer',
                url: null,
                icon: '📁',
                color: '#F59E0B',
                width: 900,
                height: 600,
                content: this.createFileExplorerContent()
            },
            'recycle-bin': {
                title: 'Recycle Bin',
                url: null,
                icon: '🗑️',
                color: '#64748B',
                width: 700,
                height: 500,
                content: this.createRecycleBinContent()
            }
        };
        
        return apps[appName];
    }
    
    createWindow(config, appName) {
        const windowId = `window-${this.windowIdCounter++}`;
        const container = document.getElementById('windowsContainer');
        
        // Calculate center position
        const x = (window.innerWidth - config.width) / 2;
        const y = (window.innerHeight - 48 - config.height) / 2;
        
        const windowEl = document.createElement('div');
        windowEl.className = 'window active';
        windowEl.id = windowId;
        if (appName) {
            windowEl.dataset.app = appName;
        }
        windowEl.style.left = `${x}px`;
        windowEl.style.top = `${y}px`;
        windowEl.style.width = `${config.width}px`;
        windowEl.style.height = `${config.height}px`;
        windowEl.style.zIndex = this.zIndexCounter++;
        
        windowEl.innerHTML = `
            <div class="window-chrome">
                <div class="window-title">
                    <span class="window-icon">${config.icon}</span>
                    <span data-i18n="${config.title}">${config.title}</span>
                </div>
                <div class="window-controls">
                    <button class="window-control-btn minimize" title="تصغير" data-i18n-title="Minimize">
                        <svg width="12" height="12" viewBox="0 0 12 12">
                            <line x1="0" y1="6" x2="12" y2="6" stroke="currentColor" stroke-width="2"/>
                        </svg>
                    </button>
                    <button class="window-control-btn maximize" title="تكبير" data-i18n-title="Maximize">
                        <svg width="12" height="12" viewBox="0 0 12 12">
                            <rect x="0" y="0" width="12" height="12" stroke="currentColor" stroke-width="2" fill="none"/>
                        </svg>
                    </button>
                    <button class="window-control-btn close" title="إغلاق" data-i18n-title="Close">
                        <svg width="12" height="12" viewBox="0 0 12 12">
                            <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="window-content">
                ${config.url ? `<iframe src="${config.url}" sandbox="allow-same-origin allow-scripts allow-forms allow-popups"></iframe>` : config.content}
            </div>
        `;
        
        container.appendChild(windowEl);

        // Apply translations for newly created window
        if (typeof applyTranslations === 'function') {
            applyTranslations(document.documentElement.getAttribute('lang') || 'ar');
        }
        
        // Add event listeners
    this.addWindowEventListeners(windowEl, config);
        
        // Add to taskbar
        this.addToTaskbar(windowId, config);
        
        // Set as active
        this.setActiveWindow(windowEl);
        
        return {
            id: windowId,
            element: windowEl,
            config: config,
            isMaximized: false,
            isMinimized: false,
            lastPosition: { x, y, width: config.width, height: config.height }
        };
    }
    
    addWindowEventListeners(windowEl, config) {
        const chrome = windowEl.querySelector('.window-chrome');
        const minimizeBtn = windowEl.querySelector('.minimize');
        const maximizeBtn = windowEl.querySelector('.maximize');
        const closeBtn = windowEl.querySelector('.close');
        
        // Make window active on click
        windowEl.addEventListener('mousedown', () => {
            this.setActiveWindow(windowEl);
        });
        
        // Dragging
        let isDragging = false;
        let dragOffset = { x: 0, y: 0 };
        
        chrome.addEventListener('mousedown', (e) => {
            if (e.target === chrome || e.target.closest('.window-title')) {
                isDragging = true;
                dragOffset.x = e.clientX - windowEl.offsetLeft;
                dragOffset.y = e.clientY - windowEl.offsetTop;
                this.setActiveWindow(windowEl);
            }
        });
        
        document.addEventListener('mousemove', (e) => {
            if (isDragging && !windowEl.classList.contains('maximized')) {
                const x = e.clientX - dragOffset.x;
                const y = Math.max(0, e.clientY - dragOffset.y);
                windowEl.style.left = `${x}px`;
                windowEl.style.top = `${y}px`;
            }
        });
        
        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
        
        // Double click to maximize
        chrome.addEventListener('dblclick', () => {
            this.toggleMaximize(windowEl);
        });
        
        // Window controls
        minimizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.minimizeWindow(windowEl);
        });
        
        maximizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleMaximize(windowEl);
        });
        
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.closeWindow(windowEl);
        });
    }
    
    setActiveWindow(windowEl) {
        // Remove active class from all windows
        document.querySelectorAll('.window').forEach(w => w.classList.remove('active'));
        
        // Set new active window
        windowEl.classList.add('active');
        windowEl.style.zIndex = this.zIndexCounter++;
        this.activeWindow = windowEl;
        
        // Update taskbar
        this.updateTaskbar();
    }
    
    minimizeWindow(windowEl) {
        windowEl.classList.add('minimized');
        this.updateTaskbar();
    }
    
    restoreWindow(windowEl) {
        windowEl.classList.remove('minimized');
        this.setActiveWindow(windowEl);
        this.updateTaskbar();
    }
    
    toggleMaximize(windowEl) {
        if (windowEl.classList.contains('maximized')) {
            windowEl.classList.remove('maximized');
            
            // Restore previous position
            const window = this.windows.find(w => w.element === windowEl);
            if (window) {
                windowEl.style.left = `${window.lastPosition.x}px`;
                windowEl.style.top = `${window.lastPosition.y}px`;
                windowEl.style.width = `${window.lastPosition.width}px`;
                windowEl.style.height = `${window.lastPosition.height}px`;
            }
        } else {
            // Save current position
            const window = this.windows.find(w => w.element === windowEl);
            if (window) {
                window.lastPosition = {
                    x: windowEl.offsetLeft,
                    y: windowEl.offsetTop,
                    width: windowEl.offsetWidth,
                    height: windowEl.offsetHeight
                };
            }
            
            windowEl.classList.add('maximized');
        }
    }
    
    closeWindow(windowEl) {
        const windowId = windowEl.id;
        
        // Remove from array
        this.windows = this.windows.filter(w => w.id !== windowId);
        
        // Remove from DOM
        windowEl.remove();
        
        // Remove from taskbar
        this.removeFromTaskbar(windowId);
        
        // Set another window as active
        if (this.windows.length > 0) {
            this.setActiveWindow(this.windows[this.windows.length - 1].element);
        }
    }
    
    // Taskbar Apps
    addToTaskbar(windowId, config) {
        const taskbarApps = document.getElementById('taskbarApps');
        
        const taskbarApp = document.createElement('button');
        taskbarApp.className = 'taskbar-app active';
        taskbarApp.dataset.windowId = windowId;
        taskbarApp.title = config.title;
        taskbarApp.innerHTML = `<span>${config.icon}</span>`;
        
        taskbarApp.addEventListener('click', () => {
            const windowEl = document.getElementById(windowId);
            if (windowEl.classList.contains('minimized')) {
                this.restoreWindow(windowEl);
            } else if (windowEl.classList.contains('active')) {
                this.minimizeWindow(windowEl);
            } else {
                this.setActiveWindow(windowEl);
            }
        });
        
        taskbarApps.appendChild(taskbarApp);
    }
    
    removeFromTaskbar(windowId) {
        const taskbarApp = document.querySelector(`[data-window-id="${windowId}"]`);
        if (taskbarApp) {
            taskbarApp.remove();
        }
    }
    
    updateTaskbar() {
        const taskbarApps = document.querySelectorAll('.taskbar-app');
        taskbarApps.forEach(app => {
            const windowId = app.dataset.windowId;
            const windowEl = document.getElementById(windowId);
            
            if (windowEl) {
                app.classList.toggle('active', windowEl.classList.contains('active'));
            }
        });
    }
    
    // Settings Content
    createSettingsContent() {
        const currentLang = document.documentElement.getAttribute('lang') || 'ar';
        const wallpaperOptions = this.wallpapers.map(w => `
            <div class="wallpaper-option ${(this.currentWallpaper || 'default') === w.id ? 'active' : ''}" data-wallpaper="${w.id}">
                <div class="wallpaper-preview" style="background: ${w.gradient}"></div>
                <span>${currentLang === 'ar' ? w.name : w.nameEn}</span>
            </div>
        `).join('');
        
        return `
            <div class="settings-container">
                <div class="settings-sidebar">
                    <div class="settings-nav-item active" data-section="system">
                        <svg width="20" height="20" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" stroke-width="2" fill="none"/></svg>
                        <span data-i18n="General">النظام</span>
                    </div>
                    <div class="settings-nav-item" data-section="display">
                        <svg width="20" height="20" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" stroke-width="2"/></svg>
                        <span data-i18n="Display">العرض</span>
                    </div>
                    <div class="settings-nav-item" data-section="notifications">
                        <svg width="20" height="20" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" stroke-width="2" fill="none"/></svg>
                        <span data-i18n="Notifications">الإشعارات</span>
                    </div>
                    <div class="settings-nav-item" data-section="apps">
                        <svg width="20" height="20" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" stroke="currentColor" stroke-width="2" fill="none"/><rect x="14" y="3" width="7" height="7" stroke="currentColor" stroke-width="2" fill="none"/><rect x="3" y="14" width="7" height="7" stroke="currentColor" stroke-width="2" fill="none"/><rect x="14" y="14" width="7" height="7" stroke="currentColor" stroke-width="2" fill="none"/></svg>
                        <span data-i18n="Apps">التطبيقات</span>
                    </div>
                    <div class="settings-nav-item" data-section="about">
                        <svg width="20" height="20" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                        <span data-i18n="About">حول</span>
                    </div>
                </div>
                
                <div class="settings-content-area">
                    <div class="settings-section active" data-section="system">
                        <h2 data-i18n="System Settings">إعدادات النظام</h2>
                        <div class="settings-group">
                            <h3 data-i18n="Language">اللغة</h3>
                            <div class="setting-item">
                                <div>
                                    <div class="setting-label" data-i18n="Language">اللغة الحالية</div>
                                    <div class="setting-desc" data-i18n="Choose Language">تغيير لغة الواجهة</div>
                                </div>
                                <div class="language-toggle">
                                    <button class="lang-btn ${currentLang === 'ar' ? 'active' : ''}" data-lang="ar" data-i18n="Arabic">العربية</button>
                                    <button class="lang-btn ${currentLang === 'en' ? 'active' : ''}" data-lang="en" data-i18n="English">English</button>
                                </div>
                            </div>
                        </div>
                        <div class="settings-group">
                            <h3 data-i18n="Power & Performance">الطاقة والأداء</h3>
                            <div class="setting-item">
                                <div>
                                    <div class="setting-label" data-i18n="Power Mode">وضع الطاقة</div>
                                    <div class="setting-desc" data-i18n="Balanced (Recommended)">موازن (مستحسن)</div>
                                </div>
                                <select class="setting-select">
                                    <option data-i18n="Balanced">موازن</option>
                                    <option data-i18n="High Performance">أداء عالي</option>
                                    <option data-i18n="Power Saver">توفير الطاقة</option>
                                </select>
                            </div>
                            <div class="setting-item">
                                <div>
                                    <div class="setting-label" data-i18n="Startup Apps">تشغيل البرامج عند بدء التشغيل</div>
                                    <div class="setting-desc" data-i18n="Manage apps that run automatically">إدارة التطبيقات التي تعمل تلقائيًا</div>
                                </div>
                                <button class="setting-btn" data-i18n="Manage">إدارة</button>
                            </div>
                        </div>
                        
                        <div class="settings-group">
                            <h3 data-i18n="Storage">التخزين</h3>
                            <div class="storage-bar">
                                <div class="storage-used" style="width: 45%"></div>
                            </div>
                            <div class="storage-info"><span data-i18n="used of">تم استخدام</span> 45 <span data-i18n="GB">GB</span> <span data-i18n="used of">من</span> 100 <span data-i18n="GB">GB</span></div>
                        </div>
                    </div>
                    
                    <div class="settings-section" data-section="display">
                        <h2 data-i18n="Display">إعدادات العرض</h2>
                        <div class="settings-group">
                            <h3 data-i18n="Wallpaper">الخلفية</h3>
                            <div class="wallpaper-selector">
                                ${wallpaperOptions}
                            </div>
                        </div>
                        <div class="settings-group">
                            <h3 data-i18n="Theme">المظهر</h3>
                            <div class="theme-selector">
                                <div class="theme-option active" data-theme="light">
                                    <div class="theme-preview light"></div>
                                    <span data-i18n="Light">فاتح</span>
                                </div>
                                <div class="theme-option" data-theme="dark">
                                    <div class="theme-preview dark"></div>
                                    <span data-i18n="Dark">داكن</span>
                                </div>
                                <div class="theme-option" data-theme="auto">
                                    <div class="theme-preview auto"></div>
                                    <span data-i18n="Auto">تلقائي</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="settings-group">
                            <h3 data-i18n="Text Size">حجم النص</h3>
                            <div class="setting-item">
                                <span data-i18n="Small">صغير</span>
                                <input type="range" min="75" max="150" value="100" step="25" class="text-size-slider">
                                <span data-i18n="Large">كبير</span>
                            </div>
                        </div>
                        
                        <div class="settings-group">
                            <h3 data-i18n="Resolution">الدقة</h3>
                            <div class="setting-item">
                                <div class="setting-label" data-i18n="Screen Resolution">دقة الشاشة</div>
                                <select class="setting-select">
                                    <option>1920 × 1080 <span data-i18n="(Recommended)">(مستحسن)</span></option>
                                    <option>1680 × 1050</option>
                                    <option>1440 × 900</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    
                    <div class="settings-section" data-section="notifications">
                        <h2 data-i18n="Notifications">إعدادات الإشعارات</h2>
                        <div class="settings-group">
                            <div class="setting-item">
                                <div>
                                    <div class="setting-label" data-i18n="Enable Notifications">إظهار الإشعارات</div>
                                    <div class="setting-desc" data-i18n="Show system notifications">السماح للتطبيقات بإرسال إشعارات</div>
                                </div>
                                <label class="toggle-switch">
                                    <input type="checkbox" checked class="notif-toggle">
                                    <span class="toggle-slider"></span>
                                </label>
                            </div>
                            <div class="setting-item">
                                <div>
                                    <div class="setting-label" data-i18n="Sound">الأصوات</div>
                                    <div class="setting-desc" data-i18n="Play sound when notification arrives">تشغيل صوت عند وصول إشعار</div>
                                </div>
                                <label class="toggle-switch">
                                    <input type="checkbox" checked>
                                    <span class="toggle-slider"></span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <div class="settings-section" data-section="apps">
                        <h2 data-i18n="Apps & Features">التطبيقات والمزايا</h2>
                        <div class="settings-group">
                            <h3 data-i18n="Installed Apps">التطبيقات المثبتة</h3>
                            <div class="app-list">
                                <div class="app-item">
                                    <div class="app-icon">📚</div>
                                    <div class="app-info">
                                        <div class="app-name" data-i18n="Subject Search">Subject Search</div>
                                        <div class="app-size">15.2 <span data-i18n="MB">MB</span></div>
                                    </div>
                                    <button class="app-action" data-i18n="Uninstall">إلغاء التثبيت</button>
                                </div>
                                <div class="app-item">
                                    <div class="app-icon">📊</div>
                                    <div class="app-info">
                                        <div class="app-name" data-i18n="GPA Calculator">GPA Calculator</div>
                                        <div class="app-size">8.5 <span data-i18n="MB">MB</span></div>
                                    </div>
                                    <button class="app-action" data-i18n="Uninstall">إلغاء التثبيت</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="settings-section" data-section="about">
                        <h2 data-i18n="About">حول SEU-Hub</h2>
                        <div class="about-content">
                            <div class="about-logo">🎓</div>
                            <h3>SEU-Hub OS</h3>
                            <div class="about-version"><span data-i18n="Version">الإصدار</span> 1.1.0</div>
                            <div class="about-info">
                                <div class="info-row">
                                    <span data-i18n="Build Date">تاريخ البناء:</span>
                                    <span>نوفمبر 2025</span>
                                </div>
                                <div class="info-row">
                                    <span data-i18n="Processor">المعالج:</span>
                                    <span>Intel Core i5</span>
                                </div>
                                <div class="info-row">
                                    <span data-i18n="Memory">الذاكرة:</span>
                                    <span>8 <span data-i18n="GB">GB</span> <span data-i18n="RAM">RAM</span></span>
                                </div>
                                <div class="info-row">
                                    <span data-i18n="License">الترخيص:</span>
                                    <span>MIT License</span>
                                </div>
                            </div>
                            <p class="about-desc" data-i18n="Educational OS designed for SEU students">نظام تشغيل تعليمي مصمم خصيصًا لطلاب الجامعة السعودية الإلكترونية</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Browser Content
    createBrowserContent(initialUrl) {
        return `
            <div class="browser">
                <div class="browser-toolbar">
                    <button class="btn-nav btn-back" title="رجوع">⟵</button>
                    <button class="btn-nav btn-forward" title="تقدم">⟶</button>
                    <button class="btn-nav btn-reload" title="إعادة تحميل">⟳</button>
                    <input class="address-input" type="text" value="${initialUrl}" placeholder="أدخل رابط الموقع..."/>
                    <button class="btn-go">اذهب</button>
                </div>
                <div class="browser-content">
                    <iframe class="browser-frame" src="${initialUrl}" sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-top-navigation" referrerpolicy="no-referrer"></iframe>
                    <div class="browser-error" style="display: none; padding: 40px; text-align: center; color: #666;">
                        <h3>⚠️ لا يمكن تحميل هذه الصفحة</h3>
                        <p>بعض المواقع تمنع عرضها داخل إطار. جرب رابطاً آخر أو انقر على "فتح في نافذة جديدة"</p>
                        <button class="btn-open-external" style="margin-top: 20px; padding: 10px 20px; background: #0EA5E9; color: white; border: none; border-radius: 8px; cursor: pointer;">فتح في نافذة جديدة</button>
                    </div>
                </div>
            </div>
        `;
    }

    // App Store Content
    createStoreContent() {
        const currentLang = document.documentElement.getAttribute('lang') || 'ar';
        const cards = this.projects.map(p => `
            <div class="store-card" data-url="${p.url}">
                <div class="store-icon">${p.icon}</div>
                <div class="store-info">
                    <div class="store-title">${currentLang === 'ar' ? p.titleAr || p.title : p.title}</div>
                    <div class="store-desc">${currentLang === 'ar' ? p.description : p.descriptionEn || p.description}</div>
                </div>
                <div class="store-actions">
                    <button class="store-btn btn-open">فتح</button>
                    <button class="store-btn btn-install">تثبيت</button>
                </div>
            </div>
        `).join('');
        return `
            <div class="store">
                <div class="store-header">
                    <h3>متجر تطبيقات SEU-Hub</h3>
                    <p>تصفح مشاريعك وافتحها في المتصفح أو ثبّت اختصارات على سطح المكتب</p>
                </div>
                <div class="store-grid">${cards}</div>
            </div>
        `;
    }

    // File Explorer Content
    createFileExplorerContent() {
        return `
            <div class="file-explorer">
                <div class="explorer-toolbar">
                    <button class="btn-nav">⟵</button>
                    <button class="btn-nav">⟶</button>
                    <button class="btn-nav">⟳</button>
                    <div class="path-bar">
                        <span class="path-segment">📁 This PC</span>
                        <span class="path-separator">›</span>
                        <span class="path-segment">Documents</span>
                    </div>
                    <button class="btn-search">🔍</button>
                </div>
                <div class="explorer-sidebar">
                    <div class="sidebar-section">
                        <div class="sidebar-item active">
                            <span class="item-icon">🖥️</span>
                            <span>This PC</span>
                        </div>
                        <div class="sidebar-item">
                            <span class="item-icon">📄</span>
                            <span>Documents</span>
                        </div>
                        <div class="sidebar-item">
                            <span class="item-icon">🖼️</span>
                            <span>Pictures</span>
                        </div>
                        <div class="sidebar-item">
                            <span class="item-icon">🎵</span>
                            <span>Music</span>
                        </div>
                        <div class="sidebar-item">
                            <span class="item-icon">🎬</span>
                            <span>Videos</span>
                        </div>
                        <div class="sidebar-item">
                            <span class="item-icon">📥</span>
                            <span>Downloads</span>
                        </div>
                    </div>
                </div>
                <div class="explorer-content">
                    <div class="file-item" data-type="folder">
                        <div class="file-icon">📁</div>
                        <div class="file-name">Projects</div>
                        <div class="file-meta">5 items</div>
                    </div>
                    <div class="file-item" data-type="folder">
                        <div class="file-icon">📁</div>
                        <div class="file-name">SEU-Hub</div>
                        <div class="file-meta">12 items</div>
                    </div>
                    <div class="file-item" data-type="file">
                        <div class="file-icon">📄</div>
                        <div class="file-name">README.md</div>
                        <div class="file-meta">2.4 KB</div>
                    </div>
                    <div class="file-item" data-type="file">
                        <div class="file-icon">📝</div>
                        <div class="file-name">notes.txt</div>
                        <div class="file-meta">1.1 KB</div>
                    </div>
                    <div class="file-item" data-type="file">
                        <div class="file-icon">🖼️</div>
                        <div class="file-name">wallpaper.jpg</div>
                        <div class="file-meta">3.2 MB</div>
                    </div>
                </div>
            </div>
        `;
    }

    // Recycle Bin Content
    createRecycleBinContent() {
        const deletedItems = JSON.parse(localStorage.getItem('seu-hub-deleted-items') || '[]');
        
        let itemsHtml = '';
        if (deletedItems.length > 0) {
            itemsHtml = deletedItems.map(item => `
                <div class="recycle-item" data-app="${item.app}">
                    <div class="recycle-item-icon">${item.icon}</div>
                    <div class="recycle-item-info">
                        <div class="recycle-item-name">${item.name}</div>
                        <div class="recycle-item-date">${item.deletedAt}</div>
                    </div>
                    <button class="btn-restore" data-app="${item.app}">استعادة</button>
                </div>
            `).join('');
        }
        
        return `
            <div class="recycle-bin">
                <div class="recycle-header">
                    <h3>🗑️ سلة المحذوفات</h3>
                    <div class="recycle-actions">
                        <button class="btn-restore-all" ${deletedItems.length === 0 ? 'disabled' : ''}>استعادة الكل</button>
                        <button class="btn-empty" ${deletedItems.length === 0 ? 'disabled' : ''}>إفراغ سلة المحذوفات</button>
                    </div>
                </div>
                <div class="recycle-content">
                    ${deletedItems.length === 0 ? `
                        <div class="empty-state">
                            <div class="empty-icon">🗑️</div>
                            <h4>سلة المحذوفات فارغة</h4>
                            <p>لا توجد ملفات محذوفة حالياً</p>
                        </div>
                    ` : `
                        <div class="recycle-items-list">
                            ${itemsHtml}
                        </div>
                    `}
                </div>
            </div>
        `;
    }
    
    // Clock
    updateClock() {
        const updateTime = () => {
            const now = new Date();
            const timeEl = document.querySelector('.tray-clock .time');
            const dateEl = document.querySelector('.tray-clock .date');

            const time = now.toLocaleTimeString('ar-EG', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            });

            // ميلادي: نستخدم التقويم Gregorian
            const date = now.toLocaleDateString('ar-EG', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                calendar: 'gregory'
            });

            if (timeEl) timeEl.textContent = time;
            if (dateEl) dateEl.textContent = date;
        };
        
        updateTime();
        setInterval(updateTime, 1000);
    }

    // Initialize Settings Functionality
    initializeSettingsListeners(settingsRoot) {
        setTimeout(() => {
            const settingsWindow = settingsRoot || document.querySelector('[data-app="settings"] .window-content');
            if (!settingsWindow) return;

            // Settings Navigation
            const navItems = settingsWindow.querySelectorAll('.settings-nav-item');
            const sections = settingsWindow.querySelectorAll('.settings-section');

            navItems.forEach(item => {
                item.addEventListener('click', () => {
                    const targetSection = item.dataset.section;
                    
                    navItems.forEach(nav => nav.classList.remove('active'));
                    sections.forEach(section => section.classList.remove('active'));
                    
                    item.classList.add('active');
                    settingsWindow.querySelector(`.settings-section[data-section="${targetSection}"]`).classList.add('active');
                });
            });

            // Language Toggle
            const langButtons = settingsWindow.querySelectorAll('.lang-btn');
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
                    this.addNotification(
                        lang === 'ar' ? 'تم تغيير اللغة' : 'Language Changed', 
                        lang === 'ar' ? 'تم التبديل للعربية' : 'Switched to English', 
                        '🌐'
                    );
                });
            });

            // Wallpaper Selector
            const wallpaperOptions = settingsWindow.querySelectorAll('.wallpaper-option');
            wallpaperOptions.forEach(option => {
                option.addEventListener('click', () => {
                    wallpaperOptions.forEach(opt => opt.classList.remove('active'));
                    option.classList.add('active');
                    const wallpaperId = option.dataset.wallpaper;
                    this.applyWallpaper(wallpaperId, true);
                });
            });

            // Theme Selector
            const themeOptions = settingsWindow.querySelectorAll('.theme-option');
            themeOptions.forEach(option => {
                option.addEventListener('click', () => {
                    themeOptions.forEach(opt => opt.classList.remove('active'));
                    option.classList.add('active');
                    const theme = option.dataset.theme;
                    this.applyTheme(theme, true);
                });
            });

            // Text Size Slider
            const textSlider = settingsWindow.querySelector('.text-size-slider');
            if (textSlider) {
                textSlider.addEventListener('input', (e) => {
                    document.documentElement.style.fontSize = `${e.target.value}%`;
                    this.savePreferences();
                });
            }

            // Toggle Switches
            const notifToggle = settingsWindow.querySelector('.notif-toggle');
            if (notifToggle) {
                notifToggle.addEventListener('change', (e) => {
                    localStorage.setItem('seu-hub-notifications', e.target.checked);
                    this.savePreferences();
                    if (e.target.checked) {
                        this.addNotification('تم تفعيل الإشعارات', 'تم تفعيل التنبيهات');
                    } else {
                        this.addNotification('تم إيقاف الإشعارات', 'تم كتم التنبيهات');
                    }
                });
            }
        }, 100);
    }

    applyWallpaper(wallpaperId, save = true) {
        const wallpaper = this.wallpapers.find(w => w.id === wallpaperId);
        if (wallpaper) {
            const wallpaperEl = document.querySelector('.wallpaper');
            if (wallpaperEl) {
                wallpaperEl.style.background = wallpaper.gradient;
                this.currentWallpaper = wallpaperId;
                if (save) {
                    this.savePreferences();
                    this.addNotification('تم تغيير الخلفية', wallpaper.name, '🎨');
                }
            }
        }
    }

    applyTheme(theme, save = true) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (save) {
                this.addNotification('تم تفعيل الوضع الداكن', '🌙');
                this.savePreferences();
            }
        } else if (theme === 'light') {
            document.documentElement.removeAttribute('data-theme');
            if (save) {
                this.addNotification('تم تفعيل الوضع الفاتح', '☀️');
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
                this.addNotification('تم تفعيل الوضع التلقائي', '🌗');
                this.savePreferences();
            }
        }
    }

    // Browser wiring (simple history inside the app)
    initializeBrowserListeners(windowEl, options = {}) {
        const root = windowEl.querySelector('.window-content');
        if (!root) return;
        const iframe = root.querySelector('.browser-frame');
        const input = root.querySelector('.address-input');
        const btnGo = root.querySelector('.btn-go');
        const btnReload = root.querySelector('.btn-reload');
        const btnBack = root.querySelector('.btn-back');
        const btnForward = root.querySelector('.btn-forward');
        const errorDiv = root.querySelector('.browser-error');
        const btnOpenExternal = root.querySelector('.btn-open-external');

        const historyStack = [];
        let historyIndex = -1;

        // Handle iframe load errors
        if (iframe) {
            iframe.addEventListener('load', () => {
                try {
                    // Try to access iframe content to check if it loaded
                    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                    if (errorDiv) errorDiv.style.display = 'none';
                } catch (e) {
                    // Cross-origin error means page loaded but we can't access it (this is OK)
                    if (errorDiv) errorDiv.style.display = 'none';
                }
            });
            
            iframe.addEventListener('error', () => {
                if (errorDiv) {
                    errorDiv.style.display = 'block';
                    iframe.style.display = 'none';
                }
            });
        }

        // Open external button
        if (btnOpenExternal) {
            btnOpenExternal.addEventListener('click', () => {
                window.open(input.value, '_blank');
            });
        }

        const navigate = (url) => {
            const normalized = this.normalizeUrl(url);
            input.value = normalized;
            if (iframe) {
                iframe.style.display = 'block';
                if (errorDiv) errorDiv.style.display = 'none';
                iframe.src = normalized;
            }
            // push to history
            if (historyIndex < historyStack.length - 1) {
                historyStack.splice(historyIndex + 1);
            }
            historyStack.push(normalized);
            historyIndex = historyStack.length - 1;
            updateNavState();
        };

        const updateNavState = () => {
            btnBack.disabled = historyIndex <= 0;
            btnForward.disabled = historyIndex >= historyStack.length - 1;
        };

        btnGo.addEventListener('click', () => navigate(input.value));
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') navigate(input.value);
        });
        btnReload.addEventListener('click', () => {
            if (iframe) iframe.src = input.value;
        });
        btnBack.addEventListener('click', () => {
            if (historyIndex > 0) {
                historyIndex--;
                const url = historyStack[historyIndex];
                input.value = url;
                if (iframe) iframe.src = url;
                updateNavState();
            }
        });
        btnForward.addEventListener('click', () => {
            if (historyIndex < historyStack.length - 1) {
                historyIndex++;
                const url = historyStack[historyIndex];
                input.value = url;
                if (iframe) iframe.src = url;
                updateNavState();
            }
        });

        // Initialize with initial URL
        navigate(input.value);
    }

    normalizeUrl(value) {
        try {
            // If user typed without protocol, prepend https
            if (!/^https?:\/\//i.test(value)) return `https://${value}`;
            return value;
        } catch {
            return 'https://www.wikipedia.org';
        }
    }

    // Store listeners
    initializeStoreListeners(windowEl) {
        const root = windowEl.querySelector('.window-content');
        if (!root) return;
        root.querySelectorAll('.btn-open').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.store-card');
                const url = card.dataset.url;
                this.openApp('browser', { initialUrl: url });
            });
        });
        root.querySelectorAll('.btn-install').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.store-card');
                const url = card.dataset.url;
                const title = card.querySelector('.store-title').textContent;
                this.addDesktopShortcut({ title, url });
                this.addNotification('تم تثبيت الاختصار', `أُضيف ${title} إلى سطح المكتب`, '🖥️');
            });
        });
    }

    addDesktopShortcut({ title, url }) {
        const container = document.querySelector('.desktop-icons');
        if (!container) return;
        const icon = document.createElement('div');
        icon.className = 'desktop-icon';
        icon.dataset.app = 'browser';
        icon.dataset.url = url;
        icon.innerHTML = `
            <div class="icon-image">
                <svg width="48" height="48" viewBox="0 0 48 48">
                    <rect width="48" height="48" rx="8" fill="#0EA5E9"/>
                    <circle cx="24" cy="24" r="10" stroke="white" stroke-width="2" fill="none"/>
                    <path d="M14 24h20M24 14v20" stroke="white" stroke-width="2"/>
                </svg>
            </div>
            <span class="icon-label">${title}</span>
        `;
        container.appendChild(icon);
        // enable open on double click for the new icon
        icon.addEventListener('dblclick', () => this.openApp('browser', { initialUrl: url }));
    }

    // Recycle Bin listeners
    initializeRecycleBinListeners(windowEl) {
        const root = windowEl.querySelector('.window-content');
        if (!root) return;

        // Restore single item
        root.querySelectorAll('.btn-restore').forEach(btn => {
            btn.addEventListener('click', () => {
                const appName = btn.dataset.app;
                this.restoreFromRecycleBin(appName);
                
                // Refresh recycle bin window
                const recycleBinWindow = this.windows.find(w => w.config.title === 'Recycle Bin');
                if (recycleBinWindow) {
                    const content = recycleBinWindow.element.querySelector('.window-content');
                    content.innerHTML = this.createRecycleBinContent();
                    this.initializeRecycleBinListeners(recycleBinWindow.element);
                }
            });
        });

        // Restore all
        const btnRestoreAll = root.querySelector('.btn-restore-all');
        if (btnRestoreAll) {
            btnRestoreAll.addEventListener('click', () => {
                const deletedItems = JSON.parse(localStorage.getItem('seu-hub-deleted-items') || '[]');
                deletedItems.forEach(item => {
                    this.restoreFromRecycleBin(item.app);
                });
                
                // Refresh recycle bin window
                const recycleBinWindow = this.windows.find(w => w.config.title === 'Recycle Bin');
                if (recycleBinWindow) {
                    const content = recycleBinWindow.element.querySelector('.window-content');
                    content.innerHTML = this.createRecycleBinContent();
                    this.initializeRecycleBinListeners(recycleBinWindow.element);
                }
            });
        }

        // Empty bin
        const btnEmpty = root.querySelector('.btn-empty');
        if (btnEmpty) {
            btnEmpty.addEventListener('click', () => {
                if (confirm('هل أنت متأكد من إفراغ سلة المحذوفات نهائياً؟')) {
                    localStorage.setItem('seu-hub-deleted-items', '[]');
                    
                    // Refresh recycle bin window
                    const recycleBinWindow = this.windows.find(w => w.config.title === 'Recycle Bin');
                    if (recycleBinWindow) {
                        const content = recycleBinWindow.element.querySelector('.window-content');
                        content.innerHTML = this.createRecycleBinContent();
                        this.initializeRecycleBinListeners(recycleBinWindow.element);
                    }
                    
                    this.addNotification('تم إفراغ سلة المحذوفات', 'تم حذف جميع العناصر نهائياً', '🗑️');
                }
            });
        }
    }

    restoreFromRecycleBin(appName) {
        const deletedItems = JSON.parse(localStorage.getItem('seu-hub-deleted-items') || '[]');
        const itemIndex = deletedItems.findIndex(item => item.app === appName);
        
        if (itemIndex === -1) return;
        
        const item = deletedItems[itemIndex];
        
        // Remove from deleted items
        deletedItems.splice(itemIndex, 1);
        localStorage.setItem('seu-hub-deleted-items', JSON.stringify(deletedItems));
        
        // Restore position
        const positions = JSON.parse(localStorage.getItem('seu-hub-desktop-positions') || '{}');
        positions[appName] = item.position;
        localStorage.setItem('seu-hub-desktop-positions', JSON.stringify(positions));
        
        // Reload page to restore icon
        location.reload();
    }
}

// Initialize Desktop OS
const desktopOS = new DesktopOS();

// Context Menu
let contextMenu = null;

function createContextMenu(items, x, y) {
    // Remove existing menu
    if (contextMenu) {
        contextMenu.remove();
    }

    contextMenu = document.createElement('div');
    contextMenu.className = 'context-menu';
    contextMenu.style.left = `${x}px`;
    contextMenu.style.top = `${y}px`;

    items.forEach(item => {
        if (item.separator) {
            const separator = document.createElement('div');
            separator.className = 'context-separator';
            contextMenu.appendChild(separator);
        } else {
            const menuItem = document.createElement('div');
            menuItem.className = 'context-item';
            menuItem.innerHTML = `
                <span class="context-icon">${item.icon || ''}</span>
                <span>${item.label}</span>
            `;
            menuItem.addEventListener('click', () => {
                if (item.action) item.action();
                closeContextMenu();
            });
            contextMenu.appendChild(menuItem);
        }
    });

    document.body.appendChild(contextMenu);

    // Close on click outside
    setTimeout(() => {
        document.addEventListener('click', closeContextMenu);
    }, 0);
}

function closeContextMenu() {
    if (contextMenu) {
        contextMenu.remove();
        contextMenu = null;
    }
    document.removeEventListener('click', closeContextMenu);
}

// Desktop context menu
const desktopArea = document.querySelector('.desktop-container');
if (desktopArea) {
    desktopArea.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        
        createContextMenu([
        {
            icon: '🔄',
            label: 'تحديث',
            action: () => location.reload()
        },
        { separator: true },
        {
            icon: '🎨',
            label: 'تخصيص',
            action: () => desktopOS.openApp('settings')
        },
        {
            icon: '📋',
            label: 'لصق',
            action: () => console.log('Paste')
        },
        { separator: true },
        {
            icon: '⚙️',
            label: 'الإعدادات',
            action: () => desktopOS.openApp('settings')
        },
        {
            icon: '🛍️',
            label: 'متجر التطبيقات',
            action: () => desktopOS.openApp('app-store')
        }
    ], e.clientX, e.clientY);
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Alt + Tab (switch windows - simplified)
    if (e.altKey && e.key === 'Tab') {
        e.preventDefault();
        // TODO: Implement window switching
    }
    
    // Windows Key (open start menu)
    if (e.key === 'Meta' || e.key === 'OS') {
        e.preventDefault();
        desktopOS.toggleStartMenu();
    }
    
    // Esc (close active menu)
    if (e.key === 'Escape') {
        desktopOS.closeStartMenu();
        desktopOS.closeNotificationCenter();
    }
});

// Welcome notification
setTimeout(() => {
    desktopOS.addNotification(
        'نظام SEU-Hub جاهز',
        'يمكنك الآن استخدام جميع التطبيقات',
        '✅'
    );
}, 1000);
