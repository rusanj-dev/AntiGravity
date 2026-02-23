import { create } from 'zustand';

const useStore = create((set, get) => ({
    // --- Search ---
    searchQuery: '',
    setSearchQuery: (query) => set({ searchQuery: query }),

    // --- Design List (Add To List feature) ---
    designList: [],
    addToList: (entry) => {
        if (!entry || entry.trim() === '') return;
        const trimmed = entry.trim();
        set((state) => {
            if (state.designList.includes(trimmed)) return state;
            return { designList: [...state.designList, trimmed] };
        });
    },
    removeFromList: (entry) =>
        set((state) => ({
            designList: state.designList.filter((item) => item !== entry),
        })),
    clearList: () => set({ designList: [] }),

    // --- Cart ---
    cartItems: [],
    addToCart: (product) =>
        set((state) => {
            const exists = state.cartItems.find((item) => item.id === product.id);
            if (exists) {
                return {
                    cartItems: state.cartItems.map((item) =>
                        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
                    ),
                };
            }
            return { cartItems: [...state.cartItems, { ...product, qty: 1 }] };
        }),
    removeFromCart: (productId) =>
        set((state) => ({
            cartItems: state.cartItems.filter((item) => item.id !== productId),
        })),
    getCartCount: () => {
        return get().cartItems.reduce((sum, item) => sum + item.qty, 0);
    },

    // --- Favorites ---
    favoriteIds: [],
    toggleFavorite: (productId) =>
        set((state) => {
            const isFav = state.favoriteIds.includes(productId);
            return {
                favoriteIds: isFav
                    ? state.favoriteIds.filter((id) => id !== productId)
                    : [...state.favoriteIds, productId],
            };
        }),

    // --- Auth ---
    isLoggedIn: true,
    logout: () => set({ isLoggedIn: false, cartItems: [], favoriteIds: [], designList: [] }),
    login: () => set({ isLoggedIn: true }),

    // --- Toast notifications ---
    toastMessage: '',
    showToast: (message) => {
        set({ toastMessage: message });
        setTimeout(() => set({ toastMessage: '' }), 2500);
    },
}));

export default useStore;
