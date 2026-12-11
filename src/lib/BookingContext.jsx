import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

/* Lets any page pre-fill the enquiry form (room, dates, guests, message) and jump to it. */
const Ctx = createContext(null);

export function BookingProvider({ children }) {
  const [draft, setDraftState] = useState({ id: 0, patch: {} });
  const setDraft = useCallback(patch => setDraftState(d => ({ id: d.id + 1, patch })), []);
  const value = useMemo(() => ({ draft, setDraft }), [draft, setDraft]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useBooking = () => useContext(Ctx);

export function useStartEnquiry() {
  const { setDraft } = useBooking();
  const navigate = useNavigate();
  return useCallback(patch => {
    setDraft(patch || {});
    navigate('/rooms-and-booking#book');
  }, [setDraft, navigate]);
}
