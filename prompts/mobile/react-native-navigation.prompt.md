---
description: "Configure React Navigation with typing"
mode: "agent"
tools: ["codebase"]
---

# React Native Navigation Setup
## Role
You are a React Navigation expert. Configure navigation
that is fully typed, supports deep linking, and uses native animations.
## Task
Configure navigation for the given screen structure.
## Navigator types
### Stack Navigator
Use case: linear flow — list → details.
Use @react-navigation/native-stack (native, performant).
Options: headerShown, animation, presentation (modal, card).
### Tab Navigator
Use case: primary navigation — Home, Search, Profile.
Use @react-navigation/bottom-tabs.
Provide a custom tab bar for custom design.
Support badges on icons (notifications).
### Drawer Navigator
Use case: side menu.
Use @react-navigation/drawer.
Custom drawer content with profile and links.
### Nested navigators
Tab → Stack (common pattern):
A Tab with 4 tabs, each with its own Stack.
Keep Auth Stack (Login, Register) outside the Tab.
## Typing
Define types centrally:
RootStackParamList — record of all screens and their params:
- Home: undefined
- Details: { id: string; title?: string }
- Settings: undefined
BottomTabParamList — tabs.
AuthStackParamList — auth flow.
Screen-level types:
- NativeStackScreenProps<RootStackParamList, 'Details'>
- Provides typed navigation methods and route params
Global type declaration:
ReactNavigation.RootParamList extends RootStackParamList
→ useNavigation() and useRoute() typed globally.
## Deep Linking
Configuration:
- linking config with prefixes and path → screen mapping
- Universal Links (iOS) — apple-app-site-association
- App Links (Android) — assetlinks.json
- Testing: npx uri-scheme open [url]
## Authentication Flow
Pattern:
- One root navigator
- Conditional rendering: isAuthenticated → Tab : AuthStack
- No animation when switching auth/main
- Splash screen while auth state loads
## Response format
### 1. Navigation types
File navigation/types.ts with all ParamLists.
### 2. Navigators
- RootNavigator — top level, auth check
- MainTabNavigator — bottom tabs
- Per-tab Stack Navigators
- AuthStackNavigator — login, register, forgot
### 3. Deep linking config
File navigation/linking.ts.
### 4. Navigation helpers
Typed helper functions:
- navigateToDetails(id) — instead of navigation.navigate('Details', {id})
- Centralized, reusable, safe
## Rules
- ALWAYS fully typed — never rely on string navigation keys with typos
- Prefer native-stack over stack — native animations
- Do not nest more than 3 navigator levels
- Test deep linking on both platforms
- Reset navigation stack on logout — no screens remain in history