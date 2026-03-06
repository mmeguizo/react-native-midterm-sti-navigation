
# ======================================================================
#  TEACHER'S GUIDE — React Navigation Multi-Screen App
#  (Login → Home → Profile with Data Passing)
# ======================================================================
#
#  Project: login-module-react-navigation
#  Covers:  Midterm Topics (Weeks 5–8)
#           - Screen Concepts & Folder Organization
#           - React Navigation (Stack Navigator)
#           - Passing Data Between Screens (Route Params)
#           - UI Enhancement (Headers, Cards, Layout Consistency)
#
#  Demo credentials:  admin / 1234
# ======================================================================


# ─────────────────────────────────────────────────────────────────────
#  TABLE OF CONTENTS
# ─────────────────────────────────────────────────────────────────────
#
#  PART 1 — Big Picture (What the app does)
#  PART 2 — Folder Structure (Separation of Concerns)
#  PART 3 — File-by-File Walkthrough (what, why, connects to what)
#  PART 4 — Data Flow: How Route Params Work
#  PART 5 — Navigation Flow Diagram
#  PART 6 — Key React / React Navigation Concepts used
#  PART 7 — Quick Reference: Props Cheat Sheet
#  PART 8 — Common Student Questions (FAQ)


# ╔════════════════════════════════════════════════════════════════════╗
# ║  PART 1 — BIG PICTURE                                            ║
# ╚════════════════════════════════════════════════════════════════════╝
#
#  The app has 3 screens:
#
#     1. LoginScreen   – user enters username & password
#     2. HomeScreen     – shows the logged-in user's data
#     3. ProfileScreen  – shows profile details + user management
#
#  When the user logs in, their data (username, email, role) travels
#  from LoginScreen → HomeScreen → ProfileScreen via ROUTE PARAMETERS.
#
#  HomeScreen and ProfileScreen share the SAME layout (header, sidebar,
#  user menu) through a single component called MainLayout.
#  LoginScreen does NOT use MainLayout (it has its own clean design).


# ╔════════════════════════════════════════════════════════════════════╗
# ║  PART 2 — FOLDER STRUCTURE (Separation of Concerns)              ║
# ╚════════════════════════════════════════════════════════════════════╝
#
#  login-module-react-navigation/
#  │
#  ├── App.js                         ← ENTRY POINT (start here)
#  ├── index.js                       ← Expo's bootstrap (don't touch)
#  ├── package.json                   ← Dependencies list
#  │
#  ├── navigation/                    ← NAVIGATION layer
#  │   └── AppNavigator.js            ← Defines which screens exist + order
#  │
#  ├── screens/                       ← SCREENS (full pages)
#  │   ├── LoginScreen.js             ← Screen 1: Login form
#  │   ├── HomeScreen.js              ← Screen 2: Home/dashboard
#  │   └── ProfileScreen.js           ← Screen 3: Profile + Users modal
#  │
#  └── components/                    ← REUSABLE COMPONENTS (building blocks)
#      ├── MainLayout.js              ← Shared wrapper (Header + Sidebar + UserMenu)
#      ├── Header.js                  ← Purple top bar
#      ├── Sidebar.js                 ← Left slide-in menu
#      ├── UserMenu.js                ← Right dropdown (Profile / Logout)
#      └── UsersModal.js              ← Users list popup
#
#
#  WHY this structure?
#  ───────────────────
#  • screens/   = WHAT the user sees (full pages)
#  • components/ = HOW it looks (reusable building blocks)
#  • navigation/ = HOW to move between screens
#
#  This is "Separation of Concerns" — each folder has one job.
#  A screen USES components, but a component doesn't know which screen it's in.


# ╔════════════════════════════════════════════════════════════════════╗
# ║  PART 3 — FILE-BY-FILE WALKTHROUGH                               ║
# ╚════════════════════════════════════════════════════════════════════╝


