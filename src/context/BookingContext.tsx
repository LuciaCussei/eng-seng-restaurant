import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface BookingDraft {
  customerName: string;
  customerPhone: string;
  bookingDate: string;
  bookingTime: string;
  guestCount: number;
  selectedDishIds: string[];
  message: string;
}

interface BookingContextValue {
  customerName: string;
  customerPhone: string;
  bookingDate: string;
  bookingTime: string;
  guestCount: number;
  selectedDishIds: string[];
  message: string;
  setCustomerName: (value: string) => void;
  setCustomerPhone: (value: string) => void;
  setBookingDate: (value: string) => void;
  setBookingTime: (value: string) => void;
  setGuestCount: (value: number) => void;
  setMessage: (value: string) => void;
  toggleDish: (dishId: string) => void;
  removeDish: (dishId: string) => void;
  clearDishes: () => void;
}

const STORAGE_KEY = "eng-seng-booking-draft";

const DEFAULT_DRAFT: BookingDraft = {
  customerName: "",
  customerPhone: "",
  bookingDate: "",
  bookingTime: "",
  guestCount: 2,
  selectedDishIds: [],
  message: "",
};

function loadDraft(): BookingDraft {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DRAFT;
    const parsed = JSON.parse(raw) as Partial<BookingDraft>;
    const validIds = Array.isArray(parsed.selectedDishIds)
      ? parsed.selectedDishIds.filter(
          (id): id is string => typeof id === "string" && id.length > 0
        )
      : [];
    const guests =
      typeof parsed.guestCount === "number" && Number.isFinite(parsed.guestCount)
        ? Math.max(1, Math.min(99, Math.floor(parsed.guestCount)))
        : 2;

    return {
      customerName:
        typeof parsed.customerName === "string" ? parsed.customerName : "",
      customerPhone:
        typeof parsed.customerPhone === "string" ? parsed.customerPhone : "",
      bookingDate:
        typeof parsed.bookingDate === "string" ? parsed.bookingDate : "",
      bookingTime:
        typeof parsed.bookingTime === "string" ? parsed.bookingTime : "",
      guestCount: guests,
      selectedDishIds: Array.from(new Set(validIds)),
      message: typeof parsed.message === "string" ? parsed.message : "",
    };
  } catch {
    return DEFAULT_DRAFT;
  }
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>(() => loadDraft());

  useEffect(() => {
    const saveDraft = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
      } catch {
        // Ignore storage quota or privacy-mode errors
      }
    };
    const timer = window.setTimeout(saveDraft, 200);
    return () => {
      window.clearTimeout(timer);
      saveDraft();
    };
  }, [draft]);

  const setCustomerName = useCallback((value: string) => {
    setDraft((prev) => ({ ...prev, customerName: value }));
  }, []);

  const setCustomerPhone = useCallback((value: string) => {
    setDraft((prev) => ({ ...prev, customerPhone: value }));
  }, []);

  const setBookingDate = useCallback((value: string) => {
    setDraft((prev) => ({ ...prev, bookingDate: value }));
  }, []);

  const setBookingTime = useCallback((value: string) => {
    setDraft((prev) => ({ ...prev, bookingTime: value }));
  }, []);

  const setGuestCount = useCallback((value: number) => {
    const clamped = Math.max(1, Math.min(99, Math.floor(value || 1)));
    setDraft((prev) => ({ ...prev, guestCount: clamped }));
  }, []);

  const setMessage = useCallback((value: string) => {
    setDraft((prev) => ({ ...prev, message: value }));
  }, []);

  const toggleDish = useCallback((dishId: string) => {
    if (!dishId) return;
    setDraft((prev) => {
      const exists = prev.selectedDishIds.includes(dishId);
      return {
        ...prev,
        selectedDishIds: exists
          ? prev.selectedDishIds.filter((id) => id !== dishId)
          : [...prev.selectedDishIds, dishId],
      };
    });
  }, []);

  const removeDish = useCallback((dishId: string) => {
    setDraft((prev) => ({
      ...prev,
      selectedDishIds: prev.selectedDishIds.filter((id) => id !== dishId),
    }));
  }, []);

  const clearDishes = useCallback(() => {
    setDraft((prev) => ({ ...prev, selectedDishIds: [] }));
  }, []);

  const value = useMemo<BookingContextValue>(
    () => ({
      customerName: draft.customerName,
      customerPhone: draft.customerPhone,
      bookingDate: draft.bookingDate,
      bookingTime: draft.bookingTime,
      guestCount: draft.guestCount,
      selectedDishIds: draft.selectedDishIds,
      message: draft.message,
      setCustomerName,
      setCustomerPhone,
      setBookingDate,
      setBookingTime,
      setGuestCount,
      setMessage,
      toggleDish,
      removeDish,
      clearDishes,
    }),
    [
      draft,
      setCustomerName,
      setCustomerPhone,
      setBookingDate,
      setBookingTime,
      setGuestCount,
      setMessage,
      toggleDish,
      removeDish,
      clearDishes,
    ]
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used inside BookingProvider");
  }
  return ctx;
}
