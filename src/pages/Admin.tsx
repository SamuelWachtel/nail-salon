import React, {useState, useEffect} from 'react';
import {
    Box,
    Drawer,
    AppBar,
    Toolbar,
    Typography,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    IconButton,
    Divider,
    Paper,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Chip,
    Avatar,
    useTheme,
    useMediaQuery
} from '@mui/material';
import {useLanguage} from '../contexts/LanguageContext';
import AdminStyledLanguageSelector from '../components/AdminStyledLanguageSelector';
import {
    Dashboard as DashboardIcon,
    Spa as SpaIcon,
    Star as StarIcon,
    People as PeopleIcon,
    Phone as PhoneIcon,
    Share as ShareIcon,
    Schedule as ScheduleIcon,
    Settings as SettingsIcon,
    Menu as MenuIcon,
    ChevronLeft as ChevronLeftIcon,
    Logout as LogoutIcon,
    Add as AddIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Visibility as VisibilityIcon
} from '@mui/icons-material';
import {Service, AddOn} from '../services/api';

interface AdminSection {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
}

const Admin: React.FC = () => {
    const [activeSection, setActiveSection] = useState<string>('overview');
    const [isAuthenticated, setIsAuthenticated] = useState(true);
    const [apiKey, setApiKey] = useState('debug-key');
    const [drawerOpen, setDrawerOpen] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingService, setEditingService] = useState<Service | null>(null);
    const [editingAddOn, setEditingAddOn] = useState<AddOn | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        duration: ''
    });

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const { t } = useLanguage();

    const sections: AdminSection[] = [
        {
            id: 'overview',
            title: t('admin.sections.overview'),
            description: t('admin.sections.overview.description'),
            icon: <DashboardIcon/>,
            color: '#8E5B48'
        },
        {id: 'services', title: t('admin.sections.services'), description: t('admin.sections.services.description'), icon: <SpaIcon/>, color: '#606C38'},
        {id: 'addons', title: t('admin.sections.addons'), description: t('admin.sections.addons.description'), icon: <StarIcon/>, color: '#D9B26A'},
        {id: 'team', title: t('admin.sections.team'), description: t('admin.sections.team.description'), icon: <PeopleIcon/>, color: '#8E5B48'},
        {id: 'contact', title: t('admin.sections.contact'), description: t('admin.sections.contact.description'), icon: <PhoneIcon/>, color: '#424B54'},
        {id: 'social', title: t('admin.sections.social'), description: t('admin.sections.social.description'), icon: <ShareIcon/>, color: '#B8A59E'},
        {id: 'schedule', title: t('admin.sections.schedule'), description: t('admin.sections.schedule.description'), icon: <ScheduleIcon/>, color: '#606C38'},
        {id: 'settings', title: t('admin.sections.settings'), description: t('admin.sections.settings.description'), icon: <SettingsIcon/>, color: '#424B54'}
    ];

    const mockServices: Service[] = [
        {
            id: 1,
            name: t('admin.services.classic.manicure.name'),
            description: t('admin.services.classic.manicure.description'),
            price: 25,
            duration: `30 ${t('admin.minutes')}`,
            icon: '💅',
            features: ['Nail Shaping', 'Polish Application'],
            category: 'manicure',
            isActive: true
        },
        {
            id: 2,
            name: t('admin.services.gel.manicure.name'),
            description: t('admin.services.gel.manicure.description'),
            price: 35,
            duration: `45 ${t('admin.minutes')}`,
            icon: '✨',
            features: ['Nail Shaping', 'Gel Polish'],
            category: 'manicure',
            isActive: true
        },
        {
            id: 3,
            name: t('admin.services.luxury.pedicure.name'),
            description: t('admin.services.luxury.pedicure.description'),
            price: 45,
            duration: `60 ${t('admin.minutes')}`,
            icon: '🦶',
            features: ['Foot Soak', 'Polish Application'],
            category: 'pedicure',
            isActive: true
        }
    ];

    const mockAddOns: AddOn[] = [
        {id: 1, name: t('admin.addons.nail.art.name'), description: t('admin.addons.nail.art.description'), price: 15, isActive: true},
        {id: 2, name: t('admin.addons.gel.extension.name'), description: t('admin.addons.gel.extension.description'), price: 25, isActive: true},
        {id: 3, name: t('admin.addons.paraffin.name'), description: t('admin.addons.paraffin.description'), price: 20, isActive: true}
    ];

    useEffect(() => {
        const savedApiKey = localStorage.getItem('adminApiKey');
        if (savedApiKey) {
            setApiKey(savedApiKey);
            setIsAuthenticated(true);
        }
    }, []);

    const handleLogout = () => {
        setIsAuthenticated(false);
        setApiKey('');
        localStorage.removeItem('adminApiKey');
    };

    const handleDrawerToggle = () => {
        setDrawerOpen(!drawerOpen);
    };

    const drawerWidth = 240;

    const OverviewSection = () => (
        <Box>
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>{t('admin.overview.title')}</Typography>
            <Grid container spacing={3}>
                <Grid size={{xs: 12, md: 6, lg: 3}}>
                    <Card sx={{backgroundColor: '#FFFFFF', boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)'}}>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom sx={{color: '#424B54'}}>{t('admin.overview.totalServices')}</Typography>
                            <Typography variant="h4" sx={{color: '#8E5B48'}}>{mockServices.length}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{xs: 12, md: 6, lg: 3}}>
                    <Card sx={{backgroundColor: '#FFFFFF', boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)'}}>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom sx={{color: '#424B54'}}>{t('admin.overview.totalAddons')}</Typography>
                            <Typography variant="h4" sx={{color: '#8E5B48'}}>{mockAddOns.length}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{xs: 12, md: 6, lg: 3}}>
                    <Card sx={{backgroundColor: '#FFFFFF', boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)'}}>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom sx={{color: '#424B54'}}>{t('admin.overview.teamMembers')}</Typography>
                            <Typography variant="h4" sx={{color: '#8E5B48'}}>5</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{xs: 12, md: 6, lg: 3}}>
                    <Card sx={{backgroundColor: '#FFFFFF', boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)'}}>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom sx={{color: '#424B54'}}>{t('admin.overview.todayAppointments')}</Typography>
                            <Typography variant="h4" sx={{color: '#8E5B48'}}>12</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );

    const ServicesSection = () => (
        <Box>
            <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3}}>
                <Typography variant="h4" sx={{color: '#8E5B48'}}>{t('admin.services.title')}</Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon/>}
                    onClick={() => setShowAddForm(true)}
                    sx={{
                        backgroundColor: '#8E5B48',
                        '&:hover': {
                            backgroundColor: '#6B4435',
                        },
                    }}
                >
                    {t('admin.services.addService')}
                </Button>
            </Box>

            <Grid container spacing={3}>
                {mockServices.map((service) => (
                    <Grid size={{xs: 12, md: 6, lg: 4}} key={service.id}>
                        <Card sx={{backgroundColor: '#FFFFFF', boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)'}}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom
                                            sx={{color: '#8E5B48'}}>{service.name}</Typography>
                                <Typography variant="body2" color="textSecondary" sx={{color: '#424B54', mb: 2}}>
                                    {service.description}
                                </Typography>
                                <Box sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    mb: 2
                                }}>
                                    <Typography variant="h6" sx={{color: '#8E5B48'}}>${service.price}</Typography>
                                    <Chip label={service.duration} size="small"
                                          sx={{backgroundColor: '#EFE7E2', color: '#8E5B48'}}/>
                                </Box>
                            </CardContent>
                            <CardActions>
                                <Button
                                    size="small"
                                    startIcon={<EditIcon/>}
                                    onClick={() => setEditingService(service)}
                                    sx={{color: '#8E5B48'}}
                                >
                                    {t('common.edit')}
                                </Button>
                                <Button
                                    size="small"
                                    startIcon={<DeleteIcon/>}
                                    sx={{color: '#D9B26A'}}
                                >
                                    {t('common.delete')}
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );

    const AddOnsSection = () => (
        <Box>
            <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3}}>
                <Typography variant="h4" sx={{color: '#8E5B48'}}>{t('admin.addons.title')}</Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon/>}
                    onClick={() => setShowAddForm(true)}
                    sx={{
                        backgroundColor: '#8E5B48',
                        '&:hover': {
                            backgroundColor: '#6B4435',
                        },
                    }}
                >
                    {t('admin.addons.addAddon')}
                </Button>
            </Box>

            <Grid container spacing={3}>
                {mockAddOns.map((addon) => (
                    <Grid size={{xs: 12, md: 6, lg: 4}} key={addon.id}>
                        <Card sx={{backgroundColor: '#FFFFFF', boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)'}}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom sx={{color: '#8E5B48'}}>{addon.name}</Typography>
                                <Typography variant="body2" color="textSecondary" sx={{color: '#424B54', mb: 2}}>
                                    {addon.description}
                                </Typography>
                                <Box sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    mb: 2
                                }}>
                                    <Typography variant="h6" sx={{color: '#8E5B48'}}>${addon.price}</Typography>
                                </Box>
                            </CardContent>
                            <CardActions>
                                <Button
                                    size="small"
                                    startIcon={<EditIcon/>}
                                    onClick={() => setEditingAddOn(addon)}
                                    sx={{color: '#8E5B48'}}
                                >
                                    {t('common.edit')}
                                </Button>
                                <Button
                                    size="small"
                                    startIcon={<DeleteIcon/>}
                                    sx={{color: '#D9B26A'}}
                                >
                                    {t('common.delete')}
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );

    const TeamSection = () => (
        <Box>
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>{t('admin.team.title')}</Typography>
            <Typography variant="body1" sx={{color: '#424B54'}}>
                {t('admin.team.description')}
            </Typography>
        </Box>
    );

    const ContactSection = () => (
        <Box>
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>{t('admin.contact.title')}</Typography>
            <Typography variant="body1" sx={{color: '#424B54'}}>
                {t('admin.contact.description')}
            </Typography>
        </Box>
    );

    const SocialSection = () => (
        <Box>
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>{t('admin.social.title')}</Typography>
            <Typography variant="body1" sx={{color: '#424B54'}}>
                {t('admin.social.description')}
            </Typography>
        </Box>
    );

    const ScheduleSection = () => (
        <Box>
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>{t('admin.schedule.title')}</Typography>
            <Typography variant="body1" sx={{color: '#424B54'}}>
                {t('admin.schedule.description')}
            </Typography>
        </Box>
    );

    const SettingsSection = () => (
        <Box>
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>{t('admin.settings.title')}</Typography>
            <Typography variant="body1" sx={{color: '#424B54'}}>
                {t('admin.settings.description')}
            </Typography>
        </Box>
    );

    const renderSection = () => {
        switch (activeSection) {
            case 'overview':
                return <OverviewSection/>;
            case 'services':
                return <ServicesSection/>;
            case 'addons':
                return <AddOnsSection/>;
            case 'team':
                return <TeamSection/>;
            case 'contact':
                return <ContactSection/>;
            case 'social':
                return <SocialSection/>;
            case 'schedule':
                return <ScheduleSection/>;
            case 'settings':
                return <SettingsSection/>;
            default:
                return <OverviewSection/>;
        }
    };

    return (
        <Box sx={{display: 'flex', backgroundColor: '#ffffff'}}>
            {/* App Bar */}
            <AppBar
                position="fixed"
                sx={{
                    width: '100%',
                    ml: 0,
                    paddingBottom: 0,
                    backgroundColor: '#8E5B48',
                    color: '#FFFFFF',
                    zIndex: 1300,
                }}
            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label={drawerOpen ? "close drawer" : "open drawer"}
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{mr: 2}}
                    >
                        {drawerOpen ? <ChevronLeftIcon/> : <MenuIcon/>}
                    </IconButton>
                    <Typography variant="h6" noWrap component="div" sx={{flexGrow: 1}}>
                        {t('admin.panel.title')} - {sections.find(s => s.id === activeSection)?.title}
                    </Typography>
                    <AdminStyledLanguageSelector />
                </Toolbar>
            </AppBar>

            {/* Drawer */}
            <Box
                component="nav"
                sx={{
                    width: {sm: drawerOpen ? drawerWidth : 0},
                    flexShrink: {sm: 0},
                    transition: 'width 0.3s ease',
                    position: 'fixed',
                    top: '64px',
                    left: 0,
                    zIndex: 1100
                }}
            >
                <Drawer
                    variant="persistent"
                    open={drawerOpen}
                    sx={{
                        display: {xs: 'block'},
                        '& .MuiDrawer-paper': {
                            boxSizing: 'border-box',
                            width: drawerWidth,
                            backgroundColor: '#F5F0ED',
                            position: 'fixed',
                            height: 'calc(100vh - 64px - 80px)', // Subtract app bar height (64px) and footer height (80px)
                            top: '64px',
                            left: 0,
                            overflow: 'hidden'
                        },
                    }}
                >
                    {/* Navigation Items */}
                    <List sx={{flexGrow: 1}}>
                        {sections.map((section) => (
                            <ListItem key={section.id} disablePadding>
                                <ListItemButton
                                    selected={activeSection === section.id}
                                    onClick={() => setActiveSection(section.id)}
                                    sx={{
                                        '&.Mui-selected': {
                                            backgroundColor: '#8E5B48',
                                            color: 'white',
                                            '&:hover': {
                                                backgroundColor: '#6B4435',
                                            },
                                        },
                                        '&:hover': {
                                            backgroundColor: '#EFE7E2',
                                        },
                                    }}
                                >
                                    <ListItemIcon sx={{color: activeSection === section.id ? 'white' : '#8E5B48'}}>
                                        {section.icon}
                                    </ListItemIcon>
                                    <ListItemText primary={section.title}/>
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>

                    <Divider/>

                    {/* Logout Button */}
                    <List>
                        <ListItem disablePadding>
                            <ListItemButton
                                onClick={handleLogout}
                                sx={{
                                    '&:hover': {
                                        backgroundColor: '#EFE7E2',
                                    },
                                }}
                            >
                                <ListItemIcon sx={{color: '#8E5B48'}}>
                                    <LogoutIcon/>
                                </ListItemIcon>
                                <ListItemText primary={t('admin.logout')} sx={{color: '#8E5B48'}}/>
                            </ListItemButton>
                        </ListItem>
                    </List>
                </Drawer>
            </Box>

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    width: {sm: drawerOpen ? `calc(100% - ${drawerWidth}px)` : '100%'},
                    mt: 0,
                    height: 'calc(100vh - 80px)',
                    pt: 10, // Padding top to account for app bar height (64px) + some spacing
                    mb: 10, // Add bottom margin to prevent content from being hidden behind fixed footer
                    ml: {sm: drawerOpen ? `${drawerWidth}px` : 0},
                    transition: 'all 0.3s ease',
                    backgroundColor: '#ffffff'
                }}
            >
                {renderSection()}
            </Box>
            {/* Add/Edit Service Dialog */}
            <Dialog open={showAddForm} onClose={() => setShowAddForm(false)} maxWidth="sm" fullWidth>
                <DialogTitle sx={{color: '#8E5B48'}}>
                    {editingService ? t('admin.addEditService.title.edit') : t('admin.addEditService.title.add')}
                </DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label={t('admin.addEditService.name.label')}
                        placeholder={t('admin.addEditService.name.placeholder')}
                        margin="normal"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                    borderColor: '#B8A59E',
                                },
                                '&:hover fieldset': {
                                    borderColor: '#8E5B48',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: '#8E5B48',
                                },
                            },
                            '& .MuiInputLabel-root': {
                                color: '#424B54',
                            },
                        }}
                    />
                    <TextField
                        fullWidth
                        label={t('admin.addEditService.description.label')}
                        placeholder={t('admin.addEditService.description.placeholder')}
                        margin="normal"
                        multiline
                        rows={3}
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                    borderColor: '#B8A59E',
                                },
                                '&:hover fieldset': {
                                    borderColor: '#8E5B48',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: '#8E5B48',
                                },
                            },
                            '& .MuiInputLabel-root': {
                                color: '#424B54',
                            },
                        }}
                    />
                    <TextField
                        fullWidth
                        label={t('admin.addEditService.price.label')}
                        placeholder={t('admin.addEditService.price.placeholder')}
                        margin="normal"
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                    borderColor: '#B8A59E',
                                },
                                '&:hover fieldset': {
                                    borderColor: '#8E5B48',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: '#8E5B48',
                                },
                            },
                            '& .MuiInputLabel-root': {
                                color: '#424B54',
                            },
                        }}
                    />
                    <TextField
                        fullWidth
                        label={t('admin.addEditService.duration.label')}
                        placeholder={t('admin.addEditService.duration.placeholder')}
                        margin="normal"
                        type="number"
                        value={formData.duration}
                        onChange={(e) => setFormData({...formData, duration: e.target.value})}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                    borderColor: '#B8A59E',
                                },
                                '&:hover fieldset': {
                                    borderColor: '#8E5B48',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: '#8E5B48',
                                },
                            },
                            '& .MuiInputLabel-root': {
                                color: '#424B54',
                                },
                        }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button
                        onClick={() => setShowAddForm(false)}
                        sx={{color: '#424B54'}}
                    >
                        {t('admin.addEditService.cancel')}
                    </Button>
                    <Button
                        variant="contained"
                        onClick={() => {
                            // Handle save logic here
                            setShowAddForm(false);
                        }}
                        sx={{
                            backgroundColor: '#8E5B48',
                            '&:hover': {
                                backgroundColor: '#6B4435',
                            },
                        }}
                    >
                        {t('admin.addEditService.save')}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Admin;
