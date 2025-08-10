# Cursor Nails Admin Panel

## Access

The admin panel is accessible only via URL at:
```
http://localhost:3000/admin
```

**Note:** The admin page is NOT accessible from the main navigation bar - it's intentionally hidden from regular users.

## Features

### 🔐 Authentication
- API Key-based authentication
- Secure access control
- Session persistence using localStorage

### 📊 Overview Dashboard
- System statistics
- Quick overview of services, add-ons, team members, and time slots

### 💅 Services Management
- **View** all nail services
- **Add** new services with:
  - Name, description, price, duration
  - Category selection (manicure, pedicure, extensions, art)
  - Icon and features
- **Edit** existing services
- **Delete** services
- **Toggle** service availability

### ✨ Add-ons Management
- **View** all service add-ons
- **Add** new add-ons with name, price, and description
- **Edit** existing add-ons
- **Delete** add-ons
- **Toggle** add-on availability

### 👥 Team Management
- **View** all team members
- **Add** new team members
- **Edit** member information
- **Delete** team members
- **Manage** positions, experience, specialties, and certifications

### 📞 Contact Information
- **Manage** contact details (address, phone, email)
- **Update** salon information
- **Configure** contact methods

### 🔗 Social Media Links
- **Manage** social media profiles
- **Update** links and icons
- **Configure** social media presence

### 📅 Schedule Management
- **Manage** time slots
- **Configure** working hours
- **Set** availability schedules

### ⚙️ System Settings
- **API Configuration** - endpoints and authentication
- **Database Settings** - connection and configuration
- **Email Configuration** - notification settings

## Usage

### First Time Access
1. Navigate to `http://localhost:3000/admin`
2. Enter your API key in the authentication form
3. Click "Access Admin Panel"

### Adding New Items
1. Navigate to the desired section (e.g., Services)
2. Click the "+ Add [Item]" button
3. Fill out the form with required information
4. Click "Add [Item]" to save

### Editing Items
1. Find the item you want to edit
2. Click the "Edit" button
3. Modify the information in the form
4. Click "Update [Item]" to save changes

### Deleting Items
1. Find the item you want to delete
2. Click the "Delete" button
3. Confirm the deletion

## Security

- **API Key Required**: Access is restricted to users with valid API keys
- **No Public Access**: The admin panel is not linked from the main navigation
- **Session Management**: Authentication persists across browser sessions
- **Secure Logout**: Proper session cleanup on logout

## Technical Details

### Frontend
- React with TypeScript
- Framer Motion for animations
- Tailwind CSS for styling
- Responsive design for mobile and desktop

### State Management
- Local state management using React hooks
- Form state handling
- CRUD operations for all data entities

### Data Persistence
- Currently uses mock data (for demonstration)
- Ready for integration with backend API
- Form validation and error handling

## Backend Integration

The admin panel is designed to work with the API endpoints defined in the OpenAPI specification:

- **Services**: `/services` endpoints
- **Add-ons**: `/addons` endpoints  
- **Team**: `/team` endpoints
- **Contact**: `/contact` endpoints
- **Social**: `/social` endpoints
- **Schedule**: `/timeslots` and `/working-hours` endpoints

## Development

### Adding New Sections
1. Add the section to the `sections` array in the main Admin component
2. Create the corresponding section component
3. Add the component to the main content area
4. Implement the required functionality

### Styling
- Uses Tailwind CSS utility classes
- Consistent color scheme (purple primary, gray accents)
- Responsive grid layouts
- Hover effects and transitions

### Form Handling
- Controlled components for form inputs
- Validation and error handling
- Consistent form styling and layout
- Proper form submission handling

## Future Enhancements

- **Real-time Updates**: WebSocket integration for live data updates
- **Advanced Filtering**: Search and filter capabilities for large datasets
- **Bulk Operations**: Select multiple items for batch operations
- **Export/Import**: Data export and import functionality
- **Audit Logs**: Track changes and user actions
- **Role-based Access**: Different permission levels for different users
- **Mobile App**: Native mobile application for admin tasks
