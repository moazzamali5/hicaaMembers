'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Download, ArrowLeft, Users, Calendar, User } from 'lucide-react';
import Link from 'next/link';
import { Member } from '@/lib/types';
import { getMembers } from '@/lib/database';

export default function AdminPage() {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [members, setMembers] = useState<Member[]>([]);
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<'name' | 'contact' | 'card_no'>('name');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Check session storage for prior authorization
    if (typeof window !== 'undefined') {
      const authed = sessionStorage.getItem('hicaa_admin_authed');
      if (authed === 'true') {
        setIsAuthorized(true);
      }
    }
  }, []);

  useEffect(() => {
    if (isAuthorized) {
      fetchMembers();
    }
  }, [isAuthorized]);

  useEffect(() => {
    filterMembers();
  }, [members, searchTerm, searchType, dateFrom, dateTo]);

  const fetchMembers = async () => {
    try {
      const members = await getMembers({
        dateFrom,
        dateTo,
        search: searchTerm,
        searchType
      });
      setMembers(members);
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterMembers = () => {
    let filtered = [...members];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(member => {
        const searchValue = searchTerm.toLowerCase();
        switch (searchType) {
          case 'contact':
            return member.contact.toLowerCase().includes(searchValue);
          case 'card_no':
            return member.card_no.toLowerCase().includes(searchValue);
          case 'name':
          default:
            return member.name.toLowerCase().includes(searchValue);
        }
      });
    }

    // Apply date filters
    if (dateFrom) {
      filtered = filtered.filter(member => {
        const memberDate = new Date(member.created_at || '');
        const fromDate = new Date(dateFrom);
        return memberDate >= fromDate;
      });
    }

    if (dateTo) {
      filtered = filtered.filter(member => {
        const memberDate = new Date(member.created_at || '');
        const toDate = new Date(dateTo);
        toDate.setHours(23, 59, 59, 999); // End of day
        return memberDate <= toDate;
      });
    }

    setFilteredMembers(filtered);
  };

  const handleSearch = () => {
    fetchMembers();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setDateFrom('');
    setDateTo('');
    setSearchType('name');
    fetchMembers();
  };

  const exportToCSV = () => {
    const headers = [
      'Card No', 'Name', 'Contact', 'Type', 'Level', 'Discount', 'Birthday', 'Gender',
      'Issued Store', 'Mobile Number', 'Address', 'Email', 'Salesperson', 'Created At'
    ];

    const csvContent = [
      headers.join(','),
      ...filteredMembers.map(member => [
        member.card_no,
        member.name,
        member.contact,
        member.type,
        member.level,
        member.discount,
        member.birthday || '',
        member.gender || '',
        member.issued_store,
        member.mobile_number || '',
        member.address || '',
        member.email || '',
        member.salesperson || '',
        member.created_at || ''
      ].map(field => `"${field}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hicaa-members-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      {!isAuthorized ? (
        <div className="max-w-md mx-auto">
          <div className="card fade-in">
            <div className="card-body">
              <h1 className="text-2xl font-bold text-hicaa-dark mb-2">Admin Access</h1>
              <p className="text-gray-600 mb-4">Enter the admin password to continue.</p>
              <input
                type="password"
                className="form-input mb-3"
                placeholder="Enter password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    (e.currentTarget.nextSibling as HTMLButtonElement)?.click();
                  }
                }}
              />
              {authError && (
                <p className="text-red-600 text-sm mb-3">{authError}</p>
              )}
              <div className="flex gap-3">
                <button
                  className="btn-primary"
                  onClick={() => {
                    if (passwordInput === 'ilovehicaa') {
                      sessionStorage.setItem('hicaa_admin_authed', 'true');
                      setIsAuthorized(true);
                    } else {
                      setAuthError('Invalid password');
                    }
                  }}
                >
                  Unlock Admin
                </button>
                <button className="btn-secondary" onClick={() => history.back()}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      ) : (
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-hicaa-primary hover:text-hicaa-secondary transition-colors mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-hicaa-dark mb-2">Admin Dashboard</h1>
              <p className="text-gray-600">Manage and view all HICAA members</p>
            </div>
            <div className="mt-4 sm:mt-0 flex gap-3">
              <button
                onClick={exportToCSV}
                className="btn-secondary flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </button>
              <Link href="/register" className="btn-primary">
                Add New Member
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="bg-hicaa-primary/10 p-3 rounded-full">
                  <Users className="h-6 w-6 text-hicaa-primary" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Members</p>
                  <p className="text-2xl font-bold text-hicaa-dark">{members.length}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="bg-hicaa-secondary/10 p-3 rounded-full">
                  <Calendar className="h-6 w-6 text-hicaa-secondary" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">This Month</p>
                  <p className="text-2xl font-bold text-hicaa-dark">
                    {members.filter(m => {
                      const memberDate = new Date(m.created_at || '');
                      const now = new Date();
                      return memberDate.getMonth() === now.getMonth() && 
                             memberDate.getFullYear() === now.getFullYear();
                    }).length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <div className="flex items-center">
                <div className="bg-hicaa-accent/10 p-3 rounded-full">
                  <User className="h-6 w-6 text-hicaa-accent" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Filtered Results</p>
                  <p className="text-2xl font-bold text-hicaa-dark">{filteredMembers.length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="card mb-8">
          <div className="card-body">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="flex gap-2">
                  <select
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value as 'name' | 'contact' | 'card_no')}
                    className="form-select w-32"
                  >
                    <option value="name">Name</option>
                    <option value="contact">Contact</option>
                    <option value="card_no">Card No</option>
                  </select>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={`Search by ${searchType}...`}
                    className="form-input flex-1"
                  />
                  <button
                    onClick={handleSearch}
                    className="btn-primary flex items-center"
                  >
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </button>
                </div>
              </div>

              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-secondary flex items-center"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </button>
            </div>

            {/* Date Filters */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="form-label">From Date</label>
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">To Date</label>
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={clearFilters}
                      className="btn-secondary w-full"
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Members Table */}
        <div className="card">
          <div className="card-body p-0">
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-hicaa-primary"></div>
              </div>
            ) : filteredMembers.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No members found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Member
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Contact
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type/Level
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Store
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Salesperson
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Registered
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredMembers.map((member) => (
                      <tr key={member.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {member.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              Card: {member.card_no}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{member.contact}</div>
                          {member.mobile_number && (
                            <div className="text-sm text-gray-500">{member.mobile_number}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-col">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-hicaa-primary/10 text-hicaa-primary">
                              {member.type}
                            </span>
                            <span className="text-sm text-gray-500 mt-1">{member.level}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {member.issued_store}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {member.salesperson || '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {member.created_at ? formatDate(member.created_at) : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