# ─── FILE 1: App.js ──────────────────────────────────────────────────
#
#  PURPOSE:  The starting point. React Native runs this file first.
#
#  WHAT IT DOES:
#    - Wraps everything in <SafeAreaView> (avoids the phone notch)
#    - Wraps everything in <NavigationContainer> (REQUIRED by React Navigation)
#    - Renders <AppNavigator /> which defines all the screens
#
#  CONNECTS TO:
#    App.js  ──imports──►  navigation/AppNavigator.js
#
#  KEY LINE:
#    <NavigationContainer>    ← This is like the "engine" for navigation.
#      <AppNavigator />       ← This defines the "roads" (screens).
#    </NavigationContainer>
#
#  ANALOGY:
#    NavigationContainer = the car's GPS system
#    AppNavigator        = the map with all the destinations
#
#  WHY NavigationContainer?
#    React Navigation REQUIRES it. Without it, navigation.navigate() won't work.
#    You only need ONE NavigationContainer in the entire app, always at the top.


# ─── FILE 2: navigation/AppNavigator.js ──────────────────────────────
#
#  PURPOSE:  Defines ALL screens and their order (the "map" of the app).
#
#  WHAT IT DOES:
#    - Creates a Stack Navigator (screens stack on top of each other)
#    - Registers 3 screens: Login, Home, Profile
#    - Sets Login as the first screen (initialRouteName="Login")
#    - Hides the default header (we use our own custom Header component)
#
#  CONNECTS TO:
#    AppNavigator.js  ──imports──►  screens/LoginScreen.js
#    AppNavigator.js  ──imports──►  screens/HomeScreen.js
#    AppNavigator.js  ──imports──►  screens/ProfileScreen.js
#
#  KEY CONCEPT — Stack Navigator:
#    Think of screens like a stack of cards.
#    - navigate('Home')    = put Home card on top
#    - navigate('Profile') = put Profile card on top of Home
#    - goBack()            = remove the top card, revealing the one below
#
#  KEY LINES:
#    const Stack = createStackNavigator();     ← creates the navigator
#
#    <Stack.Screen name="Login"   component={LoginScreen} />
#    <Stack.Screen name="Home"    component={HomeScreen} />
#    <Stack.Screen name="Profile" component={ProfileScreen} />
#
#    The "name" is what you use in navigation.navigate("Home")
#    The "component" is the actual screen to show
#
#  WHY headerShown: false?
#    React Navigation has a built-in header bar.
#    We disabled it because we built our OWN custom Header component
#    inside MainLayout. If we didn't disable it, we'd have TWO headers.
#
#  AUTOMATIC MAGIC:
#    When a component is registered as a <Stack.Screen>, React Navigation
#    automatically passes TWO props to it:
#      • navigation – has methods like .navigate(), .goBack(), .reset()
#      • route      – has .params (the data passed from previous screen)


# ─── FILE 3: screens/LoginScreen.js ──────────────────────────────────
#
#  PURPOSE:  The first screen. User types username & password to log in.
#
#  WHAT IT DOES:
#    - Shows a login form (username + password TextInputs)
#    - Validates input (both fields required)
#    - Checks credentials (hardcoded: admin / 1234)
#    - On success: navigates to Home AND passes user data
#
#  CONNECTS TO:
#    LoginScreen  ──navigates to──►  HomeScreen (with route params)
#
#  DOES NOT USE MainLayout (no header/sidebar on login page)
#
#  ★ KEY CONCEPT — SENDING DATA (Route Parameters):
#
#    navigation.navigate('Home', {
#      username: username,          ← param 1
#      email: 'admin@example.com',  ← param 2
#      role: 'Administrator',       ← param 3
#    });
#
#    The SECOND argument to navigate() is an object called "params".
#    Whatever you put here, the NEXT screen can read via route.params.
#
#    Think of it like mailing a package:
#      navigate('Home', { data })
#         └─destination  └─the package
#
#  WHAT STUDENTS SHOULD NOTICE:
#    - useState for form inputs (username, password)
#    - Alert.alert() for showing error messages
#    - TextInput with secureTextEntry={true} hides the password
#    - The component receives { navigation } as a prop (from Stack Navigator)


