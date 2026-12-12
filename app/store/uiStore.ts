import { create } from "zustand";

interface UIStore {
  isSpinWheelOpen: boolean;
  openSpinWheel: () => void;
  closeSpinWheel: () => void;
  wonDiscount: number;
  setWonDiscount: (discount: number) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isSpinWheelOpen: false,
  openSpinWheel: () => set({ isSpinWheelOpen: true }),
  closeSpinWheel: () => set({ isSpinWheelOpen: false }),
  wonDiscount: 0,
  setWonDiscount: (discount) => set({ wonDiscount: discount }),
}));