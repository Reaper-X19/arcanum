import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="relative group">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary group-focus-within:text-green-phosphor transition-colors">
        <Search size={16} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full pl-10 pr-4 py-2.5 
          glass-input
          placeholder:text-text-tertiary placeholder:font-mono placeholder:text-sm text-sm
        "
      />
    </div>
  );
}
