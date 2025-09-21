import React from 'react';
import { useTranslation } from 'react-i18next';

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
}

const DatePicker: React.FC<DatePickerProps> = ({ value, onChange }) => {
  const { t, i18n } = useTranslation();
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-gray-600">
        {i18n.language === 'zh' ? '日期' : 'Date'}
      </label>
      <input
        type="date"
        className="border rounded px-2 py-1 focus:outline-blue-400"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
};

export default DatePicker;
