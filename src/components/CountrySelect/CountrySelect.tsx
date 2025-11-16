import { useState, useRef, useEffect } from 'react';
import type { CountryOption } from '../../types';
import { Tag } from '../ui/Tag';

interface CountrySelectProps {
  selectedCountries: string[];
  onChange: (countries: string[]) => void;
  error?: string;
  disabled?: boolean;
}

const countryOptions: CountryOption[] = [
  { value: 'us', label: 'United States', code: 'US' },
  { value: 'ca', label: 'Canada', code: 'CA' },
  { value: 'gb', label: 'United Kingdom', code: 'GB' },
  { value: 'au', label: 'Australia', code: 'AU' },
  { value: 'de', label: 'Germany', code: 'DE' },
  { value: 'fr', label: 'France', code: 'FR' },
  { value: 'jp', label: 'Japan', code: 'JP' },
  { value: 'in', label: 'India', code: 'IN' },
];

export const CountrySelect: React.FC<CountrySelectProps> = ({
  selectedCountries,
  onChange,
  error,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredCountries = countryOptions.filter(country =>
    country.label.toLowerCase().includes(search.toLowerCase()) ||
    country.code.toLowerCase().includes(search.toLowerCase())
  );

  const toggleCountry = (countryValue: string) => {
    const newSelected = selectedCountries.includes(countryValue)
      ? selectedCountries.filter(c => c !== countryValue)
      : [...selectedCountries, countryValue];
    onChange(newSelected);
    setSearch('');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearch('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedCountryObjects = selectedCountries.map(value => 
    countryOptions.find(country => country.value === value)
  ).filter(Boolean) as CountryOption[];

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Countries *
      </label>
            {selectedCountryObjects.length > 0 && (
        <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg border">
          {selectedCountryObjects.map(country => (
            <Tag
              key={country.value}
            >
              {country.label}
            </Tag>
          ))}
        </div>
      )}

      {/* Dropdown */}
      <div ref={dropdownRef} className="relative">
        <button
          type="button"
          onClick={() => !disabled && setIsOpen(true)}
          disabled={disabled}
          className={`
            w-full px-3 py-2 text-left border-2 rounded-lg transition-colors duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed
            ${error 
              ? 'border-red-500 focus:ring-red-500' 
              : 'border-gray-400 hover:border-gray-400'
            }
            ${disabled ? 'bg-gray-50' : 'bg-white'}
          `}
        >
          <div className="flex items-center justify-between">
            <span className={selectedCountries.length === 0 ? 'text-gray-400' : 'text-gray-900'}>
              {selectedCountries.length === 0 
                ? 'Assign one or more countries to include in this user' 
                : `${selectedCountries.length} countries selected`
              }
            </span>
            <svg 
              className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </button>

        {isOpen && !disabled && (
<div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-40 overflow-y-auto animate-in fade-in">
            {/* Search input */}
            <div className="p-3 border-b border-gray-200">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search countries..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                autoFocus
              />
            </div>

            {/* Country list */}
            <div className="py-1">
              {filteredCountries.length === 0 ? (
                <div className="px-4 py-3 text-sm text-gray-500 text-center">
                  No countries found
                </div>
              ) : (
                filteredCountries.map(country => (
                  <button
                    key={country.value}
                    type="button"
                    onClick={() => toggleCountry(country.value)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none transition-colors duration-200 flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={selectedCountries.includes(country.value)}
                        onChange={() => {}}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        {country.label}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                      {country.code}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="text-red-600 text-sm flex items-center gap-1">
          <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
};