# ─── FILE 4: screens/HomeScreen.js ───────────────────────────────────
#
#  PURPOSE:  The main dashboard after login. Shows the logged-in user's info.
#
#  WHAT IT DOES:
#    - Receives user data from LoginScreen via route.params
#    - Displays username, email, and role in styled cards
#    - Wraps content in MainLayout (gets header, sidebar, user menu)
#
#  CONNECTS TO:
#    HomeScreen   ──imports──►  components/MainLayout.js
#    HomeScreen   ──receives data from──►  LoginScreen (route.params)
#    HomeScreen   ──can navigate to──►  ProfileScreen (via sidebar)
#
#  ★ KEY CONCEPT — RECEIVING DATA (Route Parameters):
#
#    const HomeScreen = ({ navigation, route }) => {
#                                        ▲
#                                        │
#                          This "route" prop is automatic!
#                          React Navigation gives it to every screen.
#
#    const { username, email, role } = route.params || {};
#                                      ▲
#                                      │
#                     route.params is the "package" that was sent
#                     from LoginScreen via navigate('Home', { ... })
#
#    The || {} is a safety net — if somehow params is undefined,
#    it defaults to an empty object so the app doesn't crash.
#
#  HOW MainLayout IS USED:
#
#    <MainLayout title="Home" navigation={navigation}>
#      {/* screen content goes here */}
#    </MainLayout>
#
#    - title="Home"              → shows "Home" in the header bar
#    - navigation={navigation}   → MainLayout needs this to navigate when
#                                   the user clicks Sidebar or UserMenu items
#    - Everything between the tags becomes {children} inside MainLayout


# ─── FILE 5: screens/ProfileScreen.js ────────────────────────────────
#
#  PURPOSE:  Shows the user's profile details + a button to manage users.
#
#  WHAT IT DOES:
#    - Receives user data from route.params (forwarded from HomeScreen)
#    - Shows username, email, role in cards
#    - Has a "Manage Users" button → opens UsersModal
#    - Wraps content in MainLayout (same layout as HomeScreen)
#
#  CONNECTS TO:
#    ProfileScreen  ──imports──►  components/MainLayout.js
#    ProfileScreen  ──imports──►  components/UsersModal.js
#    ProfileScreen  ──receives data from──►  HomeScreen (forwarded params)
#
#  WHY DOES IT HAVE ITS OWN useState?
#    const [usersModalOpen, setUsersModalOpen] = useState(false);
#
#    Only ProfileScreen needs the UsersModal. HomeScreen doesn't.
#    So this state stays here, not in MainLayout.
#    Rule: put state in the component that NEEDS it.
#
#  DATA JOURNEY:
#    LoginScreen → sends { username, email, role }
#        ↓ (via navigate('Home', params))
#    HomeScreen → receives it in route.params
#        ↓ (MainLayout forwards it via navigate('Profile', params))
#    ProfileScreen → receives the SAME data in route.params


