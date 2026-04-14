import { create } from "zustand";
import { IUser } from "@/shared/types/interfaces/user.interface";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { initAmplitudeSession } from "@/lib/amplitude-session";

interface AuthState {
  isAuthorized: boolean;
  user: IUser | null;
  isLoading: boolean;
  setIsAuthorized: (isAuthorized: boolean) => void;
  setUser: (user: IUser | null) => void;
  fetchUser: () => Promise<void>;
}

const useAuthStore = create<AuthState>((set) => ({
  isAuthorized: false,
  user: null,
  isLoading: false,
  setIsAuthorized: (isAuthorized) => set({ isAuthorized }),
  setUser: (user) => {
    set({ user });
    if (user?.id) {
      initAmplitudeSession({ userId: user.id });
    }
  },
  fetchUser: async () => {
    set({ isLoading: true });
    try {
      const res = await baseFetch<IUser>("auth/user");
      if (res.ok) {
        set({ user: res.data });
      }
    } finally {
      set({ isLoading: false });
    }
  },
}));

export default useAuthStore;
