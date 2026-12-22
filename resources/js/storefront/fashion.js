import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function extractColors(variants) {
    const seen = new Set();
    const result = [];
    (variants || []).forEach((v) => {
        if (v.color_id && !seen.has(v.color_id)) {
            seen.add(v.color_id);
            result.push({
                id: v.color_id,
                name: v.color_name || 'لون',
                hex: v.color_hex || '#262220',
            });
        }
    });
    return result;
}

function extractSizesForColor(variants, selectedColorId) {
    const list = variants || [];
    const hasColoredVariants = list.some((v) => v.color_id !== null && v.color_id !== undefined);
    const matching = list.filter((v) => {
        if (selectedColorId) {
            return v.color_id === selectedColorId;
        }
        return !hasColoredVariants || v.color_id === null;
    });

    const seen = new Set();
    const sizes = [];
    matching.forEach((v) => {
        if (v.size_id && !seen.has(v.size_id)) {
            seen.add(v.size_id);
            sizes.push({
                id: v.size_id,
                name: v.size_name || 'مقاس',
                stock_quantity: Number(v.stock_quantity || 0),
                variant_id: v.id,
            });
        }
    });
    return sizes;
}

function resolveActiveVariant(variants, selectedColorId, selectedSizeId) {
    const list = variants || [];
    if (list.length === 0) {
        return null;
    }

    const hasColors = list.some((v) => v.color_id !== null && v.color_id !== undefined);
    const matchingColor = list.filter((v) => {
        if (selectedColorId) {
            return v.color_id === selectedColorId;
        }
        return !hasColors || v.color_id === null;
    });

    const hasSizesInColor = matchingColor.some((v) => v.size_id !== null && v.size_id !== undefined);
    return matchingColor.find((v) => {
        if (selectedSizeId) {
            return v.size_id === selectedSizeId;
        }
        return !hasSizesInColor || v.size_id === null;
    }) || null;
}

function resolveColorImage(images, colorId, fallbackUrl) {
    if (colorId && Array.isArray(images)) {
        const match = images.find((img) => img.color_id === colorId && img.url);
        if (match) {
            return match.url;
        }
    }
    return fallbackUrl;
}

function postCartItem(url, payload) {
    return fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]')?.content || '',
            'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
    }).then(async (res) => {
        const data = await res.json().catch(() => ({}));
        return { ok: res.ok && Boolean(data.success || data.status), data };
    });
}