# ─── FILE 6: components/MainLayout.js ────────────────────────────────
#
#  PURPOSE:  The SHARED LAYOUT that wraps HomeScreen and ProfileScreen.
#            This is the most important architectural piece.
#
#  WHAT IT DOES:
#    - Renders the Header (top bar)
#    - Renders the Sidebar (slide-in menu)
#    - Renders the UserMenu (dropdown)
#    - Renders the Logout Confirmation modal
#    - Renders {children} — the actual screen content
#
#  CONNECTS TO:
#    MainLayout  ──imports──►  components/Header.js
#    MainLayout  ──imports──►  components/Sidebar.js
#    MainLayout  ──imports──►  components/UserMenu.js
#    MainLayout  ──used by──►  HomeScreen, ProfileScreen
#
#  PROPS IT RECEIVES:
#    • title      – the text displayed in the header ("Home" or "Profile")
#    • navigation – needed to call navigate(), reset(), getState()
#    • children   – the screen content (everything between <MainLayout>...</MainLayout>)
#
#  ★ WHY THIS IS IMPORTANT (Tell students this):
#
#    WITHOUT MainLayout:
#      HomeScreen    → has its OWN Header, Sidebar, UserMenu (copy-paste)
#      ProfileScreen → has its OWN Header, Sidebar, UserMenu (copy-paste)
#      = DUPLICATED code, DUPLICATED state, hard to maintain
#
#    WITH MainLayout:
#      MainLayout    → has Header, Sidebar, UserMenu ONCE
#      HomeScreen    → just wraps in <MainLayout>
#      ProfileScreen → just wraps in <MainLayout>
#      = ONE copy, ONE set of state, easy to change
#
#  STATE MANAGED HERE:
#    const [sidebarOpen, setSidebarOpen] = useState(false);
#    const [userMenuOpen, setUserMenuOpen] = useState(false);
#    const [logoutModalOpen, setLogoutModalOpen] = useState(false);
#
#    All three modals are controlled from this ONE place.
#
#  KEY FUNCTIONS:
#
#    handleNavigate(screenName)
#      → Called when a Sidebar menu item is tapped
#      → If screenName is 'Logout', shows the logout modal
#      → Otherwise, navigates to that screen WITH route.params forwarded
#
#    handleProfile()
#      → Called when "Profile" is tapped in the UserMenu
#      → Navigates to ProfileScreen WITH route.params forwarded
#
#    handleLogout()
#      → Opens the logout confirmation modal
#
#    confirmLogout()
#      → Called when user taps "Yes, Logout"
#      → Uses navigation.reset() to go back to Login
#      → reset() CLEARS the stack so the back button doesn't work
#        (user can't go back to Home without logging in again)
#
#  WHY navigation.reset() INSTEAD OF navigation.navigate('Login')?
#    navigate('Login') would ADD Login on top of the stack.
#    The user could press "Back" and return to Home without logging in!
#    reset() REPLACES the entire stack with just Login.


# ─── FILE 7: components/Header.js ────────────────────────────────────
#
#  PURPOSE:  The purple top bar shown on Home and Profile screens.
#
#  WHAT IT DOES:
#    - Left:   hamburger menu icon (☰) → opens Sidebar
#    - Center: screen title ("Home" or "Profile")
#    - Right:  user icon (👤) → opens UserMenu
#
#  CONNECTS TO:
#    Header  ──used by──►  MainLayout.js (only MainLayout renders it)
#
#  PROPS:
#    • title       – text to show in the center
#    • onMenuPress – function to run when ☰ is tapped
#    • onUserPress – function to run when 👤 is tapped
#
#  IMPORTANT PATTERN — Callbacks:
#    Header doesn't know HOW to open the sidebar.
#    It just calls onMenuPress() when the button is tapped.
#    MainLayout provides the actual function: () => setSidebarOpen(true)
#
#    This is called "lifting state up" — the child (Header) tells the
#    parent (MainLayout) that something happened, and the parent decides
#    what to do about it.


# ─── FILE 8: components/Sidebar.js ───────────────────────────────────
#
#  PURPOSE:  Slide-in menu from the left side.
#
#  WHAT IT DOES:
#    - Shows menu items: Home, Profile, Logout
#    - Tapping an item closes the sidebar and calls onNavigate(screenName)
#    - Has a dark overlay; tapping outside closes it
#
#  CONNECTS TO:
#    Sidebar  ──used by──►  MainLayout.js
#    Sidebar  ──calls──►    MainLayout.handleNavigate() (via onNavigate prop)
#
#  PROPS:
#    • visible    – true/false to show/hide
#    • onClose    – close the sidebar
#    • onNavigate – function(screenName) to navigate to a screen
#
#  The menuItems array maps screen names to icons:
#    { label: 'Home',    icon: 'home',    screen: 'Home' }
#    { label: 'Profile', icon: 'person',  screen: 'Profile' }
#    { label: 'Logout',  icon: 'log-out', screen: 'Logout' }
#
#  'Logout' is NOT a real screen — MainLayout checks for it:
#    if (screenName === 'Logout') { handleLogout(); return; }


