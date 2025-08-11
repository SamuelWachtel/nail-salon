import React from 'react';
import { Box } from '@mui/material';
import LanguageSelector from './LanguageSelector';
import './AdminStyledLanguageSelector.css';

const AdminStyledLanguageSelector: React.FC = () => {
  return (
    <Box className="admin-language-selector">
      <LanguageSelector />
    </Box>
  );
};

export default AdminStyledLanguageSelector;
