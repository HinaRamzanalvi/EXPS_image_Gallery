/**
 * Nexus Gallery - Task 1: Image Gallery
 * EXPS Nexus Frontend Development Internship
 */

document.addEventListener('DOMContentLoaded', () => {
    // Gallery Data
    const galleryItems = [
        {
            id: 1,
            title: "Mountain Sunrise",
            category: "mountains",
            photographer: "Ales Krivec",
            dimensions: "1200 x 800",
            tags: ["snow", "sunrise", "alps", "peak"],
            caption: "Breathtaking view of the sun rising over the snow-capped peaks of the Julian Alps.",
            url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 2,
            title: "Azure Beach",
            category: "beach",
            photographer: "Sean Oulashin",
            dimensions: "1200 x 800",
            tags: ["ocean", "sand", "tropical", "vacation"],
            caption: "Crystal clear turquoise waters meeting the white sandy shore of a secluded tropical island.",
            url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 3,
            title: "Urban Nightscape",
            category: "city",
            photographer: "Luca Bravo",
            dimensions: "1200 x 800",
            tags: ["lights", "skyline", "architecture", "metropolis"],
            caption: "The vibrant city lights reflecting off the modern architecture of Shinjuku at night.",
            url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 4,
            title: "Forest Path",
            category: "nature",
            photographer: "Sebastian Unrau",
            dimensions: "1200 x 800",
            tags: ["trees", "green", "path", "serene"],
            caption: "A peaceful path leading through a lush green deciduous forest in the height of summer.",
            url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 5,
            title: "Majestic Lion",
            category: "animals",
            photographer: "Marsel van Oosten",
            dimensions: "1200 x 800",
            tags: ["wildlife", "safari", "predator", "savanna"],
            caption: "A powerful lion resting in the golden grasses of the African savanna during golden hour.",
            url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 10,
            title: "Giant Panda",
            category: "animals",
            photographer: "Sid Balachandran",
            dimensions: "1200 x 800",
            tags: ["panda", "mammal", "bamboo", "china", "cute"],
            caption: "A peaceful Giant Panda munching on fresh bamboo leaves in a lush forest.",
            url: "https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 13,
            title: "Red Panda",
            category: "animals",
            photographer: "Geran de Klerk",
            dimensions: "1200 x 800",
            tags: ["panda", "mammal", "furry", "cute", "climbing"],
            caption: "An adorable red panda resting on a mossy branch in its forest home.",
            url: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 11,
            title: "Tokyo Neon",
            category: "city",
            photographer: "Jezael Melgoza",
            dimensions: "1200 x 800",
            tags: ["japan", "night", "street", "cyberpunk"],
            caption: "Vibrant neon signs illuminating a busy street in Shinjuku during a light drizzle.",
            url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 12,
            title: "Alpine Lake",
            category: "mountains",
            photographer: "Eberhard Grossgasteiger",
            dimensions: "1200 x 800",
            tags: ["water", "reflection", "calm", "landscape"],
            caption: "A mirror-like lake reflecting the surrounding mountain range and pine forests.",
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 14,
            title: "Turquoise Cove",
            category: "beach",
            photographer: "Nattu Adnan",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["ocean", "beach", "cove", "sand", "aerial"],
            caption: "A spectacular aerial view of a turquoise ocean cove with gentle waves washing over soft white sands.",
            url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 15,
            title: "Majestic Red Fox",
            category: "animals",
            photographer: "Ray Hennessy",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["fox", "wildlife", "mammal", "forest", "predator"],
            caption: "An elegant red fox standing alert in a serene forest setting, captured during a beautiful golden hour.",
            url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 16,
            title: "Modern Glass Facade",
            category: "city",
            photographer: "Joel Filipe",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["architecture", "glass", "modern", "building", "design"],
            caption: "Stunning abstract architectural photography of a modern high-rise building with reflective glass panels.",
            url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 17,
            title: "Dolomites Peak",
            category: "mountains",
            photographer: "Sven-Erik Arndt",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["peaks", "dolomites", "cliffs", "landscape", "clouds"],
            caption: "The rugged, towering peaks of the Italian Dolomites surrounded by dramatic, fast-moving mountain clouds.",
            url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 18,
            title: "Golden Gate Bridge",
            category: "city",
            photographer: "Sohail Na",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["bridge", "san francisco", "travel", "landmark", "sunset"],
            caption: "A warm sunset glowing behind the iconic Golden Gate Bridge, with light fog rolling across the bay.",
            url: "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 19,
            title: "Misty Pine Forest",
            category: "nature",
            photographer: "Kalen Emsley",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["forest", "fog", "mist", "pines", "trees"],
            caption: "A quiet, moody pine forest covered in dense morning fog, creating an ethereal and peaceful landscape.",
            url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 20,
            title: "Tropical Palm Beach",
            category: "beach",
            photographer: "Manuel Meurisse",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["beach", "palm", "sea", "vacation"],
            caption: "Beautiful tropical beach with leaning palm trees and crystal-clear turquoise waters under a sunny sky.",
            url: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 21,
            title: "African Leopard",
            category: "animals",
            photographer: "Geran de Klerk",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["leopard", "wildlife", "cat", "predator", "safari"],
            caption: "A gorgeous African leopard lying gracefully on a tree branch, looking alertly into the distance.",
            url: "https://images.unsplash.com/photo-1504006833117-8886a35509e2?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1504006833117-8886a35509e2?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 22,
            title: "Geometric Spiral Stairs",
            category: "city",
            photographer: "Michael B.",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["architecture", "spiral", "stairs", "design", "abstract"],
            caption: "An elegant and mesmerizing look up a white spiral staircase displaying modern minimalist architecture.",
            url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 23,
            title: "Snowy Peak Vista",
            category: "mountains",
            photographer: "Benjamin Voros",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["snow", "peaks", "climbing", "glacier", "sky"],
            caption: "Magnificent snow-covered mountain peaks stretching across the horizon under a clear blue sky.",
            url: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 24,
            title: "Kyoto Yasaka Pagoda",
            category: "city",
            photographer: "Sorin Gheorghita",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["japan", "kyoto", "pagoda", "temple", "sunset"],
            caption: "The historic Yasaka Pagoda standing majestically over the streets of Kyoto during a warm evening sunset.",
            url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 25,
            title: "Autumn Forest Canopy",
            category: "nature",
            photographer: "Veeterzy",
            dimensions: "1200 x 800",
            width: 1200,
            height: 800,
            tags: ["autumn", "forest", "trees", "leaves", "foliage"],
            caption: "Looking up at a golden canopy of autumn trees with sunlight filtering through the vibrant leaves.",
            url: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=80",
            thumb: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=200&q=80"
        }
    ];

    // State
    let currentFilteredItems = [...galleryItems];
    let favorites = JSON.parse(localStorage.getItem('nexus-gallery-favorites')) || [];
    let currentLightboxIndex = 0;
    let isDarkMode = false;
    let currentView = 'all'; // 'all' or 'favorites'
    let currentSort = 'default';

    // Selectors
    const galleryGrid = document.getElementById('gallery-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('image-search');
    const emptyState = document.getElementById('empty-state');
    const resetFiltersBtn = document.getElementById('reset-filters');
    const themeToggle = document.getElementById('theme-toggle');
    const viewToggleBtns = document.querySelectorAll('.toggle-btn');
    const sortSelect = document.getElementById('sort-select');
    
    // Stats Selectors
    const statTotal = document.getElementById('stat-total');
    const statCategories = document.getElementById('stat-categories');
    const statFavorites = document.getElementById('stat-favorites');

    // Lightbox Selectors
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCounter = document.getElementById('current-index');
    const lightboxTotal = document.getElementById('total-count');
    const lightboxThumbs = document.getElementById('lightbox-thumbnails');
    const lightboxTags = document.getElementById('lightbox-tags');
    const metaCategory = document.getElementById('meta-category');
    const metaPhotographer = document.getElementById('meta-photographer');
    const metaDimensions = document.getElementById('meta-dimensions');
    
    const closeLightboxBtn = document.getElementById('close-lightbox');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const favBtnLightbox = document.getElementById('fav-btn-lightbox');
    const shareBtn = document.getElementById('share-btn');
    const downloadBtn = document.getElementById('download-btn');
    
    const toast = document.getElementById('toast');

    /**
     * Render the gallery grid based on current filtered items
     */
    function renderGallery() {
        galleryGrid.innerHTML = '';
        
        if (currentFilteredItems.length === 0) {
            updateEmptyState();
            emptyState.classList.remove('hidden');
            galleryGrid.classList.add('hidden');
            return;
        }

        emptyState.classList.add('hidden');
        galleryGrid.classList.remove('hidden');

        currentFilteredItems.forEach((item, index) => {
            const isFav = favorites.includes(item.id);
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.setAttribute('data-id', item.id);
            galleryItem.innerHTML = `
                <div class="gallery-image-box">
                    <img src="${item.url}" alt="${item.title}" loading="lazy" onerror="handleImageError(this)">
                    <div class="gallery-overlay">
                        <span class="item-category">${item.category}</span>
                        <h3 class="item-title">${item.title}</h3>
                    </div>
                    <button class="fav-btn ${isFav ? 'active' : ''}" title="${isFav ? 'Remove from favorites' : 'Add to favorites'}" aria-label="Toggle favorite">
                        <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            `;
            
            // Image click opens lightbox
            galleryItem.querySelector('.gallery-image-box').addEventListener('click', (e) => {
                if (e.target.closest('.fav-btn')) return;
                openLightbox(index);
            });

            // Favorite button click
            galleryItem.querySelector('.fav-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                toggleFavorite(item.id);
            });
            
            galleryGrid.appendChild(galleryItem);
        });
        
        updateStats();
    }

    /**
     * Filter items by category, search query, and view
     */
    function filterGallery() {
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        const searchQuery = searchInput.value.toLowerCase().trim();

        currentFilteredItems = galleryItems.filter(item => {
            const matchesView = currentView === 'all' || favorites.includes(item.id);
            const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
            const matchesSearch = item.title.toLowerCase().includes(searchQuery) || 
                                 item.caption.toLowerCase().includes(searchQuery) ||
                                 item.tags.some(tag => tag.toLowerCase().includes(searchQuery));
            return matchesView && matchesFilter && matchesSearch;
        });

        sortGallery();
    }

    /**
     * Sort the filtered items
     */
    function sortGallery() {
        switch (currentSort) {
            case 'az':
                currentFilteredItems.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'za':
                currentFilteredItems.sort((a, b) => b.title.localeCompare(a.title));
                break;
            case 'favorites':
                currentFilteredItems.sort((a, b) => {
                    const aFav = favorites.includes(a.id);
                    const bFav = favorites.includes(b.id);
                    if (aFav === bFav) return 0;
                    return aFav ? -1 : 1;
                });
                break;
            default:
                // Sort by ID to restore original order
                currentFilteredItems.sort((a, b) => a.id - b.id);
        }
        renderGallery();
    }

    /**
     * Favorites Logic
     */
    function toggleFavorite(id) {
        const index = favorites.indexOf(id);
        if (index === -1) {
            favorites.push(id);
        } else {
            favorites.splice(index, 1);
        }
        
        localStorage.setItem('nexus-gallery-favorites', JSON.stringify(favorites));
        
        // Update UI
        const gridItems = document.querySelectorAll(`.gallery-item[data-id="${id}"]`);
        gridItems.forEach(item => {
            const btn = item.querySelector('.fav-btn');
            const isFav = favorites.includes(id);
            btn.classList.toggle('active', isFav);
            btn.querySelector('i').className = isFav ? 'fas fa-heart' : 'far fa-heart';
            btn.title = isFav ? 'Remove from favorites' : 'Add to favorites';
        });

        // Update lightbox button if open
        const currentItem = currentFilteredItems[currentLightboxIndex];
        if (lightbox.classList.contains('active') && currentItem && currentItem.id === id) {
            const isFav = favorites.includes(id);
            favBtnLightbox.classList.toggle('active', isFav);
            favBtnLightbox.querySelector('i').className = isFav ? 'fas fa-heart' : 'far fa-heart';
        }

        // If in favorites view, we might need to re-filter
        if (currentView === 'favorites') {
            filterGallery();
        } else {
            updateStats();
        }
    }

    /**
     * Lightbox Functions
     */
    function openLightbox(index) {
        currentLightboxIndex = index;
        updateLightboxContent();
        renderLightboxThumbnails();
        
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('scroll-lock');

        // Update URL
        const item = currentFilteredItems[index];
        updateURL(item.id);
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('scroll-lock');
        
        if (document.fullscreenElement) {
            document.exitFullscreen();
        }

        // Clear URL parameter
        updateURL(null);
    }

    function updateLightboxContent() {
        const item = currentFilteredItems[currentLightboxIndex];
        if (!item) return;

        // Reset state
        lightboxImg.style.opacity = 0;
        
        // Update URL and basic attributes
        lightboxImg.src = item.url;
        lightboxImg.alt = item.title;
        
        // If the image is already cached/loaded, show it immediately
        if (lightboxImg.complete) {
            lightboxImg.style.opacity = 1;
        } else {
            lightboxImg.onload = () => {
                lightboxImg.style.opacity = 1;
            };
        }

        // Handle loading errors
        lightboxImg.onerror = () => {
            handleImageError(lightboxImg);
            lightboxImg.style.opacity = 1;
        };

        // Update Info
        lightboxTitle.textContent = item.title;
        lightboxCaption.textContent = item.caption;
        lightboxCounter.textContent = currentLightboxIndex + 1;
        lightboxTotal.textContent = currentFilteredItems.length;

        // Update Meta
        metaCategory.textContent = item.category;
        metaPhotographer.textContent = item.photographer;
        metaDimensions.textContent = item.dimensions;

        // Update Tags
        lightboxTags.innerHTML = '';
        item.tags.forEach(tag => {
            const tagEl = document.createElement('span');
            tagEl.className = 'tag';
            tagEl.textContent = `#${tag}`;
            lightboxTags.appendChild(tagEl);
        });

        // Update Favorite Button
        const isFav = favorites.includes(item.id);
        favBtnLightbox.classList.toggle('active', isFav);
        favBtnLightbox.querySelector('i').className = isFav ? 'fas fa-heart' : 'far fa-heart';

        // Update active thumbnail
        const thumbs = document.querySelectorAll('.thumb');
        thumbs.forEach((t, i) => {
            if (i === currentLightboxIndex) {
                t.classList.add('active');
                t.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            } else {
                t.classList.remove('active');
            }
        });
        
        // Update URL
        updateURL(item.id);
    }

    function renderLightboxThumbnails() {
        lightboxThumbs.innerHTML = '';
        currentFilteredItems.forEach((item, index) => {
            const thumb = document.createElement('img');
            thumb.src = item.thumb;
            thumb.className = `thumb ${index === currentLightboxIndex ? 'active' : ''}`;
            thumb.alt = `Thumbnail ${index + 1}`;
            thumb.addEventListener('click', () => {
                currentLightboxIndex = index;
                updateLightboxContent();
            });
            lightboxThumbs.appendChild(thumb);
        });
    }

    function nextImage() {
        if (currentFilteredItems.length <= 1) return;
        currentLightboxIndex = (currentLightboxIndex + 1) % currentFilteredItems.length;
        updateLightboxContent();
    }

    function prevImage() {
        if (currentFilteredItems.length <= 1) return;
        currentLightboxIndex = (currentLightboxIndex - 1 + currentFilteredItems.length) % currentFilteredItems.length;
        updateLightboxContent();
    }

    /**
     * Actions: Download & Share
     */
    async function downloadImage() {
        const item = currentFilteredItems[currentLightboxIndex];
        try {
            const response = await fetch(item.url);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `nexus-gallery-${item.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
            showToast('Download failed. Please try again.');
        }
    }

    async function shareImage() {
        const item = currentFilteredItems[currentLightboxIndex];
        const shareData = {
            title: item.title,
            text: item.caption,
            url: window.location.origin + window.location.pathname + '?image=' + item.id
        };

        if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                if (err.name !== 'AbortError') copyToClipboard(shareData.url);
            }
        } else {
            copyToClipboard(shareData.url);
        }
    }

    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Link copied to clipboard!');
        });
    }

    function showToast(message) {
        document.getElementById('toast-message').textContent = message;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3000);
    }

    /**
     * Stats & UI Helpers
     */
    function updateStats() {
        statTotal.textContent = galleryItems.length;
        statCategories.textContent = new Set(galleryItems.map(item => item.category)).size;
        statFavorites.textContent = favorites.length;
        
        // Update redesigned premium header favorites badge
        const favBadge = document.getElementById('fav-badge');
        if (favBadge) {
            favBadge.textContent = favorites.length;
        }
    }

    function updateEmptyState() {
        const title = document.getElementById('empty-title');
        const text = document.getElementById('empty-text');
        
        if (currentView === 'favorites' && favorites.length === 0) {
            title.textContent = "No favorites yet";
            text.textContent = "Start adding images to your favorites to see them here!";
        } else {
            title.textContent = "No images found";
            text.textContent = "Try adjusting your search or filters to find what you're looking for.";
        }
    }

    function handleImageError(img) {
        const container = img.parentElement;
        container.innerHTML = `
            <div class="img-fallback">
                <i class="fas fa-image"></i>
                <span>Image not available</span>
            </div>
        `;
    }

    /**
     * URL State Management
     */
    function updateURL(id) {
        const url = new URL(window.location);
        if (id) {
            url.searchParams.set('image', id);
        } else {
            url.searchParams.delete('image');
        }
        window.history.pushState({}, '', url);
    }

    function checkURLParams() {
        const params = new URLSearchParams(window.location.search);
        const imageId = parseInt(params.get('image'));
        if (imageId) {
            const index = galleryItems.findIndex(item => item.id === imageId);
            if (index !== -1) {
                // Ensure the item is in currentFilteredItems for lightbox consistency
                // If it's not (e.g. filtered by category), we reset filters
                const filteredIndex = currentFilteredItems.findIndex(item => item.id === imageId);
                if (filteredIndex !== -1) {
                    openLightbox(filteredIndex);
                } else {
                    // Reset filters to show the image
                    searchInput.value = '';
                    filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
                    filterGallery();
                    const newIndex = currentFilteredItems.findIndex(item => item.id === imageId);
                    openLightbox(newIndex);
                }
            }
        }
    }

    /**
     * Theme Toggle
     */
    function toggleTheme() {
        isDarkMode = !isDarkMode;
        document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
        themeToggle.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('nexus-gallery-theme', isDarkMode ? 'dark' : 'light');
    }

    /**
     * Event Listeners
     */
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterGallery();
        });
    });

    // View Toggle (All / Favorites)
    viewToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewToggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentView = btn.dataset.view;
            filterGallery();
        });
    });

    // Sorting
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        sortGallery();
    });

    // Search input
    searchInput.addEventListener('input', filterGallery);

    // Reset filters
    resetFiltersBtn.addEventListener('click', () => {
        searchInput.value = '';
        currentView = 'all';
        currentSort = 'default';
        sortSelect.value = 'default';
        viewToggleBtns.forEach(b => b.classList.toggle('active', b.dataset.view === 'all'));
        filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
        filterGallery();
    });

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Lightbox actions
    closeLightboxBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', nextImage);
    prevBtn.addEventListener('click', prevImage);
    favBtnLightbox.addEventListener('click', () => {
        const item = currentFilteredItems[currentLightboxIndex];
        if (item) toggleFavorite(item.id);
    });
    downloadBtn.addEventListener('click', downloadImage);
    shareBtn.addEventListener('click', shareImage);
    
    // Click outside lightbox content to close
    lightbox.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);

    // Fullscreen toggle
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            lightbox.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable full-screen mode: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });

    // Popstate (Back/Forward button)
    window.addEventListener('popstate', () => {
        const params = new URLSearchParams(window.location.search);
        if (!params.has('image')) {
            if (lightbox.classList.contains('active')) closeLightbox();
        } else {
            checkURLParams();
        }
    });

    // Redesigned Header: Interactivity & Navigation
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            const icon = mobileMenuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fas fa-times';
                mobileMenuToggle.setAttribute('aria-label', 'Close navigation menu');
            } else {
                icon.className = 'fas fa-bars';
                mobileMenuToggle.setAttribute('aria-label', 'Open navigation menu');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileMenuToggle.querySelector('i').className = 'fas fa-bars';
                mobileMenuToggle.setAttribute('aria-label', 'Open navigation menu');
            }
        });
    }

    // Connect Main Navigation Favorites links to toggle views
    const favTriggers = [
        document.getElementById('header-favorites-btn'),
        document.getElementById('nav-favorites-trigger')
    ];
    favTriggers.forEach(trigger => {
        if (trigger) {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const favBtn = document.querySelector('.toggle-btn[data-view="favorites"]');
                if (favBtn) {
                    favBtn.click();
                    const gallerySection = document.getElementById('gallery-grid');
                    if (gallerySection) {
                        gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                    if (navMenu && navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                        if (mobileMenuToggle) mobileMenuToggle.querySelector('i').className = 'fas fa-bars';
                    }
                }
            });
        }
    });

    // Main Navigation Links Active State
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href') === '#') e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Close mobile menu
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (mobileMenuToggle) mobileMenuToggle.querySelector('i').className = 'fas fa-bars';
            }
        });
    });

    // Initialize
    const savedTheme = localStorage.getItem('nexus-gallery-theme');
    if (savedTheme === 'dark') {
        toggleTheme();
    }

    filterGallery();
    checkURLParams();
});