export function registerFashionComponents(Alpine) {
    Alpine.data('productCard', (config) => ({
        defaultImage: config.defaultImage,
        selectedImage: config.defaultImage,
        activeImage: config.defaultImage,
        selectedColorId: null,
        defaultVariantId: config.defaultVariantId || null,
        variants: Array.isArray(config.variants) ? config.variants : [],
        adding: false,
        addUrl: config.addUrl,

        resolveQuickVariantId() {
            if (this.variants.length === 0) {
                return this.defaultVariantId;
            }
            if (this.selectedColorId) {
                const match =
                    this.variants.find((v) => v.color_id === this.selectedColorId && v.stock_quantity > 0) ||
                    this.variants.find((v) => v.color_id === this.selectedColorId);
                if (match) {
                    return match.id;
                }
            }
            const firstInStock = this.variants.find((v) => v.stock_quantity > 0);
            return firstInStock ? firstInStock.id : (this.defaultVariantId || this.variants[0]?.id || null);
        },

        selectColor(colorId, imageUrl) {
            this.selectedColorId = colorId;
            this.selectedImage = imageUrl || this.defaultImage;
            this.activeImage = this.selectedImage;
        },

        previewColor(imageUrl) {
            if (imageUrl) {
                this.activeImage = imageUrl;
            }
        },

        resetPreview() {
            this.activeImage = this.selectedImage;
        },

        quickAddToCart() {
            if (!this.addUrl || this.adding) {
                return;
            }
            this.adding = true;

            const payload = { quantity: 1 };
            const variantId = this.resolveQuickVariantId();
            if (variantId) {
                payload.variant_id = variantId;
            }

            postCartItem(this.addUrl, payload)
                .then(({ ok, data }) => {
                    if (!ok) {
                        window.toastr?.error(data.message || 'تعذر إضافة القطعة للسلة');
                        return;
                    }
                    window.toastr?.success(data.message || 'تمت إضافة القطعة إلى السلة بنجاح');
                    window.dispatchEvent(new CustomEvent('cart-updated', {
                        detail: { count: data.cart_count ?? data.count },
                    }));
                })
                .catch(() => {
                    window.toastr?.error('حدث خطأ أثناء الإضافة للسلة');
                })
                .finally(() => {
                    this.adding = false;
                });
        },
    }));

    Alpine.data('productDetail', (config) => ({
        productId: config.productId,
        basePrice: Number(config.basePrice || 0),
        comparePrice: Number(config.comparePrice || 0),
        defaultImage: config.defaultImage,
        activeImage: config.defaultImage,
        addUrl: config.addUrl,
        checkoutUrl: config.checkoutUrl,
        variants: Array.isArray(config.variants) ? config.variants : [],
        images: Array.isArray(config.images) ? config.images : [],
        fallbackStock: Number(config.fallbackStock || 0),
        selectedColorId: null,
        selectedSizeId: null,
        quantity: 1,
        adding: false,
        sizeGuideOpen: false,

        init() {
            const firstVariant = this.variants.find((v) => v.stock_quantity > 0) || this.variants[0];
            if (firstVariant) {
                this.selectedColorId = firstVariant.color_id || null;
                this.selectedSizeId = firstVariant.size_id || null;
                this.activeImage = resolveColorImage(this.images, this.selectedColorId, this.defaultImage);
            }
        },

        colors() {
            return extractColors(this.variants);
        },

        selectedColorName() {
            if (!this.selectedColorId) {
                return '';
            }
            const found = this.colors().find((c) => c.id === this.selectedColorId);
            return found ? found.name : '';
        },

        sizesForSelectedColor() {
            return extractSizesForColor(this.variants, this.selectedColorId);
        },

        activeVariant() {
            return resolveActiveVariant(this.variants, this.selectedColorId, this.selectedSizeId);
        },

        galleryImages() {
            const seenUrls = new Set();
            const list = [];
            const addUnique = (url, colorId = null) => {
                if (url && !seenUrls.has(url)) {
                    seenUrls.add(url);
                    list.push({ url, color_id: colorId });
                }
            };

            if (this.selectedColorId) {
                this.images.filter((i) => i.color_id === this.selectedColorId).forEach((i) => addUnique(i.url, i.color_id));
            }
            addUnique(this.defaultImage, null);
            this.images.forEach((i) => addUnique(i.url, i.color_id));

            return list;
        },

        selectColor(colorId) {
            this.selectedColorId = colorId;
            this.activeImage = resolveColorImage(this.images, colorId, this.defaultImage);

            const availableSizes = this.sizesForSelectedColor();
            const currentStillValid = availableSizes.some((s) => s.id === this.selectedSizeId && s.stock_quantity > 0);
            if (!currentStillValid) {
                const firstInStock = availableSizes.find((s) => s.stock_quantity > 0) || availableSizes[0];
                this.selectedSizeId = firstInStock ? firstInStock.id : null;
            }
            this.clampQuantity();
        },

        selectSize(sizeId) {
            this.selectedSizeId = sizeId;
            this.clampQuantity();
        },

        effectivePrice() {
            const variant = this.activeVariant();
            if (variant && Number(variant.price) > 0) {
                return Number(variant.price);
            }
            return this.basePrice;
        },

        maxStock() {
            if (this.variants.length === 0) {
                return this.fallbackStock;
            }
            const variant = this.activeVariant();
            return variant ? Number(variant.stock_quantity || 0) : 0;
        },

        clampQuantity() {
            const max = Math.max(1, this.maxStock());
            if (this.quantity > max) {
                this.quantity = max;
            }
            if (this.quantity < 1) {
                this.quantity = 1;
            }
        },

        increase() {
            if (this.quantity < this.maxStock()) {
                this.quantity++;
            }
        },

        decrease() {
            if (this.quantity > 1) {
                this.quantity--;
            }
        },

        addToCart(redirectCheckout = false) {
            if (this.adding) {
                return;
            }
            const variant = this.activeVariant();
            if (this.variants.length > 0 && !variant) {
                window.toastr?.warning('يرجى اختيار اللون والمقاس المناسبين');
                return;
            }
            if (this.maxStock() < 1) {
                window.toastr?.error('هذا الخيار غير متوفر في المخزون حالياً');
                return;
            }

            this.adding = true;
            postCartItem(this.addUrl, {
                quantity: this.quantity,
                variant_id: variant ? variant.id : null,
                color_id: this.selectedColorId,
                size_id: this.selectedSizeId,
            })
                .then(({ ok, data }) => {
                    if (!ok) {
                        window.toastr?.error(data.message || 'تعذر إضافة القطعة للسلة');
                        return;
                    }
                    window.toastr?.success(data.message || 'تمت إضافة القطعة إلى السلة بنجاح');
                    window.dispatchEvent(new CustomEvent('cart-updated', {
                        detail: { count: data.cart_count ?? data.count },
                    }));
                    if (redirectCheckout && this.checkoutUrl) {
                        window.location.href = this.checkoutUrl;
                    }
                })
                .catch(() => {
                    window.toastr?.error('حدث خطأ أثناء الإضافة للسلة');
                })
                .finally(() => {
                    this.adding = false;
                });
        },
    }));

    Alpine.data('quickViewModal', (endpointTemplate) => ({
        isOpen: false,
        loading: false,
        error: null,
        product: null,
        activeImage: '',
        selectedColorId: null,
        selectedSizeId: null,
        quantity: 1,
        adding: false,

        init() {
            this.$watch('isOpen', (value) => {
                document.body.style.overflow = value ? 'hidden' : '';
            });
        },

        open(productId, initialColorId = null) {
            this.isOpen = true;
            this.loading = true;
            this.error = null;
            this.product = null;
            this.activeImage = '';
            this.selectedColorId = null;
            this.selectedSizeId = null;
            this.quantity = 1;

            const url = endpointTemplate.replace('__ID__', String(productId));
            fetch(url, { headers: { 'Accept': 'application/json' } })
                .then(async (res) => {
                    if (!res.ok) {
                        throw new Error('Failed to load product');
                    }
                    const data = await res.json();
                    this.product = data;
                    const variants = Array.isArray(data.variants) ? data.variants : [];
                    const preferred = initialColorId
                        ? variants.find((v) => v.color_id === initialColorId && v.stock_quantity > 0) ||
                          variants.find((v) => v.color_id === initialColorId)
                        : null;
                    const first = preferred || variants.find((v) => v.stock_quantity > 0) || variants[0];
                    this.selectedColorId = first ? first.color_id : null;
                    this.selectedSizeId = first ? first.size_id : null;
                    this.activeImage = resolveColorImage(data.images, this.selectedColorId, data.image_url);
                })
                .catch(() => {
                    this.error = 'تعذر تحميل تفاصيل المنتج، يرجى المحاولة مرة أخرى.';
                })
                .finally(() => {
                    this.loading = false;
                });
        },

        close() {
            this.isOpen = false;
        },

        colors() {
            return extractColors(this.product?.variants);
        },

        selectedColorName() {
            const match = this.colors().find((c) => c.id === this.selectedColorId);
            return match ? match.name : '';
        },

        sizesForColor() {
            return extractSizesForColor(this.product?.variants, this.selectedColorId);
        },

        selectedSizeName() {
            const match = this.sizesForColor().find((s) => s.id === this.selectedSizeId);
            return match ? match.name : '';
        },

        activeVariant() {
            return resolveActiveVariant(this.product?.variants, this.selectedColorId, this.selectedSizeId);
        },

        selectColor(colorId) {
            this.selectedColorId = colorId;
            this.activeImage = resolveColorImage(this.product?.images, colorId, this.product?.image_url || '');
            const sizes = this.sizesForColor();
            if (!sizes.some((s) => s.id === this.selectedSizeId && s.stock_quantity > 0)) {
                const first = sizes.find((s) => s.stock_quantity > 0) || sizes[0];
                this.selectedSizeId = first ? first.id : null;
            }
            this.clampQty();
        },

        selectSize(sizeId) {
            this.selectedSizeId = sizeId;
            this.clampQty();
        },

        clampQty() {
            const max = this.maxStock();
            if (max < 1) {
                this.quantity = 1;
            } else if (this.quantity > max) {
                this.quantity = max;
            }
        },

        incrementQty() {
            if (this.quantity < this.maxStock()) {
                this.quantity += 1;
            }
        },

        decrementQty() {
            if (this.quantity > 1) {
                this.quantity -= 1;
            }
        },

        effectivePrice() {
            const v = this.activeVariant();
            if (v && Number(v.price) > 0) return Number(v.price);
            return Number(this.product?.final_price || 0);
        },

        maxStock() {
            if (!this.product) return 0;
            const variants = this.product.variants || [];
            if (variants.length === 0) return Number(this.product.available_stock || 0);
            const v = this.activeVariant();
            return v ? Number(v.stock_quantity || 0) : 0;
        },

        addToCart() {
            if (!this.product || this.adding || this.maxStock() < 1) return;
            const variant = this.activeVariant();
            this.adding = true;
            postCartItem(this.product.add_to_cart_url, {
                quantity: this.quantity,
                variant_id: variant ? variant.id : null,
                color_id: this.selectedColorId,
                size_id: this.selectedSizeId,
            })
                .then(({ ok, data }) => {
                    if (!ok) {
                        window.toastr?.error(data.message || 'تعذر إضافة القطعة للسلة');
                        return;
                    }
                    window.toastr?.success(data.message || 'تمت إضافة القطعة إلى السلة بنجاح');
                    window.dispatchEvent(new CustomEvent('cart-updated', {
                        detail: { count: data.cart_count ?? data.count },
                    }));
                    this.close();
                })
                .catch(() => {
                    window.toastr?.error('حدث خطأ أثناء الإضافة للسلة');
                })
                .finally(() => {
                    this.adding = false;
                });
        },
    }));
}

