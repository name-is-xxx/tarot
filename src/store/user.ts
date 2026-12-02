import { create } from "zustand";
import { persist } from "zustand/middleware";

type UserState = {
  user: API.user | undefined;
  setUser: (user: API.user | undefined) => void;
};

const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: undefined,
      setUser: (user) => set({ user }),
    }),
    { name: "userStore" },
  ),
);

export default useUserStore;
