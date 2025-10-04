import React from 'react';
import { useAuthContext } from '@/context/auth-provider';

const DebugAuth: React.FC = () => {
  const { user, isLoading, error } = useAuthContext();
  
  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h2>Authentication Debug</h2>
      <p><strong>Loading:</strong> {isLoading ? 'Yes' : 'No'}</p>
      <p><strong>User:</strong> {user ? 'Authenticated' : 'Not authenticated'}</p>
      {user && (
        <div>
          <p><strong>User ID:</strong> {user._id}</p>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Current Workspace:</strong> {user.currentWorkspace?._id || 'None'}</p>
        </div>
      )}
      {error && (
        <div style={{ color: 'red' }}>
          <p><strong>Error:</strong> {JSON.stringify(error)}</p>
        </div>
      )}
    </div>
  );
};

export default DebugAuth;