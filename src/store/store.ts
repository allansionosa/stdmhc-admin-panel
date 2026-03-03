import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface itemsType {
  title: string;
  href?: string;
}

interface BreadcrumbProps {
  items: Array<itemsType>;
  actions: {
    setItems: (items: Array<itemsType>) => void;
  };
}

const useBreadcrumbStore = create<BreadcrumbProps>((set) => ({
  items: [],
  actions: {
    setItems: (items: Array<itemsType>) => set(() => ({ items: items })),
  },
}));
export const useBreadcrumb = () => useBreadcrumbStore((state) => state.items);
export const useBreadcrumbActions = () =>
  useBreadcrumbStore((state) => state.actions);

interface UserStoreProps {
  username: string | null;
  role: string | null;
  token: string;
  actions: {
    setUser: (username: string, role: string, token: string) => void;
    removeUser: () => void;
  };
}
const useUserStore = create<UserStoreProps>()(
  persist(
    (set) => ({
      username: null,
      role: null,
      token: '',
      actions: {
        setUser: (username: string, role: string, token: string) =>
          set(() => ({
            username,
            role,
            token,
          })),
        removeUser: () =>
          set(() => ({ username: null, role: null, token: '' })),
      },
    }),
    {
      name: 'user-storage', // Key to store in localStorage
      partialize: (state) => ({
        username: state.username,
        role: state.role,
        token: state.token,
      }), // Save only specific fields
    }
  )
);

export const useUser = () => useUserStore((state) => state);
export const useUserActions = () => useUserStore((state) => state.actions);
