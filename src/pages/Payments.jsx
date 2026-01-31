import { useState, useEffect } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import Table from '../components/Table'
import { getPayments, getTenants, getProperties, addPayment, updatePayment, deletePayment, initializeData } from '../utils/storage'
import { formatCurrency, formatDate } from '../utils/helpers'

function Payments() {
    const [payments, setPayments] = useState([])
    const [tenants, setTenants] = useState([])
    const [properties, setProperties] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingPayment, setEditingPayment] = useState(null)
    const [filterStatus, setFilterStatus] = useState('all')

    const [formData, setFormData] = useState({
        tenantId: '',
        propertyId: '',
        amount: 0,
        date: new Date().toISOString().split('T')[0],
        status: 'pending',
        method: 'Bank Transfer',
        notes: ''
    })

    useEffect(() => {
        initializeData()
        loadData()
    }, [])

    const loadData = () => {
        setPayments(getPayments())
        setTenants(getTenants())
        setProperties(getProperties())
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: name === 'amount' ? Number(value) : value
        }))
    }

    const handleTenantChange = (e) => {
        const tenantId = e.target.value
        const tenant = tenants.find(t => t.id === tenantId)
        setFormData(prev => ({
            ...prev,
            tenantId,
            propertyId: tenant ? tenant.propertyId : '',
            amount: tenant ? tenant.rentAmount : 0
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (editingPayment) {
            updatePayment(editingPayment.id, formData)
        } else {
            addPayment(formData)
        }
        loadData()
        closeModal()
    }

    const handleEdit = (payment) => {
        setEditingPayment(payment)
        setFormData({
            tenantId: payment.tenantId,
            propertyId: payment.propertyId,
            amount: payment.amount,
            date: payment.date,
            status: payment.status,
            method: payment.method,
            notes: payment.notes
        })
        setIsModalOpen(true)
    }

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this payment record?')) {
            deletePayment(id)
            loadData()
        }
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setEditingPayment(null)
        setFormData({
            tenantId: '',
            propertyId: '',
            amount: 0,
            date: new Date().toISOString().split('T')[0],
            status: 'pending',
            method: 'Bank Transfer',
            notes: ''
        })
    }

    const getTenantName = (tenantId) => {
        const tenant = tenants.find(t => t.id === tenantId)
        return tenant ? tenant.name : 'Unknown'
    }

    const getPropertyName = (propertyId) => {
        const property = properties.find(p => p.id === propertyId)
        return property ? property.name : 'Unknown'
    }

    const filteredPayments = payments.filter(payment =>
        filterStatus === 'all' || payment.status === filterStatus
    )

    const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
    const totalPending = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0)
    const totalOverdue = payments.filter(p => p.status === 'overdue').reduce((sum, p) => sum + p.amount, 0)

    const columns = [
        {
            header: 'Tenant',
            render: (row) => (
                <div>
                    <p className="font-medium text-white">{getTenantName(row.tenantId)}</p>
                    <p className="text-sm text-gray-400">{getPropertyName(row.propertyId)}</p>
                </div>
            )
        },
        {
            header: 'Amount',
            render: (row) => <span className="text-white font-bold">{formatCurrency(row.amount)}</span>
        },
        {
            header: 'Date',
            render: (row) => <span className="text-gray-300">{formatDate(row.date)}</span>
        },
        {
            header: 'Method',
            render: (row) => <span className="text-gray-300">{row.method}</span>
        },
        {
            header: 'Status',
            render: (row) => (
                <span className={`text-xs px-3 py-1 rounded-full ${row.status === 'paid' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                        row.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                            'bg-red-500/20 text-red-400 border border-red-500/30'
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

    const paymentMethods = ['Bank Transfer', 'Credit Card', 'Debit Card', 'Check', 'Cash', 'Other']

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-green-500/10">
                            <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Total Paid</p>
                            <p className="text-2xl font-bold text-green-400">{formatCurrency(totalPaid)}</p>
                        </div>
                    </div>
                </Card>
                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-yellow-500/10">
                            <svg className="w-6 h-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Pending</p>
                            <p className="text-2xl font-bold text-yellow-400">{formatCurrency(totalPending)}</p>
                        </div>
                    </div>
                </Card>
                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-red-500/10">
                            <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Overdue</p>
                            <p className="text-2xl font-bold text-red-400">{formatCurrency(totalOverdue)}</p>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Filters and Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div className="flex gap-2">
                    {['all', 'paid', 'pending', 'overdue'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filterStatus === status
                                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
                                }`}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                    ))}
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Record Payment
                </Button>
            </div>

            {/* Payments Table */}
            <Table columns={columns} data={filteredPayments} emptyMessage="No payment records found." />

            {/* Add/Edit Modal */}
            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingPayment ? 'Edit Payment' : 'Record New Payment'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Tenant</label>
                        <select
                            name="tenantId"
                            value={formData.tenantId}
                            onChange={handleTenantChange}
                            required
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                        >
                            <option value="" className="bg-[#12121a]">Select tenant</option>
                            {tenants.map(tenant => (
                                <option key={tenant.id} value={tenant.id} className="bg-[#12121a]">{tenant.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Amount ($)</label>
                            <input
                                type="number"
                                name="amount"
                                value={formData.amount}
                                onChange={handleInputChange}
                                min="0"
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Date</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleInputChange}
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Payment Method</label>
                            <select
                                name="method"
                                value={formData.method}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            >
                                {paymentMethods.map(method => (
                                    <option key={method} value={method} className="bg-[#12121a]">{method}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            >
                                <option value="paid" className="bg-[#12121a]">Paid</option>
                                <option value="pending" className="bg-[#12121a]">Pending</option>
                                <option value="overdue" className="bg-[#12121a]">Overdue</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            rows="3"
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 resize-none"
                            placeholder="Add any notes..."
                        />
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="button" variant="secondary" onClick={closeModal} className="flex-1">
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1">
                            {editingPayment ? 'Update Payment' : 'Record Payment'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}

export default Payments
