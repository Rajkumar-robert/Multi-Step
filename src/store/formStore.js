import { create } from 'zustand';

export const useFormStore = create((set) => ({
  step: 1,
  data: {
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    zip: '',
    country: '',
    username: '',
    password: '',
  },
  setStep: (step) => set({ step }),
  setData: (newData) => set((state) => ({ data: { ...state.data, ...newData } })),
  reset: () => set({
    step: 1,
    data: {
      fullName: '',
      email: '',
      phone: '',
      street: '',
      city: '',
      zip: '',
      country: '',
      username: '',
      password: '',
    }
  }),
}));
