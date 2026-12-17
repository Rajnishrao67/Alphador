"use client";

import React, { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { PERFUMES, type Perfume } from "@/data/perfumes";

export interface CartItem {
  slug: string;
  quantity: number;
}

interface PersistedBagState {
  items: CartItem[];
  promoApplied: boolean;
  giftWrap: boolean;
}

interface StoreContextValue {
  items: CartItem[];
  detailedItems: Array<{ perfume: Perfume; quantity: number }>;
  itemCount: number;
  subtotal: number;
  promoApplied: boolean;
  discountAmount: number;
  total: number;
  giftWrap: boolean;
  isBagOpen: boolean;
  isConciergeOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  openConcierge: () => void;
  closeConcierge: () => void;
  addToBag: (slug: string, qty?: number) => void;
  updateQty: (slug: string, qty: number) => void;
  removeFromBag: (slug: string) => void;
  togglePromo: () => void;
  toggleGiftWrap: () => void;
  clearBag: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "alphador_atelier_bag_v1";
const BAG_CHANGE_EVENT = "alphador:bag-change";
const DEFAULT_RAW = JSON.stringify({ items: [], promoApplied: true, giftWrap: true });

function subscribeBag(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(BAG_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(BAG_CHANGE_EVENT, onStoreChange);
  };
}

function getBagSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_RAW;
  } catch {
    return DEFAULT_RAW;
  }
}

function getServerBagSnapshot(): string {
  return DEFAULT_RAW;
}

function writeBagState(next: PersistedBagState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(BAG_CHANGE_EVENT));
  } catch {
    // ignore storage quota
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const rawState = useSyncExternalStore(subscribeBag, getBagSnapshot, getServerBagSnapshot);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);

  const bagState = useMemo<PersistedBagState>(() => {
    try {
      const parsed = JSON.parse(rawState) as Partial<PersistedBagState>;
      return {
        items: Array.isArray(parsed.items) ? parsed.items : [],
        promoApplied: typeof parsed.promoApplied === "boolean" ? parsed.promoApplied : true,
        giftWrap: typeof parsed.giftWrap === "boolean" ? parsed.giftWrap : true,
      };
    } catch {
      return { items: [], promoApplied: true, giftWrap: true };
    }
  }, [rawState]);

  const addToBag = useCallback(
    (slug: string, qty = 1) => {
      const existing = bagState.items.find((i) => i.slug === slug);
      const nextItems = existing
        ? bagState.items.map((i) => (i.slug === slug ? { ...i, quantity: i.quantity + qty } : i))
        : [...bagState.items, { slug, quantity: qty }];
      writeBagState({ ...bagState, items: nextItems });
      setIsBagOpen(true);
    },
    [bagState]
  );

  const updateQty = useCallback(
    (slug: string, qty: number) => {
      const nextItems =
        qty <= 0
          ? bagState.items.filter((i) => i.slug !== slug)
          : bagState.items.map((i) => (i.slug === slug ? { ...i, quantity: qty } : i));
      writeBagState({ ...bagState, items: nextItems });
    },
    [bagState]
  );

  const removeFromBag = useCallback(
    (slug: string) => {
      writeBagState({
        ...bagState,
        items: bagState.items.filter((i) => i.slug !== slug),
      });
    },
    [bagState]
  );

  const clearBag = useCallback(() => {
    writeBagState({ ...bagState, items: [] });
  }, [bagState]);

  const togglePromo = useCallback(() => {
    writeBagState({ ...bagState, promoApplied: !bagState.promoApplied });
  }, [bagState]);

  const toggleGiftWrap = useCallback(() => {
    writeBagState({ ...bagState, giftWrap: !bagState.giftWrap });
  }, [bagState]);

  const detailedItems = useMemo(() => {
    return bagState.items
      .map((item) => {
        const perfume = PERFUMES.find((p) => p.slug === item.slug);
        return perfume ? { perfume, quantity: item.quantity } : null;
      })
      .filter((x): x is { perfume: Perfume; quantity: number } => x !== null);
  }, [bagState.items]);

  const itemCount = useMemo(
    () => detailedItems.reduce((acc, item) => acc + item.quantity, 0),
    [detailedItems]
  );

  const subtotal = useMemo(
    () => detailedItems.reduce((acc, item) => acc + item.perfume.price * item.quantity, 0),
    [detailedItems]
  );

  const discountAmount = bagState.promoApplied ? Math.round(subtotal * 0.5) : 0;
  const total = subtotal - discountAmount;

  const value: StoreContextValue = {
    items: bagState.items,
    detailedItems,
    itemCount,
    subtotal,
    promoApplied: bagState.promoApplied,
    discountAmount,
    total,
    giftWrap: bagState.giftWrap,
    isBagOpen,
    isConciergeOpen,
    openBag: () => setIsBagOpen(true),
    closeBag: () => setIsBagOpen(false),
    openConcierge: () => setIsConciergeOpen(true),
    closeConcierge: () => setIsConciergeOpen(false),
    addToBag,
    updateQty,
    removeFromBag,
    togglePromo,
    toggleGiftWrap,
    clearBag,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
