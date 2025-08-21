import { create } from 'zustand'

type State = { bookingId?: string; priceId?: string }
type Actions = { setBooking: (id: string) => void; setPrice: (id: string) => void }

export const useCheckoutStore = create<State & Actions>((set) => ({
  setBooking: (id) => set({ bookingId: id }),
  setPrice: (id) => set({ priceId: id })
}))
