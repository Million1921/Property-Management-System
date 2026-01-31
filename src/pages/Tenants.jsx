import { useState, useEffect } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import Table from '../components/Table'
import { getTenants, getProperties, addTenant, updateTenant, deleteTenant, initializeData } from '../utils/storage'
import { formatCurrency, formatDate, getInitials } from '../utils/helpers'

function Tenants() {
    const [tenants, setTenants] = useState([])
    const [properties, setProperties] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingTenant, setEditingTenant] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        propertyId: '',
        unitNumber: '',
        leaseStart: '',
        leaseEnd: '',
        rentAmount: 0,
        status: 'active'
    })

    useEffect(() => {
        initializeData()
        loadData()
    }, [])

    const loadData = () => {
        setTenants(getTenants())
        setProperties(getProperties())
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: name === 'rentAmount' ? Number(value) : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (editingTenant) {
            updateTenant(editingTenant.id, formData)
        } else {
            addTenant(formData)
        }
        loadData()
        closeModal()
    }

    const handleEdit = (tenant) => {
        setEditingTenant(tenant)
        setFormData({
            name: tenant.name,
            email: tenant.email,
            phone: tenant.phone,
            propertyId: tenant.propertyId,
            unitNumber: tenant.unitNumber,
            leaseStart: tenant.leaseStart,
            leaseEnd: tenant.leaseEnd,
            rentAmount: tenant.rentAmount,
            status: tenant.status
        })
        setIsModalOpen(true)
    }

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this tenant?')) {
            deleteTenant(id)
            loadData()
        }
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setEditingTenant(null)
        setFormData({
            name: '',
            email: '',
            phone: '',
            propertyId: '',
            unitNumber: '',
            leaseStart: '',
            leaseEnd: '',
            rentAmount: 0,
            status: 'active'
        })
    }

    const getPropertyName = (propertyId) => {
        const property = properties.find(p => p.id === propertyId)
        return property ? property.name : 'Unknown'
    }

    const filteredTenants = tenants.filter(tenant =>
        tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tenant.email.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const columns = [
        {
            header: 'Tenant',
            render: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold text-sm">
                        {getInitials(row.name)}
                    </div>
                    <div>
                        <p className="font-medium text-white">{row.name}</p>
                        <p className="text-sm text-gray-400">{row.email}</p>
                    </div>
                </div>
            )
        },
        {
            header: 'Property',
            render: (row) => (
                <div>
                    <p className="text-white">{getPropertyName(row.propertyId)}</p>
                    <p className="text-sm text-gray-400">Unit {row.unitNumber}</p>
                </div>
            )
        },
        {
            header: 'Lease Period',
            render: (row) => (
                <div>
                    <p className="text-white">{formatDate(row.leaseStart)}</p>
                    <p className="text-sm text-gray-400">to {formatDate(row.leaseEnd)}</p>
                </div>
            )
        },
        {
            header: 'Rent',
            render: (row) => <span className="text-white font-medium">{formatCurrency(row.rentAmount)}</span>
        },
        {
            header: 'Status',
            render: (row) => (
                <span className={`text-xs px-2 py-1 rounded-full ${row.status === 'active' ? 'bg-green-500/20 text-green-400' :
                        row.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                    {row.status}
                </span>
            )
        },
        {
            header: 'Actions',
            className: 'text-right',
            cellClassName: 'text-right',
            render: (row) => (
                <div className="flex gap-2 justify-end">
                    <button onClick={() => handleEdit(row)} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button onClick={() => handleDelete(row.id)} className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            )
        }
    ]

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-purple-500/10">
                            <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Total Tenants</p>
                            <p className="text-2xl font-bold text-white">{tenants.length}</p>
                        </div>
                    </div>
                </Card>
                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-green-500/10">
                            <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Active Leases</p>
                            <p className="text-2xl font-bold text-white">{tenants.filter(t => t.status === 'active').length}</p>
                        </div>
                    </div>
                </Card>
                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-blue-500/10">
                            <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Monthly Revenue</p>
                            <p className="text-2xl font-bold text-white">{formatCurrency(tenants.reduce((sum, t) => sum + t.rentAmount, 0))}</p>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Search and Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div className="relative flex-1 sm:w-64">
                    <input
                        type="text"
                        placeholder="Search tenants..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 pl-10 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                    />
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Tenant
                </Button>
            </div>

            {/* Tenants Table */}
            <Table columns={columns} data={filteredTenants} emptyMessage="No tenants found. Add your first tenant!" />

            {/* Add/Edit Modal */}
            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingTenant ? 'Edit Tenant' : 'Add New Tenant'} size="lg">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                                placeholder="Enter tenant name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                                placeholder="tenant@email.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Phone</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                                placeholder="555-0123"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Property</label>
                            <select
                                name="propertyId"
                                value={formData.propertyId}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            >
                                <option value="" className="bg-[#12121a]">Select property</option>
                                {properties.map(property => (
                                    <option key={property.id} value={property.id} className="bg-[#12121a]">{property.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Unit Number</label>
                            <input
                                type="text"
                                name="unitNumber"
                                value={formData.unitNumber}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                                placeholder="e.g. 101"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Lease Start</label>
                            <input
                                type="date"
                                name="leaseStart"
                                value={formData.leaseStart}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Lease End</label>
                            <input
                                type="date"
                                name="leaseEnd"
                                value={formData.leaseEnd}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Monthly Rent ($)</label>
                            <input
                                type="number"
                                name="rentAmount"
                                value={formData.rentAmount}
                                onChange={handleInputChange}
                                min="0"
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            >
                                <option value="active" className="bg-[#12121a]">Active</option>
                                <option value="pending" className="bg-[#12121a]">Pending</option>
                                <option value="inactive" className="bg-[#12121a]">Inactive</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="button" variant="secondary" onClick={closeModal} className="flex-1">
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1">
                            {editingTenant ? 'Update Tenant' : 'Add Tenant'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}

export default Tenants
