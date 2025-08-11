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
import LanguageSelector from '../components/LanguageSelector';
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
            title: 'Overview',
            description: 'Dashboard overview',
            icon: <DashboardIcon/>,
            color: '#8E5B48'
        },
        {id: 'services', title: 'Services', description: 'Manage services', icon: <SpaIcon/>, color: '#606C38'},
        {id: 'addons', title: 'Add-ons', description: 'Manage add-ons', icon: <StarIcon/>, color: '#D9B26A'},
        {id: 'team', title: 'Team', description: 'Manage team members', icon: <PeopleIcon/>, color: '#8E5B48'},
        {id: 'contact', title: 'Contact', description: 'Contact information', icon: <PhoneIcon/>, color: '#424B54'},
        {id: 'social', title: 'Social', description: 'Social media links', icon: <ShareIcon/>, color: '#B8A59E'},
        {id: 'schedule', title: 'Schedule', description: 'Business hours', icon: <ScheduleIcon/>, color: '#606C38'},
        {id: 'settings', title: 'Settings', description: 'System settings', icon: <SettingsIcon/>, color: '#424B54'}
    ];

    const mockServices: Service[] = [
        {
            id: 1,
            name: 'Classic Manicure',
            description: 'Basic nail care and polish',
            price: 25,
            duration: '30 min',
            icon: '💅',
            features: ['Nail Shaping', 'Polish Application'],
            category: 'manicure',
            isActive: true
        },
        {
            id: 2,
            name: 'Gel Manicure',
            description: 'Long-lasting gel polish',
            price: 35,
            duration: '45 min',
            icon: '✨',
            features: ['Nail Shaping', 'Gel Polish'],
            category: 'manicure',
            isActive: true
        },
        {
            id: 3,
            name: 'Luxury Pedicure',
            description: 'Full foot care and polish',
            price: 45,
            duration: '60 min',
            icon: '🦶',
            features: ['Foot Soak', 'Polish Application'],
            category: 'pedicure',
            isActive: true
        }
    ];

    const mockAddOns: AddOn[] = [
        {id: 1, name: 'Nail Art', description: 'Custom nail designs', price: 15, isActive: true},
        {id: 2, name: 'Gel Extension', description: 'Nail length extension', price: 25, isActive: true},
        {id: 3, name: 'Paraffin Treatment', description: 'Moisturizing paraffin dip', price: 20, isActive: true}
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
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>Dashboard Overview</Typography>
            <Grid container spacing={3}>
                <Grid size={{xs: 12, md: 6, lg: 3}}>
                    <Card sx={{backgroundColor: '#FFFFFF', boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)'}}>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom sx={{color: '#424B54'}}>Total
                                Services</Typography>
                            <Typography variant="h4" sx={{color: '#8E5B48'}}>{mockServices.length}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{xs: 12, md: 6, lg: 3}}>
                    <Card sx={{backgroundColor: '#FFFFFF', boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)'}}>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom sx={{color: '#424B54'}}>Total
                                Add-ons</Typography>
                            <Typography variant="h4" sx={{color: '#8E5B48'}}>{mockAddOns.length}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{xs: 12, md: 6, lg: 3}}>
                    <Card sx={{backgroundColor: '#FFFFFF', boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)'}}>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom sx={{color: '#424B54'}}>Team
                                Members</Typography>
                            <Typography variant="h4" sx={{color: '#8E5B48'}}>5</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{xs: 12, md: 6, lg: 3}}>
                    <Card sx={{backgroundColor: '#FFFFFF', boxShadow: '0 5px 20px rgba(0, 0, 0, 0.05)'}}>
                        <CardContent>
                            <Typography color="textSecondary" gutterBottom sx={{color: '#424B54'}}>Today's
                                Appointments</Typography>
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
                <Typography variant="h4" sx={{color: '#8E5B48'}}>Services Management</Typography>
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
                    Add Service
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
                                    Edit
                                </Button>
                                <Button
                                    size="small"
                                    startIcon={<DeleteIcon/>}
                                    sx={{color: '#D9B26A'}}
                                >
                                    Delete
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
                <Typography variant="h4" sx={{color: '#8E5B48'}}>Add-ons Management</Typography>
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
                    Add Add-on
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
                                    Edit
                                </Button>
                                <Button
                                    size="small"
                                    startIcon={<DeleteIcon/>}
                                    sx={{color: '#D9B26A'}}
                                >
                                    Delete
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
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>Team Management</Typography>
            <Typography variant="body1" sx={{color: '#424B54'}}>
                Manage your team members, their roles, and schedules. This section will include team member profiles,
                role assignments, and availability management.
            </Typography>
        </Box>
    );

    const ContactSection = () => (
        <Box>
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>Contact Information</Typography>
            <Typography variant="body1" sx={{color: '#424B54'}}>
                Manage your business contact information, address, phone numbers, and email addresses.
                This information will be displayed on your public website.
            </Typography>
        </Box>
    );

    const SocialSection = () => (
        <Box>
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>Social Media Links</Typography>
            <Typography variant="body1" sx={{color: '#424B54'}}>
                Manage your social media profiles and links. Connect your Instagram, Facebook, TikTok, and other
                social platforms to showcase your work and engage with clients.
            </Typography>
        </Box>
    );

    const ScheduleSection = () => (
        <Box>
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>Business Hours</Typography>
            <Typography variant="body1" sx={{color: '#424B54'}}>
                Set your business hours, special holiday schedules, and appointment availability.
                This information helps clients know when they can book appointments.
            </Typography>
        </Box>
    );

    const SettingsSection = () => (
        <Box>
            <Typography variant="h4" gutterBottom sx={{color: '#8E5B48'}}>System Settings</Typography>
            <Typography variant="body1" sx={{color: '#424B54'}}>
                Configure system preferences, notification settings, security options, and other administrative
                settings for your salon management system.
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
                        Admin Panel - {sections.find(s => s.id === activeSection)?.title}
                    </Typography>
                    <LanguageSelector />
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
                                <ListItemText primary="Logout" sx={{color: '#8E5B48'}}/>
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
                    {editingService ? 'Edit Service' : 'Add New Service'}
                </DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label="Service Name"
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
                        label="Description"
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
                        label="Price"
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
                        label="Duration (minutes)"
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
                        Cancel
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
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Admin;
