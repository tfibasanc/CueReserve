import { TABLE_TYPES, TABLE_STATUS, BOOKING_STATUS, PAYMENT_METHODS } from './constants';

// Dummy tables data
export const dummyTables = [
  {
    id: 1,
    name: 'Table 101',
    type: TABLE_TYPES.STANDARD,
    status: TABLE_STATUS.AVAILABLE,
    capacity: 4,
    hourlyRate: 250,
    description: 'Standard 8-ball pool table with professional felt',
    image: 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=800',
  },
  {
    id: 2,
    name: 'Table 102',
    type: TABLE_TYPES.STANDARD,
    status: TABLE_STATUS.OCCUPIED,
    capacity: 4,
    hourlyRate: 250,
    description: 'Standard 8-ball pool table with professional felt',
    image: 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=800',
  },
  {
    id: 3,
    name: 'Table 103',
    type: TABLE_TYPES.VIP,
    status: TABLE_STATUS.AVAILABLE,
    capacity: 6,
    hourlyRate: 500,
    description: 'VIP table with premium cloth and exclusive seating area',
    image: 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=800',
  },
  {
    id: 4,
    name: 'Table 104',
    type: TABLE_TYPES.PREMIUM,
    status: TABLE_STATUS.RESERVED,
    capacity: 8,
    hourlyRate: 400,
    description: 'Premium table with tournament-grade specifications',
    image: 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=800',
  },
  {
    id: 5,
    name: 'Table 105',
    type: TABLE_TYPES.STANDARD,
    status: TABLE_STATUS.AVAILABLE,
    capacity: 4,
    hourlyRate: 250,
    description: 'Standard 8-ball pool table with professional felt',
    image: 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=800',
  },
];

// Dummy bookings data
export const dummyBookings = [
  {
    id: 1,
    referenceNumber: 'CR-2024-001',
    userId: 1,
    userName: 'John Doe',
    userEmail: 'john@example.com',
    tableId: 1,
    tableName: 'Table 101',
    date: '2024-12-01',
    startTime: '14:00',
    duration: 2,
    totalAmount: 500,
    paymentMethod: PAYMENT_METHODS.CASH,
    status: BOOKING_STATUS.CONFIRMED,
    addOns: [],
    createdAt: '2024-11-25T10:00:00',
  },
  {
    id: 2,
    referenceNumber: 'CR-2024-002',
    userId: 1,
    userName: 'John Doe',
    userEmail: 'john@example.com',
    tableId: 3,
    tableName: 'Table 103',
    date: '2024-12-05',
    startTime: '18:00',
    duration: 3,
    totalAmount: 1500,
    paymentMethod: PAYMENT_METHODS.GCASH,
    status: BOOKING_STATUS.PENDING,
    addOns: [1, 4],
    createdAt: '2024-11-26T15:30:00',
  },
];

// Dummy users data
export const dummyUsers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+63 912 345 6789',
    role: 'customer',
    joinedDate: '2024-01-15',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+63 923 456 7890',
    role: 'customer',
    joinedDate: '2024-02-20',
  },
];

// Dummy admin stats
export const dummyStats = {
  todayBookings: 12,
  currentOccupancy: 5,
  totalTables: 12,
  pendingCheckouts: 3,
  todayRevenue: 8500,
  weekRevenue: 45000,
  monthRevenue: 180000,
};
