import React from 'react';

interface EmptyStateProps {
  onAddUser: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onAddUser }) => {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        {/* Gradient Circle - Simple half circle  */}
        <div className="w-38 h-38 mx-auto mb-3 relative">
          <div className="w-full h-full rounded-full bg-linear-to-b from-gray-300 via-gray-200 to-white"></div>
        </div>
        
        <h2 className="text-base font-bold text-gray-900 mb-0.5">Create a new user</h2>
        
        <p className="text-xs text-gray-600 mb-10 max-w-md mx-auto leading-relaxed">
          Add user details, set permissions, and assign roles to manage access<br />within your system.
        </p>
        
        <button 
          onClick={onAddUser}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-full hover:bg-gray-800 text-sm font-medium transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New User
        </button>
      </div>
    </div>
  );
};