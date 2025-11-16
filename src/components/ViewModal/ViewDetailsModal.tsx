import DetailRow from "../ui/DetailRow";
import { Modal } from "../ui/Modal";
import type { User } from "../../types";
import CancelButton from "../ui/CancelButton";
import SaveButton from "../ui/SaveButton";
import { Tag } from "../ui/Tag";

interface ViewDetailsModalProps {
  isOpen: boolean;
  user: User | null;
  onClose: () => void;
  onEdit: () => void;
  onAddUser: () => void;
}

export const ViewDetailsModal: React.FC<ViewDetailsModalProps> = ({
  isOpen,
  user,
  onClose,
  onEdit,
  onAddUser
}) => {
  if (!user) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="View Details" size="lg">
      <div className="flex flex-col h-[500px]"> 
        
        {/* Content area - centered with proper spacing */}
        <div className="flex-1 px-8 py-6 space-y-8 overflow-auto">
          <h3 className="text-lg font-semibold text-gray-900">User Details</h3>

          {/* Centered form content */}
          <div className="space-y-8 max-w-2xl mx-auto">
            <div className="grid grid-cols-2 gap-8">
              <DetailRow label="User Name" value={user.userName} />
              <DetailRow label="User Code" value={user.userCode} />
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-sm font-medium text-gray-700">Countries</span>
              <div className="flex flex-wrap gap-2">
                {user.countries.map((country) => {
                  const countryNames: { [key: string]: string } = {
                    us: 'United States',
                    ca: 'Canada',
                    gb: 'United Kingdom',
                    au: 'Australia',
                    de: 'Germany',
                    fr: 'France',
                    jp: 'Japan',
                    in: 'India',
                    br: 'Brazil',
                    cn: 'China',
                  };
                  return (
                    <Tag key={country}>
                      {countryNames[country] || country}
                    </Tag>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer - sticks to bottom */}
        <div className="border-t border-gray-200 bg-white px-8 py-4 flex justify-between items-center shrink-0">
          <button
            onClick={onAddUser}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-full text-sm font-medium bg-white hover:bg-gray-50 transition-colors"
          >
            Add New User
          </button>
          
          <div className="flex gap-3">
            <CancelButton onClick={onClose} />
            <SaveButton label="Edit" onClick={onEdit} />
          </div>
        </div>
        
      </div>
    </Modal>
  );
};
