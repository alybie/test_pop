import { createContext, useCallback, useContext, useMemo, useState } from "react";

const VillageContext = createContext(null);

export function VillageProvider({ children }) {
  const [selected, setSelected] = useState(null);
  const [townHallOpen, setTownHallOpen] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [recenterTick, setRecenterTick] = useState(0);

  const recenter = useCallback(() => setRecenterTick((tick) => tick + 1), []);

  const value = useMemo(
    () => ({
      selected,
      setSelected,
      townHallOpen,
      setTownHallOpen,
      hintOpen,
      setHintOpen,
      recenter,
      recenterTick,
    }),
    [selected, townHallOpen, hintOpen, recenter, recenterTick]
  );

  return <VillageContext.Provider value={value}>{children}</VillageContext.Provider>;
}

export function useVillage() {
  const context = useContext(VillageContext);
  if (!context) throw new Error("useVillage doit être utilisé dans VillageProvider");
  return context;
}