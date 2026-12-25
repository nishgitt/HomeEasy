import React, { useState, useEffect } from 'react';
import { 
  ChefHat, 
  Flame, 
  Clock, 
  CheckCircle2, 
  Bike, 
  DollarSign, 
  Package, 
  TrendingUp, 
  ArrowLeft,
  Search,
  Filter,
  Eye,
  AlertCircle
} from 'lucide-react';

export default function ChefDashboard({ 
  orders = [], 
  onUpdateOrderStatus, 
  onReturnToCustomerView,
  onViewOrderTracker 
}) {
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('ALL');

  const filteredOrders = orders.filter(o => {
    if (selectedStatusFilter === 'ALL') return true;
    return (o.status || '').toUpperCase() === selectedStatusFilter;
  });

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const activeCount = orders.filter(o => !['DELIVERED', 'CANCELLED'].includes((o.status || '').toUpperCase())).length;
  const completedCount = orders.filter(o => (o.status || '').toUpperCase() === 'DELIVERED').length;

  const nextStatusMap = {
    'PLACED': { next: 'ACCEPTED', label: 'Accept & Prep' },
    'ACCEPTED': { next: 'COOKING', label: 'Start Cooking' },
    'COOKING': { next: 'ON_THE_WAY', label: 'Send with Courier' },
    'ON_THE_WAY': { next: 'DELIVERED', label: 'Mark Delivered' },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      
      {/* Top Banner & Mode Notice */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-orange-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            <ChefHat className="w-4 h-4 text-amber-300" />
            <span>Kitchen Management Live Console</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Welcome to Chef Partner Portal
          </h2>
          <p className="text-xs sm:text-sm text-orange-100 max-w-xl font-medium">
            Monitor incoming neighborhood orders, manage meal prep pipelines, and control real-time customer status updates.
          </p>
        </div>

        <button
          onClick={onReturnToCustomerView}
          className="flex items-center gap-2 bg-white text-stone-900 hover:bg-orange-50 font-black px-5 py-3 rounded-2xl text-xs shadow-md transition-all active:scale-95 flex-shrink-0"
        >
          <ArrowLeft className="w-4 h-4 text-orange-600" />
          <span>Switch to Customer View</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-stone-200/80 shadow-sm space-y-1">
          <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Active Pan Orders</div>
          <div className="text-2xl sm:text-3xl font-black text-orange-600 flex items-center gap-2">
            <Flame className="w-6 h-6" />
            <span>{activeCount}</span>
          </div>
          <div className="text-xs text-stone-500 font-medium">Currently cooking or on way</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200/80 shadow-sm space-y-1">
          <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Completed Orders</div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-600 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6" />
            <span>{completedCount}</span>
          </div>
          <div className="text-xs text-stone-500 font-medium">Delivered hot & fresh</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200/80 shadow-sm space-y-1">
          <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Kitchen Revenue</div>
          <div className="text-2xl sm:text-3xl font-black text-stone-900 flex items-center gap-1">
            <span>₹{Math.round(totalRevenue)}</span>
          </div>
          <div className="text-xs text-emerald-600 font-bold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> 88% Direct Payout
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-stone-200/80 shadow-sm space-y-1">
          <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Kitchen Rating</div>
          <div className="text-2xl sm:text-3xl font-black text-amber-500 flex items-center gap-2">
            <span>4.9★</span>
          </div>
          <div className="text-xs text-stone-500 font-medium">Top 5% in Neighborhood</div>
        </div>
      </div>

      {/* Orders Filter Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-stone-200 pb-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['ALL', 'PLACED', 'ACCEPTED', 'COOKING', 'ON_THE_WAY', 'DELIVERED'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatusFilter(st)}
              className={`text-xs font-bold px-3.5 py-1.5 rounded-full capitalize whitespace-nowrap transition-all ${
                selectedStatusFilter === st
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'bg-white text-stone-600 hover:bg-orange-50 border border-stone-200'
              }`}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="text-xs text-stone-500 font-medium">
          Showing {filteredOrders.length} orders
        </div>
      </div>

      {/* Orders Cards Grid */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 space-y-3">
          <Package className="w-12 h-12 text-stone-300 mx-auto" />
          <h4 className="font-bold text-stone-800 text-sm">No orders in this status category</h4>
          <p className="text-xs text-stone-500">
            Switch filter or place an order from the customer view to see it arrive here live!
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredOrders.map((order) => {
            const status = (order.status || 'PLACED').toUpperCase();
            const nextAction = nextStatusMap[status];

            const statusColors = {
              'PLACED': 'bg-blue-50 text-blue-700 border-blue-200',
              'ACCEPTED': 'bg-amber-50 text-amber-700 border-amber-200',
              'COOKING': 'bg-orange-50 text-orange-700 border-orange-200',
              'ON_THE_WAY': 'bg-purple-50 text-purple-700 border-purple-200',
              'DELIVERED': 'bg-emerald-50 text-emerald-700 border-emerald-200',
            };

            return (
              <div 
                key={order.id}
                className="bg-white rounded-3xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  
                  {/* Order Header */}
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-black text-stone-900">
                        Order #{order.id}
                      </div>
                      <div className="text-[11px] text-stone-400 font-medium">
                        {order.chefName}
                      </div>
                    </div>

                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${statusColors[status] || 'bg-stone-100 text-stone-700'}`}>
                      {status.replace('_', ' ')}
                    </span>
                  </div>

                  {/* Customer Info */}
                  <div className="text-xs bg-stone-50 p-3 rounded-2xl border border-stone-100 space-y-1">
                    <div className="font-bold text-stone-800">
                      {order.customerName} • <span className="text-stone-500 font-normal">{order.customerPhone}</span>
                    </div>
                    <div className="text-[11px] text-stone-500 truncate">
                      {order.customerAddress}
                    </div>
                    {order.deliveryInstructions && (
                      <div className="text-[10px] text-amber-800 bg-amber-50/80 p-1.5 rounded-lg font-medium">
                        "{order.deliveryInstructions}"
                      </div>
                    )}
                  </div>

                  {/* Items List */}
                  <div className="space-y-1 text-xs">
                    <div className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                      Ordered Items ({order.items?.length || 0})
                    </div>
                    <div className="divide-y divide-stone-100">
                      {(order.items || []).map((it, idx) => (
                        <div key={idx} className="py-1 flex justify-between text-stone-700">
                          <span className="font-semibold">{it.quantity}x {it.dishName}</span>
                          <span className="font-bold text-stone-900">₹{Math.round(it.totalPrice || (it.unitPrice * it.quantity))}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-2 flex justify-between font-black text-xs text-stone-900 border-t border-stone-100">
                      <span>Total Revenue</span>
                      <span className="text-orange-600">₹{Math.round(order.total || 0)}</span>
                    </div>
                  </div>

                </div>

                {/* Status Action Buttons */}
                <div className="pt-2 border-t border-stone-100 flex items-center gap-2">
                  {nextAction ? (
                    <button
                      onClick={() => onUpdateOrderStatus(order.id, nextAction.next)}
                      className="flex-1 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold py-2 px-3 rounded-xl transition-all shadow-sm active:scale-95"
                    >
                      {nextAction.label} →
                    </button>
                  ) : (
                    <span className="flex-1 text-center py-2 text-xs font-bold text-emerald-700 bg-emerald-50 rounded-xl border border-emerald-200">
                      ✓ Order Fulfilled
                    </span>
                  )}

                  <button
                    onClick={() => onViewOrderTracker(order)}
                    className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
                    title="View Customer Tracking Radar"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