# ─── FILE 9: components/UserMenu.js ──────────────────────────────────
#
#  PURPOSE:  Small dropdown that appears at top-right when user icon is tapped.
#
#  WHAT IT DOES:
#    - Shows two options: Profile and Logout
#    - Positioned at top-right corner with position: 'absolute'
#    - Has a semi-transparent overlay; tapping outside closes it
#
#  CONNECTS TO:
#    UserMenu  ──used by──►  MainLayout.js
#    UserMenu  ──calls──►    MainLayout.handleProfile() (via onProfile prop)
#    UserMenu  ──calls──►    MainLayout.handleLogout() (via onLogout prop)
#
#  PROPS:
#    • visible   – true/false to show/hide
#    • onClose   – close the menu
#    • onProfile – function to run when "Profile" is tapped
#    • onLogout  – function to run when "Logout" is tapped


# ─── FILE 10: components/UsersModal.js ───────────────────────────────
#
#  PURPOSE:  Modal popup showing a list of users.
#
#  WHAT IT DOES:
#    - Shows a scrollable list of sample users (hardcoded data)
#    - Each user shows name + role with an avatar icon
#    - Has a close (X) button in the header
#    - Uses FlatList for efficient list rendering
#
#  CONNECTS TO:
#    UsersModal  ──used by──►  ProfileScreen.js (ONLY ProfileScreen uses it)
#
#  PROPS:
#    • visible – true/false to show/hide
#    • onClose – close the modal
#
#  WHY IT'S ONLY IN ProfileScreen:
#    Not every screen needs user management. Only ProfileScreen shows it.
#    So the state (usersModalOpen) lives in ProfileScreen, not MainLayout.


# ╔════════════════════════════════════════════════════════════════════╗
# ║  PART 4 — DATA FLOW: Route Parameters Step by Step               ║
# ╚════════════════════════════════════════════════════════════════════╝
#
#  This is the CORE midterm concept. Walk through this slowly.
#
#  STEP 1: User types "admin" and "1234" on LoginScreen
#
#  STEP 2: LoginScreen SENDS data
#     ┌─────────────────────────────────────────────────────┐
#     │  navigation.navigate('Home', {                      │
#     │    username: 'admin',                               │
#     │    email: 'admin@example.com',                      │
#     │    role: 'Administrator',                           │
#     │  });                                                │
#     └─────────────────────────────────────────────────────┘
#     The second argument { username, email, role } are the ROUTE PARAMS.
#
#  STEP 3: HomeScreen RECEIVES data
#     ┌─────────────────────────────────────────────────────┐
#     │  const HomeScreen = ({ navigation, route }) => {    │
#     │    const { username, email, role } = route.params;  │
#     │    // username = 'admin'                            │
#     │    // email = 'admin@example.com'                   │
#     │    // role = 'Administrator'                        │
#     │  };                                                 │
#     └─────────────────────────────────────────────────────┘
#     route.params holds exactly what was passed in Step 2.
#
#  STEP 4: User taps "Profile" on sidebar → MainLayout FORWARDS data
#     ┌─────────────────────────────────────────────────────┐
#     │  // Inside MainLayout.js                            │
#     │  const params = navigation.getState()               │
#     │    .routes.find(r => r.name === 'Home')?.params;    │
#     │  navigation.navigate('Profile', params);            │
#     └─────────────────────────────────────────────────────┘
#     We grab the params from HomeScreen's route and pass them along.
#
#  STEP 5: ProfileScreen RECEIVES the same data
#     ┌─────────────────────────────────────────────────────┐
#     │  const ProfileScreen = ({ navigation, route }) => { │
#     │    const { username, email, role } = route.params;  │
#     │    // Same values as HomeScreen!                    │
#     │  };                                                 │
#     └─────────────────────────────────────────────────────┘
#
#
#  SIMPLE ANALOGY FOR STUDENTS:
#  ────────────────────────────
#    Imagine passing a note in class:
#
#    Login writes the note → passes to Home → Home reads it
#                                          → Home gives the same note to Profile
#                                          → Profile reads it
#
#    The "note" is the params object: { username, email, role }


