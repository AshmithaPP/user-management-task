import type { ReactNode } from 'react';
import { Sidebar } from './SideBar';

interface LayoutProps {
  children: ReactNode;
  onAddUser?: () => void;
  showUserListHeader?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  onAddUser,
  showUserListHeader = false 
}) => {
  return (
    <Sidebar 
      onAddUser={onAddUser}
      showUserListHeader={showUserListHeader}
    >
      {children}
    </Sidebar>
  );
};