import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import Chart from '../components/Chart'
import { getProperties, getTenants, getPayments, getMaintenance, initializeData } from '../utils/storage'
import { formatCurrency, daysUntilLeaseEnd } from '../utils/helpers'

function Dashboard() {
    const [stats, setStats] = useState({
        totalProperties: 0,
        totalTenants: 0,
        monthlyRevenue: 0,
        pendingMaintenance: 0,
        occupancyRate: 0
    })
    const [recentPayments, setRecentPayments] = useState([])
    const [recentMaintenance, setRecentMaintenance] = useState([])
    const [expiringLeases, setExpiringLeases] = useState([])
    const [revenueData, setRevenueData] = useState([])

    useEffect(() => {
        initializeData()
        loadDashboardData()
    }, [])

    const loadDashboardData = () => {
        const properties = getProperties()
        const tenants = getTenants()
        const payments = getPayments()
        const maintenance = getMaintenance()

        const totalUnits = properties.reduce((sum, p) => sum + p.units, 0)
        const occupiedUnits = tenants.filter(t => t.status === 'active').length
        const occupancyRate = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0

        const monthlyRevenue = payments
            .filter(p => p.status === 'paid')
            .reduce((sum, p) => sum + p.amount, 0)

        const pendingMaintenance = maintenance.filter(m => m.status !== 'completed').length

        setStats({
            totalProperties: properties.length,
            totalTenants: tenants.length,
            monthlyRevenue,
            pendingMaintenance,
            occupancyRate
        })

        setRecentPayments(payments.slice(-5).reverse())
        setRecentMaintenance(maintenance.filter(m => m.status !== 'completed').slice(0, 4))

        // Find expiring leases (within 30 days)
        const expiring = tenants.filter(t => {
            const days = daysUntilLeaseEnd(t.leaseEnd)
            return days >= 0 && days <= 30
        }).sort((a, b) => daysUntilLeaseEnd(a.leaseEnd) - daysUntilLeaseEnd(b.leaseEnd))
        setExpiringLeases(expiring)

        // Generate revenue chart data (mock monthly data)
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
        const chartData = months.map((label, i) => ({
            label,
            value: Math.round(monthlyRevenue * (0.7 + Math.random() * 0.6))
        }))
        setRevenueData(chartData)
    }

    const statCards = [
        {
            title: 'Total Properties',
            value: stats.totalProperties,
            icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
            color: 'from-purple-500 to-purple-600',
            bgColor: 'bg-purple-500/10'
        },
        {
            title: 'Active Tenants',
            value: stats.totalTenants,
            icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
            color: 'from-blue-500 to-blue-600',
            bgColor: 'bg-blue-500/10'
        },
        {
            title: 'Monthly Revenue',
            value: formatCurrency(stats.monthlyRevenue),
            icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
            color: 'from-green-500 to-green-600',
            bgColor: 'bg-green-500/10'
        },
        {
            title: 'Pending Maintenance',
            value: stats.pendingMaintenance,
            icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
            color: 'from-amber-500 to-amber-600',
            bgColor: 'bg-amber-500/10'
        }
    ]

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Lease Expiry Alert */}
            {expiringLeases.length > 0 && (
                <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 lease-alert">
                    <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-amber-500/20">
                            <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h4 className="font-semibold text-amber-400 mb-1">Lease Expiry Reminder</h4>
                            <p className="text-sm text-gray-300">
                                {expiringLeases.length} lease{expiringLeases.length > 1 ? 's' : ''} expiring within 30 days:
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {expiringLeases.slice(0, 3).map(tenant => (
                                    <span key={tenant.id} className="text-xs px-2 py-1 rounded-full bg-amber-500/20 text-amber-300">
                                        {tenant.name} - {daysUntilLeaseEnd(tenant.leaseEnd)} days
                                    </span>
                                ))}
                                {expiringLeases.length > 3 && (
                                    <Link to="/tenants" className="text-xs px-2 py-1 rounded-full bg-white/10 text-gray-300 hover:bg-white/20">
                                        +{expiringLeases.length - 3} more
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <Card key={index} className="relative overflow-hidden">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
                                <p className="text-3xl font-bold text-white">{stat.value}</p>
                            </div>
                            <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                                </svg>
                            </div>
                        </div>
                        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color}`} />
                    </Card>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Chart */}
                <Card>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Revenue Trend</h3>
                        <span className="text-sm text-gray-400">Last 6 months</span>
                    </div>
                    <Chart data={revenueData} type="bar" height={180} />
                </Card>

                {/* Occupancy Chart */}
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4">Occupancy Overview</h3>
                    <div className="flex items-center gap-8">
                        <div className="relative w-32 h-32">
                            <svg className="w-32 h-32 transform -rotate-90">
                                <circle cx="64" cy="64" r="56" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
                                <circle
                                    cx="64" cy="64" r="56" fill="none"
                                    stroke="url(#gradient)" strokeWidth="12"
                                    strokeDasharray={`${stats.occupancyRate * 3.52} 352`}
                                    strokeLinecap="round"
                                />
                                <defs>
                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#8b5cf6" />
                                        <stop offset="100%" stopColor="#3b82f6" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-2xl font-bold text-white">{stats.occupancyRate}%</span>
                            </div>
                        </div>
                        <div className="flex-1 space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Occupied Units</span>
                                <span className="text-white font-medium">{stats.totalTenants}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Total Properties</span>
                                <span className="text-white font-medium">{stats.totalProperties}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-400">Vacancy Rate</span>
                                <span className="text-white font-medium">{100 - stats.occupancyRate}%</span>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Quick Actions & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Quick Actions */}
                <Card gradient>
                    <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                        <Link to="/properties" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                            <div className="p-2 rounded-lg bg-purple-500/20">
                                <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <span className="text-white text-sm font-medium">Add New Property</span>
                        </Link>
                        <Link to="/tenants" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                            <div className="p-2 rounded-lg bg-blue-500/20">
                                <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                </svg>
                            </div>
                            <span className="text-white text-sm font-medium">Add New Tenant</span>
                        </Link>
                        <Link to="/payments" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                            <div className="p-2 rounded-lg bg-green-500/20">
                                <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <span className="text-white text-sm font-medium">Record Payment</span>
                        </Link>
                    </div>
                </Card>

                {/* Recent Payments */}
                <Card>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Recent Payments</h3>
                        <Link to="/payments" className="text-sm text-purple-400 hover:text-purple-300">View All</Link>
                    </div>
                    <div className="space-y-3">
                        {recentPayments.length === 0 ? (
                            <p className="text-gray-500 text-sm">No recent payments</p>
                        ) : (
                            recentPayments.slice(0, 4).map((payment) => (
                                <div key={payment.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2 h-2 rounded-full ${payment.status === 'paid' ? 'bg-green-400' :
                                                payment.status === 'pending' ? 'bg-yellow-400' : 'bg-red-400'
                                            }`} />
                                        <div>
                                            <p className="text-sm text-white font-medium">{formatCurrency(payment.amount)}</p>
                                            <p className="text-xs text-gray-400">{payment.notes}</p>
                                        </div>
                                    </div>
                                    <span className={`text-xs px-2 py-1 rounded-full ${payment.status === 'paid' ? 'bg-green-500/20 text-green-400' :
                                            payment.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                                        }`}>
                                        {payment.status}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </Card>

                {/* Pending Maintenance */}
                <Card>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Pending Maintenance</h3>
                        <Link to="/maintenance" className="text-sm text-purple-400 hover:text-purple-300">View All</Link>
                    </div>
                    <div className="space-y-3">
                        {recentMaintenance.length === 0 ? (
                            <p className="text-gray-500 text-sm">No pending maintenance</p>
                        ) : (
                            recentMaintenance.map((request) => (
                                <div key={request.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                                    <div>
                                        <p className="text-sm text-white font-medium">{request.title}</p>
                                        <p className="text-xs text-gray-400 truncate max-w-[180px]">{request.description}</p>
                                    </div>
                                    <span className={`text-xs px-2 py-1 rounded-full ${request.priority === 'urgent' ? 'bg-red-500/20 text-red-400' :
                                            request.priority === 'high' ? 'bg-orange-500/20 text-orange-400' :
                                                request.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'
                                        }`}>
                                        {request.priority}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </Card>
            </div>
        </div>
    )
}

export default Dashboard
