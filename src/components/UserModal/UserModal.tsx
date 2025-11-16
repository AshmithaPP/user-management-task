import { useState, useEffect } from 'react';
import type { User, ModalMode, ValidationErrors } from '../../types';
import { Modal } from '../ui/Modal';
import Input from '../ui/Input';
import { CountrySelect } from '../CountrySelect/CountrySelect';
import { validateUser } from '../../services/api';
import CancelButton from '../ui/CancelButton';
import SaveButton from '../ui/SaveButton';

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (
    userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>
  ) => Promise<void>;
  mode: ModalMode;
  user?: User;
}

export const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  onClose,
  onSave,
  mode,
  user,
}) => {
  const [userName, setUserName] = useState('');
  const [userCode, setUserCode] = useState('');
  const [countries, setCountries] = useState<string[]>([]);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState<{ [k: string]: boolean }>({});

  const isViewMode = mode === 'view';

  useEffect(() => {
    if (user && mode !== 'create') {
      setUserName(user.userName);
      setUserCode(user.userCode || '');
      setCountries(user.countries);
    } else {
      setUserName('');
      setUserCode('');
      setCountries([]);
    }

    setErrors({});
    setTouched({});
  }, [user, mode, isOpen]);

  const validateForm = (): boolean => {
    const userData = {
      userName,
      userCode: userCode || undefined,
      countries,
      status: 'active' as const,
    };

    const validationErrors = validateUser(userData);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleFieldBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));

    if (userName || countries.length > 0) {
      validateForm();
    }
  };

  const handleSave = async () => {
    setTouched({ userName: true, countries: true, userCode: true });

    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await onSave({
        userName: userName.trim(),
        userCode: userCode.trim() || undefined,
        countries,
        status: (mode === 'edit' && user ? user.status : 'active') as 'active' | 'inactive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getModalTitle = () => {
    switch (mode) {
      case 'create':
        return 'New User';
      case 'edit':
        return 'Edit User';
      case 'view':
        return 'View Details';
      default:
        return 'User';
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={getModalTitle()} size="lg">
      {/* Body */}
      <div className="px-8 py-4 space-y-4">
        <Input
          label="User Name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          onBlur={() => handleFieldBlur('userName')}
          error={touched.userName ? errors.userName : undefined}
          disabled={isViewMode || isLoading}
          placeholder="Enter a User Name"
        />

        <Input
  label="Set Code (Optional)"
  value={userCode}
  onChange={(e) => setUserCode(e.target.value)}
  onBlur={() => handleFieldBlur('userCode')}
  error={touched.userCode ? errors.userCode : undefined}
  disabled={isViewMode || isLoading}
  placeholder="Short code for reference (e.g., NA, EU)"
  optional
/>
        <CountrySelect
          selectedCountries={countries}
          onChange={setCountries}
          error={touched.countries ? errors.countries : undefined}
          disabled={isViewMode || isLoading}
        />
      </div>

      {/* Footer */}
      <div className="border-t border-gray-300 bg-white px-4 py-3 flex justify-end gap-2 mt-45">
        <CancelButton onClick={onClose} />

        {!isViewMode && (
          <SaveButton
            label={isLoading ? 'Saving...' : 'Save'}
            onClick={handleSave}
          />
        )}
      </div>
    </Modal>
  );
};
