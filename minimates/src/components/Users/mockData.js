export const mockTasks = [
  {
    id: '#TASK001',
    title: 'Emergency Plumbing Repair',
    description: 'Fix kitchen faucet leak and replace pipes',
    status: 'open',
    priority: 'high',
    amount: 2500,
    deadline: '2024-01-15',
    assignedTo: 'John Doe',
    createdAt: '2 days ago',
    bids: 5,
    category: 'Plumbing'
  },
  {
    id: '#TASK002',
    title: 'House Cleaning Service',
    description: 'Deep cleaning for 3 bedroom apartment',
    status: 'pending',
    priority: 'medium',
    amount: 1800,
    deadline: '2024-01-12',
    assignedTo: null,
    createdAt: '3 days ago',
    bids: 8,
    category: 'Cleaning'
  },
  {
    id: '#TASK003',
    title: 'Furniture Assembly',
    description: 'Assemble IKEA wardrobe and desk',
    status: 'open',
    priority: 'low',
    amount: 1200,
    deadline: '2024-01-18',
    assignedTo: null,
    createdAt: '4 days ago',
    bids: 3,
    category: 'Furniture Assembly'
  },
  {
    id: '#TASK004',
    title: 'Electrical Wiring',
    description: 'Install new ceiling lights in living room',
    status: 'completed',
    priority: 'high',
    amount: 3200,
    deadline: '2024-01-10',
    assignedTo: 'Mike Wilson',
    createdAt: '1 week ago',
    bids: 0,
    category: 'Electrical'
  },
  {
    id: '#TASK005',
    title: 'Grocery Delivery',
    description: 'Deliver groceries from local market',
    status: 'pending',
    priority: 'low',
    amount: 450,
    deadline: '2024-01-14',
    assignedTo: null,
    createdAt: '5 days ago',
    bids: 12,
    category: 'Delivery'
  },
  {
    id: '#TASK006',
    title: 'Painting Bedroom',
    description: 'Paint 12x14 bedroom walls',
    status: 'open',
    priority: 'medium',
    amount: 2800,
    deadline: '2024-01-20',
    assignedTo: null,
    createdAt: '6 days ago',
    bids: 7,
    category: 'Painting'
  },
  {
    id: '#TASK007',
    title: 'Car Washing',
    description: 'Complete car wash and interior cleaning',
    status: 'completed',
    priority: 'low',
    amount: 800,
    deadline: '2024-01-08',
    assignedTo: 'AutoClean Team',
    createdAt: '2 weeks ago',
    bids: 0,
    category: 'Car Service'
  }
];

export const mockMessages = [
  {
    id: 1,
    sender: 'John Doe',
    avatar: 'JD',
    time: '2h ago',
    content: 'Thanks for completing the plumbing job so quickly!',
    unread: true
  },
  {
    id: 2,
    sender: 'Mike Wilson',
    avatar: 'MW',
    time: '1d ago',
    content: 'When can you start the electrical wiring?',
    unread: false
  }
];
