import { createContext, useCallback, useContext, useMemo, useState, useEffect, useRef } from "react";

const VillageContext = createContext(null);

export function VillageProvider({ children }) {
  const [selected, setSelected] = useState(null);
  const [townHallOpen, setTownHallOpen] = useState(false);
  const [place, setPlace] = useState(null);
  const [location, setLocation] = useState("square");
  const [hintOpen, setHintOpen] = useState(false);
  const [recenterTick, setRecenterTick] = useState(0);
  const [userSpecies, setUserSpecies] = useState("felin");
  const travelCallbacks = useRef(new Set());

  useEffect(() => {
    try {
      const raw = localStorage.getItem("popop-save-v1");
      if (raw) {
        const save = JSON.parse(raw);
        if (save?.species) setUserSpecies(save.species);
      }
    } catch {
      // fallback "felin" déjà défini
    }
  }, []);

  const recenter = useCallback(() => setRecenterTick((tick) => tick + 1), []);

  const travelTo = useCallback((key, card = null) => {
    setSelected(null);
    setTownHallOpen(false);
    setLocation(key);
    setPlace(card);
    setRecenterTick((tick) => tick + 1);
    // Notify travel callbacks
    travelCallbacks.current.forEach((cb) => cb(key));
  }, []);

  const goToSquare = useCallback(() => {
    setSelected(null);
    setTownHallOpen(false);
    setPlace(null);
    setLocation("square");
    setRecenterTick((tick) => tick + 1);
    travelCallbacks.current.forEach((cb) => cb("square"));
  }, []);

  const registerTravelCallback = useCallback((cb) => {
    travelCallbacks.current.add(cb);
    return () => travelCallbacks.current.delete(cb);
  }, []);

  const value = useMemo(
    () => ({
      selected,
      setSelected,
      townHallOpen,
      setTownHallOpen,
      place,
      setPlace,
      location,
      travelTo,
      goToSquare,
      hintOpen,
      setHintOpen,
      recenter,
      recenterTick,
      userSpecies,
      registerTravelCallback,
    }),
    [
      selected,
      townHallOpen,
      place,
      location,
      travelTo,
      goToSquare,
      hintOpen,
      recenter,
      recenterTick,
      userSpecies,
    ]
  );

  return <VillageContext.Provider value={value}>{children}</VillageContext.Provider>;
}

export function useVillage() {
  const context = useContext(VillageContext);
  if (!context) throw new Error("useVillage doit être utilisé dans VillageProvider");
  return context;
}