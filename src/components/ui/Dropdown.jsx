import React, { useState } from 'react';
import PropTypes from 'prop-types';

const Dropdown = ({ 
  placeholder = 'Select option',
  options = [],
  value = '',
  onChange,
  disabled = false,
  className = '',
  rightImage,
  ...props 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value);

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleSelect = (option) => {
    setSelectedValue(option?.value);
    setIsOpen(false);
    if (onChange) {
      onChange(option);
    }
  };

  const baseClasses = 'relative w-full bg-[#003366] text-white font-bold rounded-[5px] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer';
  
  const dropdownClasses = `
    ${baseClasses}
    ${disabled ? 'cursor-not-allowed opacity-50' : ''}
    ${className}
  `?.trim()?.replace(/\s+/g, ' ');

  const selectedOption = options?.find(opt => opt?.value === selectedValue);
  const displayText = selectedOption ? selectedOption?.label : placeholder;

  return (
    <div className={dropdownClasses} {...props}>
      <div 
        className="flex items-center justify-between px-6 py-2 sm:px-8 sm:py-3"
        onClick={handleToggle}
      >
        <span className="text-base sm:text-lg md:text-xl lg:text-[27px] font-calibri leading-[33px]">
          {displayText}
        </span>
        {rightImage && (
          <img 
            src={rightImage?.src} 
            alt="dropdown arrow"
            className={`w-[${rightImage?.width}px] h-[${rightImage?.height}px] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        )}
      </div>
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#003366] border border-[#16639e] rounded-[5px] mt-1 z-50 shadow-lg">
          {options?.map((option, index) => (
            <div
              key={index}
              className="px-6 py-3 hover:bg-[#16639e] cursor-pointer text-white font-calibri text-base sm:text-lg md:text-xl lg:text-[27px] leading-[33px]"
              onClick={() => handleSelect(option)}
            >
              {option?.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

Dropdown.propTypes = {
  placeholder: PropTypes?.string,
  options: PropTypes?.arrayOf(PropTypes?.shape({
    label: PropTypes?.string?.isRequired,
    value: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired
  })),
  value: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number]),
  onChange: PropTypes?.func,
  disabled: PropTypes?.bool,
  className: PropTypes?.string,
  rightImage: PropTypes?.shape({
    src: PropTypes?.string?.isRequired,
    width: PropTypes?.number,
    height: PropTypes?.number
  })
};

export default Dropdown;