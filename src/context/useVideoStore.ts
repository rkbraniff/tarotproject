import { create } from 'zustand'

type State = { muted: boolean; camera: boolean }
type Actions = { toggleMuted: () => void; toggleCamera: () => void }

export const useVideoStore = create<State & Actions>((set) => ({
  muted: false,
  camera: true,
  toggleMuted: () => set((s) => ({ muted: !s.muted })),
  toggleCamera: () => set((s) => ({ camera: !s.camera }))
}))
