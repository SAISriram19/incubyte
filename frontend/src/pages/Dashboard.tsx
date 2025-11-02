import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { sweetService } from '../services/sweetService';
import { Sweet } from '../types';
import { SweetCard } from '../components/SweetCard';
import { SweetForm } from '../components/SweetForm';
import { SearchBar } from '../components/SearchBar';

export const Dashboard: React.FC = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadSweets();
  }, []);

  const loadSweets = async () => {
    try {
      const data = await sweetService.getAllSweets();
      setSweets(data);
    } catch (error) {
      console.error('Failed to load sweets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (params: any) => {
    try {
      setLoading(true);
      const data = await sweetService.searchSweets(params);
      setSweets(data);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleAddSweet = () => {
    setEditingSweet(null);
    setShowForm(true);
  };

  const handleEditSweet = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setShowForm(true);
  };

  const handleDeleteSweet = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this sweet?')) return;
    
    try {
      await sweetService.deleteSweet(id);
      loadSweets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to delete sweet');
    }
  };

  const handlePurchase = async (id: number, quantity: number) => {
    try {
      await sweetService.purchaseSweet(id, quantity);
      loadSweets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Purchase failed');
    }
  };

  const handleRestock = async (id: number, quantity: number) => {
    try {
      await sweetService.restockSweet(id, quantity);
      loadSweets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Restock failed');
    }
  };

  const handleFormSubmit = async (data: any) => {
    try {
      if (editingSweet) {
        await sweetService.updateSweet(editingSweet.id, data);
      } else {
        await sweetService.createSweet(data);
      }
      setShowForm(false);
      setEditingSweet(null);
      loadSweets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Operation failed');
    }
  };

  if (loading && sweets.length === 0) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Sweet Shop Dashboard</h1>
        <div className="header-actions">
          <span>Welcome, {user?.email}</span>
          {user?.is_admin && <span className="admin-badge">Admin</span>}
          <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="controls">
          <SearchBar onSearch={handleSearch} onReset={loadSweets} />
          {user?.is_admin && (
            <button onClick={handleAddSweet} className="btn btn-primary">
              Add New Sweet
            </button>
          )}
        </div>

        {showForm && (
          <SweetForm
            sweet={editingSweet}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingSweet(null);
            }}
          />
        )}

        <div className="sweets-grid">
          {sweets.length === 0 ? (
            <p>No sweets available</p>
          ) : (
            sweets.map((sweet) => (
              <SweetCard
                key={sweet.id}
                sweet={sweet}
                isAdmin={user?.is_admin || false}
                onEdit={handleEditSweet}
                onDelete={handleDeleteSweet}
                onPurchase={handlePurchase}
                onRestock={handleRestock}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};
