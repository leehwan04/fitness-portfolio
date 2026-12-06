import { INITIAL_SCHEDULE } from '../data/studioData';

const BOOKINGS_KEY = 'solid_club_bookings_v1';
const SPOTS_KEY = 'solid_club_spots_v1';

const memoryStore = new Map();

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return memoryStore.has(key) ? memoryStore.get(key) : fallback;
  }
}

function safeWrite(key, value) {
  memoryStore.set(key, value);
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Fallback gracefully in restricted sandboxes
  }
}

function wait(ms = 220) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function generateBookingId() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SLD-26-${num}`;
}

export const MockStudioAPI = {
  getInitialBookings() {
    return safeRead(BOOKINGS_KEY, []);
  },

  getInitialSchedule() {
    const spotOverrides = safeRead(SPOTS_KEY, {});
    return INITIAL_SCHEDULE.map((item) => ({
      ...item,
      spots: typeof spotOverrides[item.id] === 'number' ? spotOverrides[item.id] : item.spots,
    }));
  },

  persistState(bookings, schedule) {
    safeWrite(BOOKINGS_KEY, bookings);
    const map = {};
    schedule.forEach((s) => {
      map[s.id] = s.spots;
    });
    safeWrite(SPOTS_KEY, map);
  },

  async createBooking(payload) {
    await wait(240);
    return {
      id: generateBookingId(),
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      ...payload,
    };
  },

  async updateBooking(id, patch) {
    await wait(180);
    return { id, ...patch, updatedAt: new Date().toISOString() };
  },

  async cancelBooking(id) {
    await wait(160);
    return { id, canceled: true };
  },
};
