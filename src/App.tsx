import { useState } from 'react';
import type { User, ModalMode } from './types';
import { useUsers } from './hooks/useUser';
import { UserList } from './components/UserList/UserList';
import { UserModal } from './components/UserModal/UserModal';
import { EmptyState } from './components/EmptyState/EmptyState';
import { Toast } from './components/ui/Toast';
import { Layout } from './components/Layout/Layout';

import { ViewDetailsModal } from './components/ViewModal/ViewDetailsModal';

function App() {
  const { users, loading, error, toasts, createUser, updateUser, removeToast } = useUsers();
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: ModalMode;
    user?: User;
  }>({ isOpen: false, mode: 'create' });
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleAddUser = () => {
    setModalState({ isOpen: true, mode: 'create' });
  };

  const handleEditUser = (user: User) => {
    setModalState({ isOpen: true, mode: 'edit', user });
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setViewModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalState({ isOpen: false, mode: 'create' });
  };

  const handleCloseViewModal = () => {
    setViewModalOpen(false);
    setSelectedUser(null);
  };

  const handleEditFromView = () => {
    if (selectedUser) {
      setViewModalOpen(false);
      setModalState({ isOpen: true, mode: 'edit', user: selectedUser });
      setSelectedUser(null);
    }
  };

  const handleAddUserFromView = () => {
    setViewModalOpen(false);
    setSelectedUser(null);
    setModalState({ isOpen: true, mode: 'create' });
  };

  const handleSaveUser = async (userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (modalState.mode === 'create') {
        await createUser(userData);
        handleCloseModal();
      } else if (modalState.mode === 'edit' && modalState.user) {
        await updateUser(modalState.user.id, userData);
        handleCloseModal();
      }
    } catch (error) {
    }
  };

  if (loading && users.length > 0) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading users...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error && users.length === 0) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64 px-4">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Unable to load users</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
            >
              Retry
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <div className="App">
      <Layout 
        onAddUser={handleAddUser}
        showUserListHeader={users.length > 0}
      >
        {users.length === 0 ? (
          <EmptyState onAddUser={handleAddUser} />
            
        ) : (
          <UserList
            users={users}
            onEdit={handleEditUser}
            onView={handleViewUser}
            onAddUser={handleAddUser}
          />
        )}
      </Layout>

      <UserModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        onSave={handleSaveUser}
        mode={modalState.mode}
        user={modalState.user}
      />

      <ViewDetailsModal
        isOpen={viewModalOpen}
        user={selectedUser}
        onClose={handleCloseViewModal}
        onEdit={handleEditFromView}
        onAddUser={handleAddUserFromView}
      />

      {toasts
  .filter(toast => toast.id != null) 
  .map(toast => (
    <Toast
      key={toast.id}
      message={toast.message}
      type={toast.type}
      onClose={() => removeToast(toast.id as string)} id={''}    />
))}
    </div>
  );
}

export default App;