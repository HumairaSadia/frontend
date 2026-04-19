// Mock data used as fallback when the backend is unreachable (dev/demo mode)
export const MOCK_RESOURCES = [
  { _id: 'r1', name: 'Computer Lab A', type: 'Computer Lab', capacity: 40 },
  { _id: 'r2', name: 'Computer Lab B', type: 'Computer Lab', capacity: 35 },
  { _id: 'r3', name: 'Seminar Hall 1', type: 'Seminar Library', capacity: 80 },
  { _id: 'r4', name: 'Seminar Hall 2', type: 'Seminar Library', capacity: 60 },
  { _id: 'r5', name: 'Projector Room 101', type: 'Projector', capacity: 30 },
  { _id: 'r6', name: 'Projector Room 202', type: 'Projector', capacity: 25 },
  { _id: 'r7', name: 'Conference Room A', type: 'Conference Room', capacity: 20 },
  { _id: 'r8', name: 'Conference Room B', type: 'Conference Room', capacity: 15 },
]

export const MOCK_BOOKINGS = [
  {
    _id: 'b1',
    requested_by: 'Humayra Sadia',
    resource_name: 'Computer Lab A',
    booking_date: '2026-04-22',
  },
  {
    _id: 'b2',
    requested_by: 'Rafiq Ahmed',
    resource_name: 'Seminar Hall 1',
    booking_date: '2026-04-23',
  },
  {
    _id: 'b3',
    requested_by: 'Nusrat Jahan',
    resource_name: 'Projector Room 101',
    booking_date: '2026-04-25',
  },
]

export const IS_MOCK_MODE = import.meta.env.VITE_MOCK_MODE === 'true'
