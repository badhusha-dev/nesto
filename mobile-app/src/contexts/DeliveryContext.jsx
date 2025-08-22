
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const DeliveryContext = createContext();

// Mock delivery data
const MOCK_AVAILABLE_DELIVERIES = [
  {
    id: 'del001',
    orderId: 'ORD-001',
    customerName: 'Sarah Johnson',
    customerPhone: '+1234567890',
    customerAddress: '123 Oak Street, Downtown',
    restaurantName: 'Pizza Palace',
    restaurantAddress: '456 Main St',
    distance: '2.3 km',
    estimatedTime: '15 mins',
    deliveryFee: 8.50,
    items: ['2x Margherita Pizza', '1x Caesar Salad'],
    totalAmount: 32.50,
    status: 'available'
  },
  {
    id: 'del002',
    orderId: 'ORD-002',
    customerName: 'Mike Chen',
    customerPhone: '+1234567891',
    customerAddress: '789 Pine Ave, Midtown',
    restaurantName: 'Burger Barn',
    restaurantAddress: '321 First Ave',
    distance: '1.8 km',
    estimatedTime: '12 mins',
    deliveryFee: 6.50,
    items: ['1x Classic Burger', '1x Fries', '1x Coke'],
    totalAmount: 18.75,
    status: 'available'
  },
  {
    id: 'del003',
    orderId: 'ORD-003',
    customerName: 'Emily Davis',
    customerPhone: '+1234567892',
    customerAddress: '555 Elm Street, Uptown',
    restaurantName: 'Sushi Zen',
    restaurantAddress: '777 Second St',
    distance: '3.1 km',
    estimatedTime: '18 mins',
    deliveryFee: 12.00,
    items: ['1x California Roll', '1x Salmon Nigiri Set'],
    totalAmount: 45.00,
    status: 'available'
  }
];

const MOCK_DELIVERY_HISTORY = [
  {
    id: 'hist001',
    orderId: 'ORD-098',
    customerName: 'John Smith',
    date: '2024-01-15',
    time: '14:30',
    deliveryFee: 9.50,
    tip: 3.00,
    totalEarnings: 12.50,
    distance: '2.1 km',
    rating: 5
  },
  {
    id: 'hist002',
    orderId: 'ORD-097',
    customerName: 'Lisa Wong',
    date: '2024-01-15',
    time: '12:15',
    deliveryFee: 7.00,
    tip: 2.50,
    totalEarnings: 9.50,
    distance: '1.5 km',
    rating: 4
  },
  {
    id: 'hist003',
    orderId: 'ORD-096',
    customerName: 'Tom Wilson',
    date: '2024-01-14',
    time: '19:45',
    deliveryFee: 11.00,
    tip: 5.00,
    totalEarnings: 16.00,
    distance: '3.2 km',
    rating: 5
  }
];

export const DeliveryProvider = ({ children }) => {
  const { user } = useAuth();
  const [availableDeliveries, setAvailableDeliveries] = useState(MOCK_AVAILABLE_DELIVERIES);
  const [activeDelivery, setActiveDelivery] = useState(null);
  const [deliveryHistory, setDeliveryHistory] = useState(MOCK_DELIVERY_HISTORY);
  const [todayEarnings, setTodayEarnings] = useState(45.50);
  const [weeklyEarnings, setWeeklyEarnings] = useState(312.75);

  const acceptDelivery = (deliveryId) => {
    const delivery = availableDeliveries.find(d => d.id === deliveryId);
    if (delivery) {
      const activeDeliveryData = {
        ...delivery,
        status: 'accepted',
        acceptedAt: new Date().toISOString(),
        stage: 'going_to_restaurant' // going_to_restaurant, at_restaurant, picked_up, delivering
      };
      
      setActiveDelivery(activeDeliveryData);
      setAvailableDeliveries(prev => prev.filter(d => d.id !== deliveryId));
    }
  };

  const updateDeliveryStage = (stage) => {
    if (activeDelivery) {
      setActiveDelivery(prev => ({ ...prev, stage }));
    }
  };

  const completeDelivery = (rating = 5, tip = 0) => {
    if (activeDelivery) {
      const completedDelivery = {
        id: 'hist' + Date.now(),
        orderId: activeDelivery.orderId,
        customerName: activeDelivery.customerName,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        deliveryFee: activeDelivery.deliveryFee,
        tip: tip,
        totalEarnings: activeDelivery.deliveryFee + tip,
        distance: activeDelivery.distance,
        rating: rating
      };

      setDeliveryHistory(prev => [completedDelivery, ...prev]);
      setTodayEarnings(prev => prev + completedDelivery.totalEarnings);
      setActiveDelivery(null);
    }
  };

  const cancelDelivery = () => {
    if (activeDelivery) {
      // Return delivery to available list
      const returnedDelivery = {
        ...activeDelivery,
        status: 'available'
      };
      setAvailableDeliveries(prev => [...prev, returnedDelivery]);
      setActiveDelivery(null);
    }
  };

  const refreshAvailableDeliveries = () => {
    // In real app, this would fetch from API
    // For now, just simulate new deliveries
    const newDelivery = {
      id: 'del' + Date.now(),
      orderId: 'ORD-' + Math.floor(Math.random() * 1000),
      customerName: 'New Customer',
      customerPhone: '+1234567890',
      customerAddress: '999 New Street',
      restaurantName: 'Fresh Restaurant',
      restaurantAddress: '888 Restaurant Ave',
      distance: (Math.random() * 3 + 1).toFixed(1) + ' km',
      estimatedTime: Math.floor(Math.random() * 10 + 10) + ' mins',
      deliveryFee: parseFloat((Math.random() * 10 + 5).toFixed(2)),
      items: ['New Order Item'],
      totalAmount: parseFloat((Math.random() * 50 + 15).toFixed(2)),
      status: 'available'
    };
    
    setAvailableDeliveries(prev => [newDelivery, ...prev]);
  };

  const value = {
    availableDeliveries,
    activeDelivery,
    deliveryHistory,
    todayEarnings,
    weeklyEarnings,
    acceptDelivery,
    updateDeliveryStage,
    completeDelivery,
    cancelDelivery,
    refreshAvailableDeliveries
  };

  return (
    <DeliveryContext.Provider value={value}>
      {children}
    </DeliveryContext.Provider>
  );
};

export const useDelivery = () => {
  const context = useContext(DeliveryContext);
  if (!context) {
    throw new Error('useDelivery must be used within a DeliveryProvider');
  }
  return context;
};
