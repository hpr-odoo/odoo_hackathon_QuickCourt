# QuickCourt Admin Access Guide

## Admin Credentials

**Access the admin homepage using these credentials:**

### Default Admin Login
- **Email:** `admin@quickcourt.com`
- **Password:** `pass`

### How to Access Admin Panel

1. **From Homepage:**
   - Click the "Admin" link in the top navigation bar (visible when not logged in)
   - This will take you to `/admin-login`

2. **Direct URL:**
   - Navigate directly to: `http://localhost:5174/admin-login`

3. **Login Process:**
   - Enter the default credentials above
   - Click "Sign In"
   - You'll be redirected to the admin dashboard at `/admin`

### Admin Features Available

**Dashboard:**
- Global stats overview (Total users, facility owners, bookings, active courts)
- Interactive charts:
  - Booking Activity Over Time
  - User Registration Trends
  - Facility Approval Trend
  - Most Active Sports
  - Earnings Simulation Chart

**Facility Approval Page:**
- View pending facility registrations
- Approve or reject facilities with comments
- View facility details and uploaded photos

### Role-Based Access

The admin role provides access to:
- Full dashboard with analytics
- Facility management and approval workflows
- User management (coming soon)
- System settings (coming soon)

### Data Source

All admin features currently use **Indian dummy data** for development and testing purposes. This includes:
- Realistic Indian names and locations
- Sample facility data
- Simulated booking patterns
- Mock user registration data

### Technical Notes

- Admin token is stored in localStorage as `quickcourt_admin_token`
- Admin user data is stored as `quickcourt_admin_user`
- Authentication check redirects to login if not authenticated
- Responsive design works on mobile and desktop
