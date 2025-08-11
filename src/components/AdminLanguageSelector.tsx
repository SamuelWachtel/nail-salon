import React, { useState } from 'react';
import { 
  Box, 
  Button, 
  Menu, 
  MenuItem, 
  Typography, 
  Chip,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { Language as LanguageIcon, ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import { useLanguage } from '../contexts/LanguageContext';
import { Language } from '../translations';

const AdminLanguageSelector: React.FC = () => {
  const { currentLanguage, setLanguage, languages, isLoading, t } = useLanguage();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [error, setError] = useState<string | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageSelect = (languageCode: string) => {
    try {
      setLanguage(languageCode as Language);
      setError(null);
      handleClose();
    } catch (err) {
      setError(`Failed to set language: ${languageCode}`);
      console.error('Language selection error:', err);
    }
  };

  const currentLang = languages[currentLanguage];

  // Don't render until language is loaded
  if (isLoading) {
    return (
      <Button
        variant="outlined"
        disabled
        startIcon={<LanguageIcon />}
        sx={{
          color: '#FFFFFF',
          borderColor: 'rgba(255, 255, 255, 0.3)',
          '&:hover': {
            borderColor: 'rgba(255, 255, 255, 0.5)',
          },
        }}
      >
        {t('admin.language.loading')}
      </Button>
    );
  }

  // Show error state if there's an issue
  if (error) {
    return (
      <Button
        variant="outlined"
        color="error"
        onClick={() => setError(null)}
        startIcon={<LanguageIcon />}
        sx={{
          color: '#FFFFFF',
          borderColor: '#ff6b6b',
          '&:hover': {
            borderColor: '#ff5252',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
          },
        }}
      >
        {t('admin.language.error')}
      </Button>
    );
  }

  return (
    <Box>
      <Button
        variant="outlined"
        onClick={handleClick}
        startIcon={<LanguageIcon />}
        endIcon={<ExpandMoreIcon />}
        aria-label={t('admin.language.selector.aria.current').replace('{language}', currentLang.name)}
        sx={{
          color: '#FFFFFF',
          borderColor: 'rgba(255, 255, 255, 0.3)',
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          '&:hover': {
            borderColor: 'rgba(255, 255, 255, 0.5)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
          },
          minWidth: isMobile ? 'auto' : '140px',
          px: isMobile ? 1 : 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" sx={{ fontSize: '1.2rem' }}>
            {currentLang.flag}
          </Typography>
          {!isMobile && (
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {currentLang.code.toUpperCase()}
            </Typography>
          )}
        </Box>
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 200,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
            border: '1px solid rgba(142, 91, 72, 0.1)',
          }
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {Object.entries(languages).map(([code, language]) => (
          <MenuItem
            key={code}
            onClick={() => handleLanguageSelect(code)}
            selected={code === currentLanguage}
            aria-label={t('admin.language.selector.aria.select').replace('{language}', language.name)}
            sx={{
              py: 1.5,
              px: 2,
              '&.Mui-selected': {
                backgroundColor: 'rgba(142, 91, 72, 0.08)',
                '&:hover': {
                  backgroundColor: 'rgba(142, 91, 72, 0.12)',
                },
              },
              '&:hover': {
                backgroundColor: 'rgba(142, 91, 72, 0.04)',
              },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
              <Typography variant="body1" sx={{ fontSize: '1.4rem' }}>
                {language.flag}
              </Typography>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 500, color: '#424B54' }}>
                  {language.name}
                </Typography>
                <Typography variant="caption" sx={{ color: '#8E5B48' }}>
                  {language.code.toUpperCase()}
                </Typography>
              </Box>
              {code === currentLanguage && (
                                  <Chip
                    label={t('admin.language.active')}
                    size="small"
                    sx={{
                      backgroundColor: '#8E5B48',
                      color: '#FFFFFF',
                      fontSize: '0.7rem',
                      height: 20,
                    }}
                  />
              )}
            </Box>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default AdminLanguageSelector;
