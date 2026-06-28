import { useState, useEffect } from 'react'
import { adminApi } from '../../services/api'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts'
import { 
  FaUsers, FaUserPlus, FaUserCheck,
  FaTicketAlt, FaCalendarDay, FaCalendarAlt, FaCheckCircle, FaTimesCircle,
  FaMoneyBillWave, FaRupeeSign, FaWallet, FaChartBar, FaPiggyBank,
  FaChartLine, FaExclamationCircle
} from 'react-icons/fa'
import { motion } from 'framer-motion'

// Chart data will be fetched from the backend

const ChartEmptyState = () => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-3">
    <FaChartLine className="w-12 h-12 text-gray-200" />
    <p className="text-sm font-medium">No booking or revenue data available for the last 7 days.</p>
  </div>
)
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount || 0)
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await adminApi.getDashboardStats()
        setStats(res.data.data)
      } catch (err) {
        console.error('Failed to load dashboard stats', err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-10 bg-gray-200 rounded w-1/4"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <div className="h-96 bg-gray-200 rounded-xl"></div>
          <div className="h-96 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    )
  }

  const chartData = stats?.chartData || []
  const hasChartData = chartData.length > 0 && chartData.some(d => d.revenue > 0 || d.bookings > 0)

  const userStats = [
    { title: 'Total Users', value: stats?.totalUsers || 0, icon: <FaUsers />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Active Users', value: stats?.activeUsers || 0, icon: <FaUserCheck />, color: 'text-success', bg: 'bg-success/10' },
    { title: 'New Today', value: stats?.newUsersToday || 0, icon: <FaUserPlus />, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { title: 'New This Month', value: stats?.newUsersThisMonth || 0, icon: <FaUserPlus />, color: 'text-pink-500', bg: 'bg-pink-500/10' },
  ]

  const bookingStats = [
    { title: 'Total Bookings', value: stats?.totalBookings || 0, icon: <FaTicketAlt />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: "Today's Bookings", value: stats?.todaysBookings || 0, icon: <FaCalendarDay />, color: 'text-primary', bg: 'bg-primary/10' },
    { title: 'Monthly Bookings', value: stats?.monthlyBookings || 0, icon: <FaCalendarAlt />, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { title: 'Completed', value: stats?.completedBookings || 0, icon: <FaCheckCircle />, color: 'text-success', bg: 'bg-success/10' },
    { title: 'Cancelled', value: stats?.cancelledBookings || 0, icon: <FaTimesCircle />, color: 'text-danger', bg: 'bg-danger/10' },
  ]

  const revenueStats = [
    { title: "Today's Revenue", value: formatCurrency(stats?.todaysRevenue), icon: <FaRupeeSign />, color: 'text-success', bg: 'bg-success/10' },
    { title: 'Weekly Revenue', value: formatCurrency(stats?.weeklyRevenue), icon: <FaChartBar />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Monthly Revenue', value: formatCurrency(stats?.monthlyRevenue), icon: <FaWallet />, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { title: 'Yearly Revenue', value: formatCurrency(stats?.yearlyRevenue), icon: <FaPiggyBank />, color: 'text-pink-500', bg: 'bg-pink-500/10' },
    { title: 'Total Revenue', value: formatCurrency(stats?.totalRevenue), icon: <FaMoneyBillWave />, color: 'text-success', bg: 'bg-success/10' },
  ]

  const MetricCard = ({ title, value, icon, color, bg }) => (
    <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className="card p-5 flex items-center gap-4 hover:shadow-lg transition-all border border-gray-100 bg-white group">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${bg} ${color} group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <div>
        <p className="text-gray-500 font-medium text-xs uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-xl font-bold font-display text-secondary">{value}</h3>
      </div>
    </motion.div>
  )

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-secondary">Dashboard Analytics</h2>
          <p className="text-gray-500 font-body text-sm mt-1">Real-time overview of your platform's performance.</p>
        </div>
      </div>

      {/* Revenue Analytics */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-secondary border-b border-gray-200 pb-2">Revenue Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {revenueStats.map((stat, i) => <MetricCard key={i} {...stat} />)}
        </div>
      </div>

      {/* Booking Analytics */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-secondary border-b border-gray-200 pb-2">Booking Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {bookingStats.map((stat, i) => <MetricCard key={i} {...stat} />)}
        </div>
      </div>

      {/* User Analytics */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-secondary border-b border-gray-200 pb-2">User Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {userStats.map((stat, i) => <MetricCard key={i} {...stat} />)}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Revenue Chart */}
        <div className="card p-6 border border-gray-100 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold font-display text-secondary">Revenue Trend</h3>
              <p className="text-xs text-gray-500">Last 7 Days</p>
            </div>
            {hasChartData && (
              <div className="text-right">
                <h4 className="text-2xl font-bold text-primary">{formatCurrency(stats?.weeklyRevenue)}</h4>
              </div>
            )}
          </div>
          <div className="h-[300px]">
            {!hasChartData ? <ChartEmptyState /> : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} tickFormatter={(val) => `₹${val}`} />
                  <RechartsTooltip 
                    labelFormatter={(label, payload) => {
                      if (payload && payload.length > 0 && payload[0].payload.date) {
                        return new Date(payload[0].payload.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
                      }
                      return label;
                    }}
                    cursor={{ stroke: '#e5e7eb', strokeWidth: 2 }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={4} fillOpacity={1} fill="url(#colorRevenue)" activeDot={{ r: 8 }} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Bookings Chart */}
        <div className="card p-6 border border-gray-100 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold font-display text-secondary">Booking Trend</h3>
              <p className="text-xs text-gray-500">Last 7 Days</p>
            </div>
            {hasChartData && (
              <div className="text-right">
                <h4 className="text-2xl font-bold text-secondary">
                  {chartData.reduce((acc, curr) => acc + Number(curr.bookings || 0), 0)} Total
                </h4>
              </div>
            )}
          </div>
          <div className="h-[300px]">
            {!hasChartData ? <ChartEmptyState /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }} barSize={32}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <RechartsTooltip 
                    labelFormatter={(label, payload) => {
                      if (payload && payload.length > 0 && payload[0].payload.date) {
                        return new Date(payload[0].payload.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
                      }
                      return label;
                    }}
                    cursor={{ fill: '#f3f4f6' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="bookings" fill="var(--color-secondary)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
