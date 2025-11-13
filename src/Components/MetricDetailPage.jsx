import React, { useState } from 'react';
import { ChevronLeft, Filter, Search, Download } from 'lucide-react';
import FilterModal from './FilterModal.jsx';

const mockDetailData = [
    { id: 1, name: 'Tenant A Consulting', subscriptionType: 'Paid', plan: 'Enterprise', region: 'North America', joinDate: '15/01/2023', renewalDate: '15/01/2024', status: 'Active' },
    { id: 2, name: 'Brio Solutions Inc.', subscriptionType: 'Free', plan: 'Basic', region: 'Europe', joinDate: '01/09/2024', renewalDate: '01/09/2025', status: 'Trial' },
    { id: 3, name: 'Compliance Hub UK', subscriptionType: 'Paid', plan: 'Premium', region: 'Europe', joinDate: '20/11/2022', renewalDate: '20/11/2023', status: 'Expired' },
    { id: 4, name: 'Zenith Tech Group', subscriptionType: 'Paid', plan: 'Basic', region: 'Asia', joinDate: '10/05/2023', renewalDate: '10/05/2024', status: 'Active' },
    { id: 5, name: 'Deactivated Co. Ltd.', subscriptionType: 'Free', plan: 'N/A', region: 'North America', joinDate: '05/03/2021', renewalDate: 'N/A', status: 'Deactivated' },
    { id: 6, name: 'Global Dynamics', subscriptionType: 'Paid', plan: 'Enterprise', region: 'Asia', joinDate: '12/10/2023', renewalDate: '12/10/2024', status: 'Active' },
];

const getStatusBadge = (status) => {
    switch (status) {
        case 'Active':
            return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Active</span>;
        case 'Trial':
            return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">Trial</span>;
        case 'Expired':
            return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">Expired</span>;
        case 'Deactivated':
            return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Deactivated</span>;
        default:
            return <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">{status}</span>;
    }
};

export default function MetricDetailPage({ title, onBack }) {
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
    const [filters, setFilters] = useState({});
    const [searchTerm, setSearchTerm] = useState("");

    const filteredData = mockDetailData.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = (
            (!filters.subscriptionType || filters.subscriptionType === 'All' || item.subscriptionType === filters.subscriptionType) &&
            (!filters.plan || filters.plan === 'All' || item.plan === filters.plan) &&
            (!filters.region || filters.region === 'All' || item.region === filters.region)
        );
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="w-full min-h-full bg-white flex flex-col">
            {/* HEADER */}
            <div className="w-full py-6 flex items-center justify-between bg-gray-50 border-b px-6 lg:px-16">
                <button onClick={onBack} className="text-gray-600 hover:text-red-500 flex items-center gap-2">
                    <ChevronLeft className="w-6 h-6" />
                    <span className="text-2xl font-semibold text-gray-800">{title} Detail View</span>
                </button>

                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
                        />
                    </div>
                    <button onClick={() => setIsFilterModalOpen(true)} className="flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition">
                        <Filter className="w-5 h-5" />
                        Filter
                    </button>
                    <button className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition">
                        <Download className="w-5 h-5" />
                        Export
                    </button>
                </div>
            </div>

           
            <div className="flex-1 overflow-auto w-full bg-white">
    <div className="min-w-full overflow-x-auto">
        <table className="w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
                <tr>
                    <th className="py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant Name</th>
                    <th className="py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subscription Type</th>
                    <th className="py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan</th>
                    <th className="py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Region</th>
                    <th className="py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Join Date</th>
                    <th className="py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Renewal Date</th>
                    <th className="py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {filteredData.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                        <td className="py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                        <td className="py-4 whitespace-nowrap text-sm text-gray-500">{item.subscriptionType}</td>
                        <td className="py-4 whitespace-nowrap text-sm text-gray-500">{item.plan}</td>
                        <td className="py-4 whitespace-nowrap text-sm text-gray-500">{item.region}</td>
                        <td className="py-4 whitespace-nowrap text-sm text-gray-500">{item.joinDate}</td>
                        <td className="py-4 whitespace-nowrap text-sm text-gray-500">{item.renewalDate}</td>
                        <td className="py-4 whitespace-nowrap text-sm text-gray-500">{getStatusBadge(item.status)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
</div>


            <FilterModal
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                onSubmit={setFilters}
            />
        </div>
    );
}
