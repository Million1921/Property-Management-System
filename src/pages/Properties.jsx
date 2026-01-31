import { useState, useEffect } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { getProperties, addProperty, updateProperty, deleteProperty, initializeData } from '../utils/storage'
import { formatCurrency } from '../utils/helpers'

function Properties() {
    const [properties, setProperties] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingProperty, setEditingProperty] = useState(null)
    const [viewMode, setViewMode] = useState('grid')
    const [searchQuery, setSearchQuery] = useState('')
    const [filterStatus, setFilterStatus] = useState('all')

    const [formData, setFormData] = useState({
        name: '',
        address: '',
        type: 'Apartment',
        units: 1,
        rentAmount: 0,
        status: 'active'
    })

    useEffect(() => {
        initializeData()
        loadProperties()
    }, [])

    const loadProperties = () => {
        setProperties(getProperties())
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: name === 'units' || name === 'rentAmount' ? Number(value) : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (editingProperty) {
            updateProperty(editingProperty.id, formData)
        } else {
            addProperty(formData)
        }
        loadProperties()
        closeModal()
    }

    const handleEdit = (property) => {
        setEditingProperty(property)
        setFormData({
            name: property.name,
            address: property.address,
            type: property.type,
            units: property.units,
            rentAmount: property.rentAmount,
            status: property.status
        })
        setIsModalOpen(true)
    }

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this property?')) {
            deleteProperty(id)
            loadProperties()
        }
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setEditingProperty(null)
        setFormData({
            name: '',
            address: '',
            type: 'Apartment',
            units: 1,
            rentAmount: 0,
            status: 'active'
        })
    }

    const filteredProperties = properties.filter(property => {
        const matchesSearch = property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.address.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesStatus = filterStatus === 'all' || property.status === filterStatus
        return matchesSearch && matchesStatus
    })

    const propertyTypes = ['Apartment', 'Villa', 'Condo', 'Townhouse', 'House', 'Commercial']

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div className="flex gap-4 flex-1 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                        <input
                            type="text"
                            placeholder="Search properties..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-2 pl-10 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                        />
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                    >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="inactive">Inactive</option>
                    </select>
                </div>
                <div className="flex gap-2">
                    <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-purple-500/20 text-purple-400' : 'text-gray-400 hover:text-white'}`}
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                            </svg>
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-purple-500/20 text-purple-400' : 'text-gray-400 hover:text-white'}`}
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                    <Button onClick={() => setIsModalOpen(true)}>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Add Property
                    </Button>
                </div>
            </div>

            {/* Properties Grid/List */}
            {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProperties.length === 0 ? (
                        <Card className="col-span-full">
                            <p className="text-center text-gray-400 py-8">No properties found. Add your first property!</p>
                        </Card>
                    ) : (
                        filteredProperties.map((property) => (
                            <Card key={property.id} className="group relative overflow-hidden">
                                {/* Property Image Placeholder */}
                                <div className="h-40 -mx-6 -mt-6 mb-4 bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                                    <svg className="w-16 h-16 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>

                                {/* Status Badge */}
                                <span className={`absolute top-4 right-4 text-xs px-2 py-1 rounded-full ${property.status === 'active' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                                        property.status === 'maintenance' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                                            'bg-red-500/20 text-red-400 border border-red-500/30'
                                    }`}>
                                    {property.status}
                                </span>

                                {/* Property Info */}
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-1">{property.name}</h3>
                                    <p className="text-sm text-gray-400 mb-3 flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        {property.address}
                                    </p>
                                    <div className="flex justify-between items-center pt-3 border-t border-white/10">
                                        <div>
                                            <p className="text-xs text-gray-400">{property.type}</p>
                                            <p className="text-lg font-bold text-white">{formatCurrency(property.rentAmount)}<span className="text-sm font-normal text-gray-400">/mo</span></p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-gray-400">Units</p>
                                            <p className="text-lg font-bold text-white">{property.units}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 mt-4 pt-4 border-t border-white/10">
                                    <Button variant="secondary" size="sm" className="flex-1" onClick={() => handleEdit(property)}>
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                        Edit
                                    </Button>
                                    <Button variant="danger" size="sm" onClick={() => handleDelete(property.id)}>
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </Button>
                                </div>
                            </Card>
                        ))
                    )}
                </div>
            ) : (
                <Card>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/10">
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Property</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Type</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Units</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Rent</th>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Status</th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-400 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredProperties.map((property) => (
                                    <tr key={property.id} className="hover:bg-white/5">
                                        <td className="px-4 py-4">
                                            <div>
                                                <p className="font-medium text-white">{property.name}</p>
                                                <p className="text-sm text-gray-400">{property.address}</p>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 text-gray-300">{property.type}</td>
                                        <td className="px-4 py-4 text-gray-300">{property.units}</td>
                                        <td className="px-4 py-4 text-white font-medium">{formatCurrency(property.rentAmount)}</td>
                                        <td className="px-4 py-4">
                                            <span className={`text-xs px-2 py-1 rounded-full ${property.status === 'active' ? 'bg-green-500/20 text-green-400' :
                                                    property.status === 'maintenance' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                                                }`}>
                                                {property.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex gap-2 justify-end">
                                                <button onClick={() => handleEdit(property)} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10">
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </button>
                                                <button onClick={() => handleDelete(property.id)} className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10">
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* Add/Edit Modal */}
            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingProperty ? 'Edit Property' : 'Add New Property'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Property Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                            placeholder="Enter property name"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Address</label>
                        <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50"
                            placeholder="Enter property address"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Type</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            >
                                {propertyTypes.map(type => (
                                    <option key={type} value={type} className="bg-[#12121a]">{type}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Units</label>
                            <input
                                type="number"
                                name="units"
                                value={formData.units}
                                onChange={handleInputChange}
                                min="1"
                                required
                                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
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
                                <option value="maintenance" className="bg-[#12121a]">Maintenance</option>
                                <option value="inactive" className="bg-[#12121a]">Inactive</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <Button type="button" variant="secondary" onClick={closeModal} className="flex-1">
                            Cancel
                        </Button>
                        <Button type="submit" className="flex-1">
                            {editingProperty ? 'Update Property' : 'Add Property'}
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    )
}

export default Properties