# ╔════════════════════════════════════════════════════════════════════╗
# ║  PART 5 — NAVIGATION FLOW DIAGRAM                                ║
# ╚════════════════════════════════════════════════════════════════════╝
#
#
#   ┌──────────────┐     navigate('Home',      ┌──────────────┐
#   │              │     { username, email,     │              │
#   │  LoginScreen │     role })                │  HomeScreen  │
#   │              │ ─────────────────────────► │              │
#   │  (no layout) │                            │ (MainLayout) │
#   │              │     ◄── reset to Login ──  │              │
#   └──────────────┘        (on logout)         └──────┬───────┘
#                                                      │
#                                            navigate('Profile',
#                                            params)   │
#                                                      ▼
#                                               ┌──────────────┐
#                                               │              │
#                                               │ProfileScreen │
#                                               │              │
#                                               │ (MainLayout) │
#                                               │              │
#                                               └──────────────┘
#
#   ┌─────────────── Inside MainLayout ───────────────┐
#   │                                                  │
#   │   ┌────────────────────────────────────────┐     │
#   │   │           HEADER                       │     │
#   │   │  [☰ Menu]     "Title"     [👤 User]   │     │
#   │   └────┬───────────────────────────┬───────┘     │
#   │        │                           │             │
#   │        ▼                           ▼             │
#   │   ┌─────────┐              ┌────────────┐        │
#   │   │ Sidebar │              │  UserMenu  │        │
#   │   │ • Home  │              │ • Profile  │        │
#   │   │ • Prof. │              │ • Logout   │        │
#   │   │ • Out   │              └────────────┘        │
#   │   └─────────┘                                    │
#   │                                                  │
#   │   ┌────────────────────────────────────────┐     │
#   │   │        { children }                    │     │
#   │   │     (screen content goes here)         │     │
#   │   └────────────────────────────────────────┘     │
#   │                                                  │
#   │   ┌────────────────────────────────────────┐     │
#   │   │    Logout Confirmation Modal           │     │
#   │   │    "Are you sure?" [Cancel] [Logout]   │     │
#   │   └────────────────────────────────────────┘     │
#   └──────────────────────────────────────────────────┘


