import { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'

function Settings() {
    const [profile, setProfile] = useState({
        name: 'Admin User',
        email: 'admin@propmanage.com',
        phone: '555-0100',
        company: 'PropManage Inc.'
    })

    const [notifications, setNotifications] = useState({
        email: true,
        payments: true,
        maintenance: true,
        leaseExpiry: true
    })

    const handleProfileChange = (e) => {
        const { name, value } = e.target
        setProfile(prev => ({ ...prev, [name]: value }))
    }

    const handleNotificationChange = (key) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
    }

    const handleSaveProfile = (e) => {
        e.preventDefault()
        alert('Profile saved successfully!')
    }

    const handleClearData = () => {
        if (confirm('Are you sure? This will delete all data and cannot be undone.')) {
            localStorage.clear()
            alert('All data cleared. Refresh the page to see sample data.')
            window.location.reload()
        }
    }

    const handleExportData = () => {
        const data = {
            properties: localStorage.getItem('pms_properties'),
            tenants: localStorage.getItem('pms_tenants'),
            payments: localStorage.getItem('pms_payments'),
            maintenance: localStorage.getItem('pms_maintenance')
        }
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'propmanage-backup.json'
        a.click()
    }

    return (
        <div className="space-y-6 animate-fadeIn max-w-4xl">
            {/* Profile Settings */}
            <Card>
                <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                    <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Profile Settings
                </h3>
                <form onSubmit={handleSaveProfile} className="space-y-4">
                    <div className="flex items-center gap-6 mb-6">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold">
                            {profile.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                            <h4 className="text-xl font-semibold text-white">{profile.name}</h4>
                            <p className="text-gray-400">{profile.email}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                            <input type="text" name="name" value={profile.name} onChange={handleProfileChange}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                            <input type="email" name="email" value={profile.email} onChange={handleProfileChange}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Phone</label>
                            <input type="tel" name="phone" value={profile.phone} onChange={handleProfileChange}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Company</label>
                            <input type="text" name="company" value={profile.company} onChange={handleProfileChange}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50" />
                        </div>
                    </div>
                    <div className="pt-4">
                        <Button type="submit">Save Changes</Button>
                    </div>
                </form>
            </Card>

            {/* Notifications */}
            <Card>
                <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    Notification Preferences
                </h3>
                <div className="space-y-4">
                    {[
                        { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
                        { key: 'payments', label: 'Payment Alerts', desc: 'Get notified about payment activities' },
                        { key: 'maintenance', label: 'Maintenance Updates', desc: 'Alerts for maintenance requests' },
                        { key: 'leaseExpiry', label: 'Lease Expiry Reminders', desc: 'Get reminded before leases expire' }
                    ].map(item => (
                        <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                            <div>
                                <p className="text-white font-medium">{item.label}</p>
                                <p className="text-sm text-gray-400">{item.desc}</p>
                            </div>
                            <button onClick={() => handleNotificationChange(item.key)}
                                className={`relative w-12 h-6 rounded-full transition-colors ${notifications[item.key] ? 'bg-purple-500' : 'bg-white/20'}`}>
                                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${notifications[item.key] ? 'left-7' : 'left-1'}`} />
                            </button>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Data Management */}
            <Card>
                <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                    <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                    </svg>
                    Data Management
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button onClick={handleExportData} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-left transition-all">
                        <div className="p-2 rounded-lg bg-green-500/20">
                            <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-white font-medium">Export Data</p>
                            <p className="text-sm text-gray-400">Download all data as JSON</p>
                        </div>
                    </button>
                    <button onClick={handleClearData} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 text-left transition-all">
                        <div className="p-2 rounded-lg bg-red-500/20">
                            <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-white font-medium">Clear All Data</p>
                            <p className="text-sm text-gray-400">Reset to sample data</p>
                        </div>
                    </button>
                </div>
            </Card>

            {/* About */}
            <Card>
                <div className="text-center py-4">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                    </div>
                    <h4 className="text-xl font-bold text-white">PropManage</h4>
                    <p className="text-gray-400">Property Management System</p>
                    <p className="text-sm text-gray-500 mt-2">Version 1.0.0</p>
                </div>
            </Card>
        </div>
    )
}

export default Settings
