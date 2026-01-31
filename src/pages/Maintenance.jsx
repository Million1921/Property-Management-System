import { useState, useEffect } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { getMaintenance, getProperties, getTenants, addMaintenanceRequest, updateMaintenanceRequest, deleteMaintenanceRequest, initializeData } from '../utils/storage'
import { formatDate } from '../utils/helpers'

function Maintenance() {
    const [requests, setRequests] = useState([])
    const [properties, setProperties] = useState([])
    const [tenants, setTenants] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingRequest, setEditingRequest] = useState(null)
    const [filterStatus, setFilterStatus] = useState('all')
    const [filterPriority, setFilterPriority] = useState('all')

    const [formData, setFormData] = useState({
        propertyId: '',
        tenantId: '',
        title: '',
        description: '',
        priority: 'medium',
        status: 'pending'
    })

    useEffect(() => {
        initializeData()
        loadData()
    }, [])

    const loadData = () => {
        setRequests(getMaintenance())
        setProperties(getProperties())
        setTenants(getTenants())
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (editingRequest) {
            updateMaintenanceRequest(editingRequest.id, formData)
        } else {
            addMaintenanceRequest(formData)
        }
        loadData()
        closeModal()
    }

    const handleEdit = (request) => {
        setEditingRequest(request)
        setFormData({
            propertyId: request.propertyId,
            tenantId: request.tenantId || '',
            title: request.title,
            description: request.description,
            priority: request.priority,
            status: request.status
        })
        setIsModalOpen(true)
    }

    const handleStatusChange = (id, newStatus) => {
        updateMaintenanceRequest(id, { status: newStatus })
        loadData()
    }

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this maintenance request?')) {
            deleteMaintenanceRequest(id)
            loadData()
        }
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setEditingRequest(null)
        setFormData({
            propertyId: '',
            tenantId: '',
            title: '',
            description: '',
            priority: 'medium',
            status: 'pending'
        })
    }

    const getPropertyName = (propertyId) => {
        const property = properties.find(p => p.id === propertyId)
        return property ? property.name : 'Unknown'
    }

    const getTenantName = (tenantId) => {
        if (!tenantId) return 'Property-wide'
        const tenant = tenants.find(t => t.id === tenantId)
        return tenant ? tenant.name : 'Unknown'
    }

    const filteredRequests = requests.filter(request => {
        const matchesStatus = filterStatus === 'all' || request.status === filterStatus
        const matchesPriority = filterPriority === 'all' || request.priority === filterPriority
        return matchesStatus && matchesPriority
    })

    const pendingCount = requests.filter(r => r.status === 'pending').length
    const inProgressCount = requests.filter(r => r.status === 'in-progress').length
    const completedCount = requests.filter(r => r.status === 'completed').length
    const urgentCount = requests.filter(r => r.priority === 'urgent' && r.status !== 'completed').length

    const getPriorityColor = (priority) => {
        const colors = {
            urgent: 'bg-red-500/20 text-red-400 border-red-500/30',
            high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
            medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
            low: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
        }
        return colors[priority] || colors.medium
    }

    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-500/20 text-yellow-400',
            'in-progress': 'bg-blue-500/20 text-blue-400',
            completed: 'bg-green-500/20 text-green-400'
        }
        return colors[status] || colors.pending
    }

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-l-4 border-l-yellow-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Pending</p>
                            <p className="text-2xl font-bold text-white">{pendingCount}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-yellow-500/10">
                            <svg className="w-6 h-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </Card>
                <Card className="border-l-4 border-l-blue-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">In Progress</p>
                            <p className="text-2xl font-bold text-white">{inProgressCount}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-blue-500/10">
                            <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                    </div>
                </Card>
                <Card className="border-l-4 border-l-green-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Completed</p>
                            <p className="text-2xl font-bold text-white">{completedCount}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-green-500/10">
                            <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </Card>
                <Card className="border-l-4 border-l-red-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-400">Urgent</p>
                            <p className="text-2xl font-bold text-red-400">{urgentCount}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-red-500/10">
                            <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Filters and Actions */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                <div className="flex flex-wrap gap-2">
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                    >
                        <option value="all" className="bg-[#12121a]">All Status</option>
                        <option value="pending" className="bg-[#12121a]">Pending</option>
                        <option value="in-progress" className="bg-[#12121a]">In Progress</option>
                        <option value="completed" className="bg-[#12121a]">Completed</option>
                    </select>
                    <select
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                    >
                        <option value="all" className="bg-[#12121a]">All Priority</option>
                        <option value="urgent" className="bg-[#12121a]">Urgent</option>
                        <option value="high" className="bg-[#12121a]">High</option>
                        <option value="medium" className="bg-[#12121a]">Medium</option>
                        <option value="low" className="bg-[#12121a]">Low</option>
                    </select>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Request
                </Button>
            </div>

            {/* Requests Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRequests.length === 0 ? (
                    <Card className="col-span-full">
                        <p className="text-center text-gray-400 py-8">No maintenance requests found.</p>
                    </Card>
                ) : (
                    filteredRequests.map((request) => (
                        <Card key={request.id} className="relative">
                            {/* Priority Badge */}
                            <span className={`absolute top-4 right-4 text-xs px-2 py-1 rounded-full border ${getPriorityColor(request.priority)}`}>
                                {request.priority}
                            </span>

                            <div className="mb-4">
                                <h3 className="text-lg font-semibold text-white pr-20">{request.title}</h3>
                                <p className="text-sm text-gray-400 mt-1">{getPropertyName(request.propertyId)}</p>
                            </div>

                            <p className="text-gray-300 text-sm mb-4 line-clamp-2">{request.description}</p>

                            <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                                <span className="flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    {getTenantName(request.tenantId)}
                                </span>
                                <span className="flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    {formatDate(request.createdAt)}
                                </span>
                            </div>

                            {/* Status and Actions */}
                            <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                <select
                                    value={request.status}
                                    onChange={(e) => handleStatusChange(request.id, e.target.value)}
                                    className={`text-xs px-3 py-1.5 rounded-full border-none focus:outline-none cursor-pointer ${getStatusColor(request.status)}`}
                                >
                                    <option value="pending" className="bg-[#12121a] text-white">Pending</option>
                                    <option value="in-progress" className="bg-[#12121a] text-white">In Progress</option>
                                    <option value="completed" className="bg-[#12121a] text-white">Completed</option>
                                </select>
                                <div className="flex gap-2">
                                    <button onClick={() => handleEdit(request)} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </button>
                                    <button onClick={() => handleDelete(request.id)} className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>

            {/* Add/Edit Modal */}
            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingRequest ? 'Edit Request' : 'New Maintenance Request'} size="lg">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                            placeholder="Brief description of the issue"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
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
                            <label className="block text-sm font-medium text-gray-400 mb-2">Tenant (Optional)</label>
                            <select
                                name="tenantId"
                                value={formData.tenantId}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            >
                                <option value="" className="bg-[#12121a]">Property-wide issue</option>
                                {tenants.filter(t => t.propertyId === formData.propertyId).map(tenant => (
                                    <option key={tenant.id} value={tenant.id} className="bg-[#12121a]">{tenant.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows="4"
                            required
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 resize-none"
                            placeholder="Detailed description of the maintenance issue..."
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Priority</label>
                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            >
                                <option value="low" className="bg-[#12121a]">Low</option>
                                <option value="medium" className="bg-[#12121a]">Medium</option>
                                <option value="high" className="bg-[#12121a]">High</option>
                                <option value="urgent" className="bg-[#12121a]">Urgent</option>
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
                                <option value="pending" className="bg-[#12121a]">Pending</option>
                                <option value="in-progress" className="bg-[#12121a]">In Progress</option>
                                <option value="completed" className="bg-[#12121a]">Completed</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="button" variant="secondary" onClick={closeModal} className="flex-1">
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1">
                            {editingRequest ? 'Update Request' : 'Create Request'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}

export default Maintenance