# ╔════════════════════════════════════════════════════════════════════╗
# ║  PART 6 — KEY REACT / REACT NAVIGATION CONCEPTS                  ║
# ╚════════════════════════════════════════════════════════════════════╝
#
#
#  1. PROPS (Properties)
#     ─────────────────
#     Data passed FROM a parent TO a child component.
#     Example: <Header title="Home" onMenuPress={...} />
#     Header receives: { title: "Home", onMenuPress: [function] }
#
#
#  2. STATE (useState)
#     ────────────────
#     Data that can CHANGE over time inside a component.
#     Example: const [sidebarOpen, setSidebarOpen] = useState(false);
#     • sidebarOpen     = current value (starts as false)
#     • setSidebarOpen   = function to change it
#     • useState(false)  = initial value
#
#
#  3. CHILDREN
#     ────────
#     Whatever you put BETWEEN component tags becomes "children".
#     Example:
#       <MainLayout>           ← parent
#         <Text>Hello</Text>   ← this is "children"
#       </MainLayout>
#
#     Inside MainLayout: {children} renders <Text>Hello</Text>
#
#
#  4. CALLBACKS (Functions as Props)
#     ──────────────────────────────
#     A parent passes a function to a child. The child CALLS it.
#     Example:
#       MainLayout passes: onMenuPress={() => setSidebarOpen(true)}
#       Header calls:      onPress={onMenuPress}
#       → When tapped, Header runs the parent's function
#
#
#  5. NAVIGATION PROP (automatic from React Navigation)
#     ──────────────────────────────────────────────────
#     Every screen registered in AppNavigator gets { navigation } automatically.
#       • navigation.navigate('ScreenName', params)  → go to a screen
#       • navigation.goBack()                        → go back
#       • navigation.reset({ routes: [...] })        → replace entire stack
#
#
#  6. ROUTE PROP (automatic from React Navigation)
#     ────────────────────────────────────────────
#     Every screen also gets { route } automatically.
#       • route.params  → the data sent from the previous screen
#       • route.name    → the name of the current screen ('Home', etc.)
#
#
#  7. MODAL (React Native)
#     ────────────────────
#     A popup/overlay component. Shows on top of everything.
#     Used for: Sidebar, UserMenu, UsersModal, Logout Confirmation
#       • visible={true/false}  → controls show/hide
#       • transparent={true}    → see-through background
#       • animationType="fade"  → fade in animation
#
#
#  8. STACK NAVIGATOR
#     ───────────────
#     Screens are stacked like cards:
#       [Login] → navigate → [Login, Home] → navigate → [Login, Home, Profile]
#       goBack removes the top: [Login, Home]
#       reset replaces all: [Login]
#
#
#  9. SEPARATION OF CONCERNS
#     ──────────────────────
#     • screens/     → WHAT to show (pages)
#     • components/  → HOW to show (reusable parts)
#     • navigation/  → WHERE to go (routing)
#     Each folder has a clear responsibility.


# ╔════════════════════════════════════════════════════════════════════╗
# ║  PART 7 — PROPS CHEAT SHEET (Quick Reference)                    ║
# ╚════════════════════════════════════════════════════════════════════╝
#
#  ┌─────────────────────────────────────────────────────────────────┐
#  │  COMPONENT       │  RECEIVES (Props)       │  FROM             │
#  ├──────────────────┼─────────────────────────┼───────────────────┤
#  │  Header          │  title                  │  MainLayout       │
#  │                  │  onMenuPress            │  MainLayout       │
#  │                  │  onUserPress            │  MainLayout       │
#  ├──────────────────┼─────────────────────────┼───────────────────┤
#  │  Sidebar         │  visible                │  MainLayout       │
#  │                  │  onClose                │  MainLayout       │
#  │                  │  onNavigate             │  MainLayout       │
#  ├──────────────────┼─────────────────────────┼───────────────────┤
#  │  UserMenu        │  visible                │  MainLayout       │
#  │                  │  onClose                │  MainLayout       │
#  │                  │  onProfile              │  MainLayout       │
#  │                  │  onLogout               │  MainLayout       │
#  ├──────────────────┼─────────────────────────┼───────────────────┤
#  │  UsersModal      │  visible                │  ProfileScreen    │
#  │                  │  onClose                │  ProfileScreen    │
#  ├──────────────────┼─────────────────────────┼───────────────────┤
#  │  MainLayout      │  title                  │  HomeScreen /     │
#  │                  │  navigation             │  ProfileScreen    │
#  │                  │  children               │                   │
#  ├──────────────────┼─────────────────────────┼───────────────────┤
#  │  HomeScreen      │  navigation (auto)      │  Stack Navigator  │
#  │                  │  route (auto)           │  Stack Navigator  │
#  ├──────────────────┼─────────────────────────┼───────────────────┤
#  │  ProfileScreen   │  navigation (auto)      │  Stack Navigator  │
#  │                  │  route (auto)           │  Stack Navigator  │
#  ├──────────────────┼─────────────────────────┼───────────────────┤
#  │  LoginScreen     │  navigation (auto)      │  Stack Navigator  │
#  └──────────────────┴─────────────────────────┴───────────────────┘


