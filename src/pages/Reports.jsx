import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { getProperties, getTenants, getPayments, getMaintenance, initializeData } from '../utils/storage'
import { formatCurrency } from '../utils/helpers'

function Reports() {
    const [data, setData] = useState({ properties: [], tenants: [], payments: [], maintenance: [] })

    useEffect(() => {
        initializeData()
        setData({
            properties: getProperties(),
            tenants: getTenants(),
            payments: getPayments(),
            maintenance: getMaintenance()
        })
    }, [])

    const { properties, tenants, payments, maintenance } = data
    const totalRevenue = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
    const pendingRevenue = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0)
    const totalUnits = properties.reduce((sum, p) => sum + p.units, 0)
    const occupiedUnits = tenants.filter(t => t.status === 'active').length
    const occupancyRate = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0
    const completedMaintenance = maintenance.filter(m => m.status === 'completed').length

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-white">Analytics Overview</h2>
                <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:bg-white/10">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print
                </button>
            </div>

            <Card gradient>
                <h3 className="text-lg font-semibold text-white mb-4">Financial Summary</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 rounded-xl bg-white/5">
                        <p className="text-2xl font-bold text-green-400">{formatCurrency(totalRevenue)}</p>
                        <p className="text-sm text-gray-400">Collected</p>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-white/5">
                        <p className="text-2xl font-bold text-yellow-400">{formatCurrency(pendingRevenue)}</p>
                        <p className="text-sm text-gray-400">Pending</p>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-white/5">
                        <p className="text-2xl font-bold text-white">{properties.length}</p>
                        <p className="text-sm text-gray-400">Properties</p>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-white/5">
                        <p className="text-2xl font-bold text-purple-400">{tenants.length}</p>
                        <p className="text-sm text-gray-400">Tenants</p>
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4">Occupancy</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between"><span className="text-gray-400">Total Units</span><span className="text-white">{totalUnits}</span></div>
                        <div className="flex justify-between"><span className="text-gray-400">Occupied</span><span className="text-green-400">{occupiedUnits}</span></div>
                        <div className="flex justify-between"><span className="text-gray-400">Vacant</span><span className="text-red-400">{totalUnits - occupiedUnits}</span></div>
                        <div className="pt-3 border-t border-white/10">
                            <div className="flex justify-between mb-2"><span className="text-gray-400">Rate</span><span className="text-white font-bold">{occupancyRate}%</span></div>
                            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" style={{ width: `${occupancyRate}%` }} />
                            </div>
                        </div>
                    </div>
                </Card>

                <Card>
                    <h3 className="text-lg font-semibold text-white mb-4">Maintenance</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between"><span className="text-gray-400">Total</span><span className="text-white">{maintenance.length}</span></div>
                        <div className="flex justify-between"><span className="text-gray-400">Completed</span><span className="text-green-400">{completedMaintenance}</span></div>
                        <div className="flex justify-between"><span className schem="text-gray-400">Pending</span><span className="text-yellow-400">{maintenance.length - completedMaintenance}</span></div>
                        <div className="pt-3 border-t border-white/10">
                            <div className="flex justify-between mb-2"><span className="text-gray-400">Completion</span><span className="text-white font-bold">{maintenance.length > 0 ? Math.round((completedMaintenance / maintenance.length) * 100) : 0}%</span></div>
                            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" style={{ width: `${maintenance.length > 0 ? (completedMaintenance / maintenance.length) * 100 : 0}%` }} />
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            <Card>
                <h3 className="text-lg font-semibold text-white mb-4">Property Performance</h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Property</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Units</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Rent</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {properties.map((p) => (
                                <tr key={p.id} className="hover:bg-white/5">
                                    <td className="px-4 py-4 text-white">{p.name}</td>
                                    <td className="px-4 py-4 text-gray-300">{p.units}</td>
                                    <td className="px-4 py-4 text-green-400">{formatCurrency(p.rentAmount)}</td>
                                    <td className="px-4 py-4"><span className={`text-xs px-2 py-1 rounded-full ${p.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{p.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    )
}

export default Reports