export function initFashionMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const heroItems = document.querySelectorAll('[data-hero-stagger]');
    if (heroItems.length > 0) {
        gsap.from(heroItems, {
            opacity: 0,
            y: 26,
            rotateX: 6,
            transformPerspective: 1000,
            duration: 0.36,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
        });
    }

    const revealSections = document.querySelectorAll('[data-reveal-3d]');
    revealSections.forEach((section) => {
        gsap.from(section, {
            opacity: 0,
            y: 30,
            rotateX: 6,
            transformPerspective: 1100,
            duration: 0.38,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: section,
                start: 'top 88%',
                once: true,
            },
        });
    });

    const grids = document.querySelectorAll('[data-fashion-grid]');
    grids.forEach((grid) => {
        const cards = grid.querySelectorAll('[data-fashion-card]');
        if (cards.length > 0) {
            gsap.from(cards, {
                opacity: 0,
                y: 22,
                rotateX: 5,
                transformPerspective: 1000,
                duration: 0.34,
                stagger: 0.05,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: grid,
                    start: 'top 90%',
                    once: true,
                },
            });
        }
    });

    const heroStage = document.querySelector('[data-hero-stage]');
    if (heroStage) {
        gsap.to(heroStage, {
            yPercent: -4,
            ease: 'none',
            scrollTrigger: {
                trigger: heroStage,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
            },
        });
    }

    const marqueeTracks = document.querySelectorAll('[data-marquee-track]');
    marqueeTracks.forEach((track) => {
        const container = track.parentElement;
        if (!container) return;
        const overflow = track.scrollWidth - container.clientWidth;
        if (overflow > 8) {
            const isRtl = getComputedStyle(track).direction === 'rtl';
            const shiftPx = Math.min(overflow, track.scrollWidth * 0.35);
            gsap.to(track, {
                x: isRtl ? shiftPx : -shiftPx,
                duration: 16,
                ease: 'none',
                repeat: -1,
                yoyo: true,
            });
        }
    });

    window.addEventListener('load', () => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
    }, { once: true });
}
