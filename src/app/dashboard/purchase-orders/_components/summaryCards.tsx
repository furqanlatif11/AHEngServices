"use client";

import { 
  FileText, 
  Clock, 
  DollarSign, 
  Calculator, 
  Users, 
  CheckCircle, 
  XCircle, 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  PieChart,
  AlertTriangle,
  Target
} from "lucide-react";
import { useMemo } from "react";

type Client = {
  id: string;
  clientName: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
};

type Quotation = {
  id: string;
  quoteNo: string;
  grandTotal?: number;
  createdAt: string;
};

type Attachment = { id: string; url: string };

type PurchaseOrder = {
  id: string;
  poNumber: string;
  poDate: string;
  client: Client;
  referenceQuote?: Quotation | null;
  subTotal: number;
  gst: number;
  grandTotal: number;
  status: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED";
  attachments?: Attachment[];
  createdAt: string;
};

function pk(n: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(n);
}

type Props = {
  purchaseOrders: PurchaseOrder[];
  filteredOrders: PurchaseOrder[];
  selectedYear?: string;
  selectedMonth?: string;
};

export default function EnhancedSummaryCards({ 
  purchaseOrders = [], 
  filteredOrders = [], 
  selectedYear, 
  selectedMonth 
}: Props) {
  const analytics = useMemo(() => {
    const orders = filteredOrders || [];
    const allOrders = purchaseOrders || [];
    
    // Calculate totals
    const totalAmount = orders.reduce((sum, po) => sum + po.grandTotal, 0);
    const totalSubTotal = orders.reduce((sum, po) => sum + po.subTotal, 0);
    const totalGST = orders.reduce((sum, po) => sum + po.gst, 0);
    const avgOrderValue = orders.length > 0 ? totalAmount / orders.length : 0;
    
    // GST validation (should be 18% of subtotal)
    const expectedGST = totalSubTotal * 0.18;
    const gstAccuracy = totalSubTotal > 0 ? (totalGST / expectedGST) * 100 : 100;
    
    // Status counts
    const statusCounts = {
      PENDING: orders.filter(po => po.status === "PENDING").length,
      APPROVED: orders.filter(po => po.status === "APPROVED").length,
      COMPLETED: orders.filter(po => po.status === "COMPLETED").length,
      REJECTED: orders.filter(po => po.status === "REJECTED").length,
    };

    // Client analytics
    const uniqueClients = new Set(orders.map(po => po.client.id)).size;
    const topClient = orders.length > 0 ? 
      Object.entries(orders.reduce((acc, po) => {
        acc[po.client.clientName] = (acc[po.client.clientName] || 0) + po.grandTotal;
        return acc;
      }, {} as Record<string, number>))
      .sort(([,a], [,b]) => b - a)[0] : null;

    // Monthly comparison (if year is selected)
    let monthlyComparison = null;
    if (selectedYear && selectedMonth && allOrders.length > 0) {
      const currentMonthOrders = orders;
      const previousMonthOrders = allOrders.filter(po => {
        const poDate = new Date(po.poDate);
        const poYear = poDate.getFullYear();
        const poMonth = poDate.getMonth() + 1;
        const targetMonth = selectedMonth === '1' ? 12 : parseInt(selectedMonth) - 1;
        const targetYear = selectedMonth === '1' ? parseInt(selectedYear) - 1 : parseInt(selectedYear);
        
        return poYear === targetYear && poMonth === targetMonth;
      });
      
      const currentAmount = currentMonthOrders.reduce((sum, po) => sum + po.grandTotal, 0);
      const previousAmount = previousMonthOrders.reduce((sum, po) => sum + po.grandTotal, 0);
      
      if (previousAmount > 0) {
        const change = ((currentAmount - previousAmount) / previousAmount) * 100;
        monthlyComparison = {
          change,
          isPositive: change > 0,
          previousAmount,
          currentAmount
        };
      }
    }

    // Order completion rate
    const completedOrders = statusCounts.COMPLETED;
    const completionRate = orders.length > 0 ? (completedOrders / orders.length) * 100 : 0;

    return {
      totalAmount,
      totalSubTotal,
      totalGST,
      expectedGST,
      gstAccuracy,
      avgOrderValue,
      statusCounts,
      uniqueClients,
      topClient,
      monthlyComparison,
      completionRate
    };
  }, [filteredOrders, purchaseOrders, selectedYear, selectedMonth]);

  const mainCards = [
    {
      title: "Total Orders",
      value: filteredOrders.length.toString(),
      subtitle: `of ${purchaseOrders.length} total`,
      icon: FileText,
      color: "blue",
      trend: filteredOrders.length > 0 ? { value: `${((filteredOrders.length / purchaseOrders.length) * 100).toFixed(1)}%`, label: "of all orders" } : null
    },
    {
      title: "Total Revenue",
      value: pk(analytics.totalAmount),
      subtitle: `Avg: ${pk(analytics.avgOrderValue)}`,
      icon: DollarSign,
      color: "green",
      trend: analytics.monthlyComparison ? {
        value: `${analytics.monthlyComparison.change >= 0 ? '+' : ''}${analytics.monthlyComparison.change.toFixed(1)}%`,
        label: "vs last month",
        isPositive: analytics.monthlyComparison.isPositive
      } : null
    },
    {
      title: "GST Collected",
      value: pk(analytics.totalGST),
      subtitle: `Expected: ${pk(analytics.expectedGST)}`,
      icon: Calculator,
      color: "purple",
      trend: analytics.gstAccuracy !== 100 ? {
        value: `${analytics.gstAccuracy.toFixed(1)}%`,
        label: "accuracy",
        isPositive: analytics.gstAccuracy >= 95
      } : { value: "100%", label: "accurate", isPositive: true }
    },
    {
      title: "Active Clients",
      value: analytics.uniqueClients.toString(),
      subtitle: analytics.topClient ? `Top: ${analytics.topClient[0]}` : "No orders",
      icon: Users,
      color: "indigo",
      trend: analytics.topClient ? {
        value: pk(analytics.topClient[1]),
        label: "highest client"
      } : null
    }
  ];

  const statusCards = [
    {
      title: "Pending",
      value: analytics.statusCounts.PENDING,
      percentage: filteredOrders.length > 0 ? (analytics.statusCounts.PENDING / filteredOrders.length) * 100 : 0,
      icon: Clock,
      color: "yellow"
    },
    {
      title: "Approved", 
      value: analytics.statusCounts.APPROVED,
      percentage: filteredOrders.length > 0 ? (analytics.statusCounts.APPROVED / filteredOrders.length) * 100 : 0,
      icon: CheckCircle,
      color: "green"
    },
    {
      title: "Completed",
      value: analytics.statusCounts.COMPLETED,
      percentage: filteredOrders.length > 0 ? (analytics.statusCounts.COMPLETED / filteredOrders.length) * 100 : 0,
      icon: CheckCircle,
      color: "blue"
    },
    {
      title: "Rejected",
      value: analytics.statusCounts.REJECTED,
      percentage: filteredOrders.length > 0 ? (analytics.statusCounts.REJECTED / filteredOrders.length) * 100 : 0,
      icon: XCircle,
      color: "red"
    }
  ];

  const getColorClasses = (color: string) => ({
    bg: `bg-${color}-100`,
    text: `text-${color}-600`,
    border: `border-${color}-200`
  });

  return (
    <div className="space-y-6">
      {/* Filter Summary */}
      {(selectedYear || selectedMonth) && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BarChart3 className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-900">Period Summary</h3>
                <p className="text-sm text-blue-700">
                  {selectedYear && `Year ${selectedYear}`}
                  {selectedMonth && ` • ${new Date(2024, parseInt(selectedMonth) - 1).toLocaleString('default', { month: 'long' })}`}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-blue-900">{filteredOrders.length}</p>
              <p className="text-sm text-blue-600">Orders Found</p>
            </div>
          </div>
          
          {analytics.monthlyComparison && (
            <div className="mt-3 pt-3 border-t border-blue-200">
              <div className="flex items-center gap-2">
                {analytics.monthlyComparison.isPositive ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-600" />
                )}
                <span className={`text-sm font-medium ${analytics.monthlyComparison.isPositive ? 'text-green-700' : 'text-red-700'}`}>
                  {analytics.monthlyComparison.change >= 0 ? '+' : ''}{analytics.monthlyComparison.change.toFixed(1)}% vs previous month
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mainCards.map((card, index) => {
          const colors = getColorClasses(card.color);
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all duration-200">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-sm font-medium text-slate-600">{card.title}</p>
                    {card.title === "GST Collected" && analytics.gstAccuracy < 95 && (
                      <AlertTriangle className="w-4 h-4 text-amber-500"  />
                    )}
                  </div>
                  <p className="text-2xl font-bold text-slate-800 mb-2">{card.value}</p>
                  <p className="text-xs text-slate-500 mb-2">{card.subtitle}</p>
                  
                  {card.trend && (
                    <div className="flex items-center gap-1">
                      {card.trend.isPositive !== undefined && (
                        card.trend.isPositive ? (
                          <TrendingUp className="w-3 h-3 text-green-500" />
                        ) : (
                          <TrendingDown className="w-3 h-3 text-red-500" />
                        )
                      )}
                      <span className={`text-xs font-medium ${
                        card.trend.isPositive !== undefined 
                          ? card.trend.isPositive ? 'text-green-600' : 'text-red-600'
                          : 'text-slate-600'
                      }`}>
                        {card.trend.value}
                      </span>
                      <span className="text-xs text-slate-400">{card.trend.label}</span>
                    </div>
                  )}
                </div>
                <div className={`p-3 rounded-xl ${colors.bg}`}>
                  <card.icon className={`w-6 h-6 ${colors.text}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Status Distribution Cards */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-slate-100 rounded-lg">
            <PieChart className="w-5 h-5 text-slate-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">Order Status Distribution</h3>
            <p className="text-sm text-slate-600">Current status breakdown</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statusCards.map((card, index) => {
            const colors = getColorClasses(card.color);
            return (
              <div key={index} className="relative">
                <div className="bg-slate-50 rounded-xl p-4 hover:bg-slate-100 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-lg ${colors.bg}`}>
                      <card.icon className={`w-4 h-4 ${colors.text}`} />
                    </div>
                    <span className="text-xs text-slate-500">
                      {card.percentage.toFixed(0)}%
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-600 mb-1">{card.title}</p>
                  <p className="text-xl font-bold text-slate-800">{card.value}</p>
                  
                  {/* Progress bar */}
                  <div className="mt-2">
                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full transition-all duration-300 ${colors.bg.replace('100', '400')}`}
                        style={{ width: `${Math.min(card.percentage, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Metrics */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <Target className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Performance Metrics</h3>
              <p className="text-sm text-slate-600">Key performance indicators</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span className="text-sm font-medium text-slate-700">Completion Rate</span>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-green-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${analytics.completionRate}%` }}
                  ></div>
                </div>
                <span className="text-sm font-bold text-slate-800">
                  {analytics.completionRate.toFixed(0)}%
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span className="text-sm font-medium text-slate-700">GST Accuracy</span>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-slate-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      analytics.gstAccuracy >= 95 ? 'bg-green-400' : 
                      analytics.gstAccuracy >= 90 ? 'bg-yellow-400' : 'bg-red-400'
                    }`}
                    style={{ width: `${Math.min(analytics.gstAccuracy, 100)}%` }}
                  ></div>
                </div>
                <span className="text-sm font-bold text-slate-800">
                  {analytics.gstAccuracy.toFixed(0)}%
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span className="text-sm font-medium text-slate-700">Average Order Value</span>
              <span className="text-sm font-bold text-slate-800">
                {pk(analytics.avgOrderValue)}
              </span>
            </div>
          </div>
        </div>

        {/* GST Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Calculator className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">GST Analysis</h3>
              <p className="text-sm text-slate-600">18% GST breakdown</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-slate-50 rounded-lg">
                <p className="text-xs text-slate-600 mb-1">Subtotal</p>
                <p className="text-lg font-bold text-slate-800">{pk(analytics.totalSubTotal)}</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <p className="text-xs text-purple-600 mb-1">GST (18%)</p>
                <p className="text-lg font-bold text-purple-800">{pk(analytics.totalGST)}</p>
              </div>
            </div>
            
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-blue-700">Expected GST</span>
                <span className="text-sm font-bold text-blue-800">{pk(analytics.expectedGST)}</span>
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm font-medium text-blue-700">Actual GST</span>
                <span className="text-sm font-bold text-blue-800">{pk(analytics.totalGST)}</span>
              </div>
              {Math.abs(analytics.totalGST - analytics.expectedGST) > 0.01 && (
                <div className="flex items-center justify-between mt-1 pt-2 border-t border-blue-200">
                  <span className="text-xs text-blue-600">Difference</span>
                  <span className={`text-xs font-bold ${
                    analytics.totalGST > analytics.expectedGST ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {analytics.totalGST > analytics.expectedGST ? '+' : ''}{pk(analytics.totalGST - analytics.expectedGST)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}