# ╔════════════════════════════════════════════════════════════════════╗
# ║  PART 8 — COMMON STUDENT QUESTIONS (FAQ)                         ║
# ╚════════════════════════════════════════════════════════════════════╝
#
#
#  Q: "Where does the 'navigation' prop come from?"
#  A: React Navigation gives it AUTOMATICALLY to any component registered
#     as a <Stack.Screen> in AppNavigator. You don't pass it manually.
#     HomeScreen, ProfileScreen, and LoginScreen all get it for free.
#
#
#  Q: "Where does the 'route' prop come from?"
#  A: Same — React Navigation gives it automatically to every Screen.
#     route.params contains whatever data the PREVIOUS screen sent.
#
#
#  Q: "Why does MainLayout need the navigation prop?"
#  A: Because MainLayout has buttons (Sidebar, UserMenu) that need to
#     navigate to other screens. MainLayout is NOT a Screen — it's a
#     regular component — so it doesn't get navigation automatically.
#     The Screen (HomeScreen/ProfileScreen) passes it down:
#       <MainLayout navigation={navigation}>
#
#
#  Q: "Why doesn't LoginScreen use MainLayout?"
#  A: LoginScreen is a standalone page. It doesn't need the header,
#     sidebar, or user menu. Those only make sense AFTER you're logged in.
#
#
#  Q: "What's the difference between navigate() and reset()?"
#  A: navigate('Login') → ADDS Login to the stack (user can press Back)
#     reset([Login])     → REPLACES the whole stack (no Back button)
#     For logout, we use reset() so users can't go back without logging in.
#
#
#  Q: "What is {children} in MainLayout?"
#  A: It's whatever you write BETWEEN the <MainLayout> tags.
#     In HomeScreen: <MainLayout>  <View>...</View>  </MainLayout>
#     That <View>...</View> becomes {children} inside MainLayout.
#
#
#  Q: "Why are Header, Sidebar, UserMenu separate files?"
#  A: Separation of concerns. Each component does ONE thing.
#     It's easier to read, debug, and reuse. If you put everything
#     in MainLayout, it would be 400+ lines — too messy.
#
#
#  Q: "Can I add more screens?"
#  A: Yes! Three steps:
#     1. Create the file in screens/ (e.g., SettingsScreen.js)
#     2. Register it in AppNavigator: <Stack.Screen name="Settings" ... />
#     3. Add a menu item in Sidebar.js: { label: 'Settings', screen: 'Settings' }
#
#
#  Q: "How does data get from Login to Profile if they're not connected?"
#  A: It goes through HomeScreen:
#     Login → sends params → Home (stores in route.params)
#     Home  → user taps Profile → MainLayout grabs Home's params → sends to Profile
#     It's like a relay race — the data baton is passed along.


# ╔════════════════════════════════════════════════════════════════════╗
# ║  TEACHING ORDER SUGGESTION                                       ║
# ╚════════════════════════════════════════════════════════════════════╝
#
#  Recommended order to walk through the code with the class:
#
#  1. App.js            → "This is where everything starts"
#  2. AppNavigator.js   → "This is the list of all screens"
#  3. LoginScreen.js    → "This is what the user sees first"
#     → Demo typing admin/1234 → show navigate with params
#  4. HomeScreen.js     → "This is where the data arrives"
#     → Show route.params, show the cards displaying data
#  5. MainLayout.js     → "This is the shared wrapper"
#     → Explain Header, Sidebar, UserMenu defined ONCE
#  6. Header.js         → "This is the purple bar"
#  7. Sidebar.js        → "This slides in from the left"
#  8. UserMenu.js       → "This drops down from the right"
#  9. ProfileScreen.js  → "Same layout, different content"
#     → Show that it also reads route.params
#     → Demo the UsersModal
#  10. UsersModal.js    → "A modal with a list"
#
#  Then do a LIVE DEMO of the full flow:
#    Login → Home (show data) → Sidebar → Profile → Manage Users → Logout


