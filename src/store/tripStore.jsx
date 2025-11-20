import toast from "react-hot-toast";
import { create } from "zustand";

export const useTripStore = create((set, get) => ({
  trip: [],
  cost: 0,

  programs: [],
  cruises: [],
  transfers: [],
  hotels: [],

  add: (category, item) => {
    try {
      const state = get();

      // program yoksa hotel eklenemez
      // price bilgisi

      // Eğer bu ilk item ise kontrol yok
      if (state.trip.length > 0) {
        const previous = state.trip[state.trip.length - 1];

        const previousTo = previous.to || previous.stay;
        const currentFrom = item.from || item.stay;

        if (previous.type !== "program" && item.type == "hotel") {
          toast.error("To add a hotel, first you need to add a program");
          return false;
        }

        if (previous.type == "program" && item.type !== "hotel") {
          if (previousTo !== currentFrom) {
            toast.error("Program and hotel must be in the same city");
            return false;
          }
          toast.error(
            "If you select and program, then you need to choose hotel to stay"
          );
          return false;
        }

        if (previousTo !== currentFrom) {
          toast.error(
            `Invalid addition: the starting point ${currentFrom.toUpperCase()} does not match the previous item's destination ${previousTo.toUpperCase()}.`
          );
          return false;
        }
      }

      const uniqueTripId = crypto.randomUUID();

      // Ekleme başarılı
      set((state) => ({
        trip: [...state.trip, { ...item, category, uniqueTripId }],
        [category]: [...state[category], { ...item, uniqueTripId }],
        cost: state.trip.reduce(
          (acc, i) => acc + (i.price || 0),
          item.price || 0
        ),
      }));

      return true;
    } catch (err) {
      console.error("TripStore add() validation error:", err);
      return false;
    }
  },

  remove: (category, uniqueTripId) => {
    try {
      set((state) => {
        const newTrip = state.trip.filter(
          (i) => i.uniqueTripId !== uniqueTripId
        );
        return {
          [category]: state[category].filter(
            (i) => i.uniqueTripId !== uniqueTripId
          ),
          trip: newTrip,
          cost: newTrip.reduce((acc, i) => acc + (i.price || 0), 0),
        };
      });
    } catch (err) {
      console.error("TripStore remove() error:", err);
      toast.error("An unexpected error occurred while removing the item");
    }
  },
}));
