import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { petsApi } from '../api/client';
import type { Pet } from '../types';
import { useAuth } from './AuthContext';

interface PetContextValue {
  pets: Pet[];
  activePet: Pet | null;
  setActivePet: (pet: Pet) => void;
  loading: boolean;
  refresh: () => Promise<void>;
}

const PetContext = createContext<PetContextValue | null>(null);

export function PetProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [pets, setPets] = useState<Pet[]>([]);
  const [activePet, setActivePetState] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);

  const setActivePet = (pet: Pet) => setActivePetState(pet);

  const load = async () => {
    if (!user) { setLoading(false); return; }
    setLoading(true);
    try {
      const r = await petsApi.list();
      const p: Pet[] = r.data;
      setPets(p);
      if (p.length > 0) {
        setActivePetState((prev) =>
          prev ? (p.find((x) => x.id === prev.id) ?? p[0]) : p[0]
        );
      } else {
        setActivePetState(null);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [user]);

  return (
    <PetContext.Provider value={{ pets, activePet, setActivePet, loading, refresh: load }}>
      {children}
    </PetContext.Provider>
  );
}

export function usePet() {
  const ctx = useContext(PetContext);
  if (!ctx) throw new Error('usePet must be used within PetProvider');
  return ctx;
}
