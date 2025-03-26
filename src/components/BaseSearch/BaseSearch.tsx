import React, { useCallback, useEffect, useState } from 'react';
import { Form, InputGroup } from 'react-bootstrap';
 
import { debounce } from 'lodash';
import { SearchIcon } from '@svg';
  
interface BaseSearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  initialQuery?: string;
}
const BaseSearchBar: React.FC<BaseSearchBarProps> = ({
  placeholder,
  onSearch,
  // initialQuery,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      onSearch?.(query);
    }, 300),
    [onSearch]
  );
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    debouncedSearch(value);
  };
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);
  return (
<InputGroup className="search-bar w-full !max-w-[550px] bg-[#1118270A] rounded-[8px] !border-[#ADADAD] flex items-center">
  <InputGroup.Text className="!border-none flex items-center justify-center w-10 h-10">
    <SearchIcon />
  </InputGroup.Text>
  <Form.Control
    type="text"
    placeholder={placeholder}
    value={searchQuery}
    onChange={handleInputChange}
    className="border-0 focus:outline-none focus:ring-0 ps-0"
  />
</InputGroup>

  );
};
export default BaseSearchBar;
