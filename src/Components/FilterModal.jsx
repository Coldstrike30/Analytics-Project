

import React, { useState } from 'react';
import { X } from 'lucide-react';

const FilterModal = ({ isOpen, onClose, onApply }) => {
  const [status, setStatus] = useState('');
  const [subscriptionType, setSubscriptionType] = useState(''); 
  const [region, setRegion] = useState('');

  if (!isOpen) return null;

  const handleClear = () => {
    setStatus('');
    setSubscriptionType('');
    setRegion('');
    onApply({});
  };
    
  const handleApply = () => {
    const filters = {};
    if (status) filters.status = status;
    if (subscriptionType) filters.subscriptionType = subscriptionType; 
    if (region) filters.region = region;
    
    onApply(filters);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6">
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Filter By</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-red-500 p-1">
            <X className="w-7 h-7" />
          </button>
        </div>
        
        <div className="space-y-6">
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Subscription Status</label> 
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-lg border shadow-sm"
            >
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Trial">Trial</option>
              <option value="Expired">Expired</option>
              <option value="Deactivated">Deactivated</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Subscription Type</label> {/* Updated label/filter */}
            <select
              value={subscriptionType}
              onChange={(e) => setSubscriptionType(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-lg border shadow-sm"
            >
              <option value="">All Types</option>
              <option value="Paid">Paid</option>
              <option value="Free">Free</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Region</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-red-500 focus:border-red-500 sm:text-sm rounded-lg border shadow-sm"
            >
              <option value="">All Regions</option>
              <option value="North America">North America</option>
              <option value="Europe">Europe</option>
              <option value="Asia">Asia</option>
            </select>
          </div>
          
        </div>
        
        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={handleClear}
            className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Clear Filters
          </button>
          <button
            onClick={handleApply}
            className="px-5 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;