import GoogleOAuthFailure from "@/page/auth/GoogleOAuthFailure";
import SignIn from "@/page/auth/Sign-in";
import SignUp from "@/page/auth/Sign-up";
import SignUpWithOTP from "@/page/auth/Sign-up-with-otp";
import VerifyOTP from "@/page/auth/VerifyOTP";
import WorkspaceDashboard from "@/page/workspace/Dashboard";
import Members from "@/page/workspace/Members";
import ProjectDetails from "@/page/workspace/ProjectDetails";
import Settings from "@/page/workspace/Settings";
import Tasks from "@/page/workspace/Tasks";
import Profile from "@/page/profile/Profile";
import { AUTH_ROUTES, BASE_ROUTE, PROTECTED_ROUTES, LEGAL_ROUTES } from "./routePaths";
import InviteUser from "@/page/invite/InviteUser";
import TestSplash from "@/page/test/TestSplash";
import TermsOfService from "@/page/legal/TermsOfService";
import PrivacyPolicy from "@/page/legal/PrivacyPolicy";
import About from "@/page/legal/About";

export const authenticationRoutePaths = [
  { path: AUTH_ROUTES.SIGN_IN, element: <SignIn /> },
  { path: AUTH_ROUTES.SIGN_UP, element: <SignUp /> },
  { path: AUTH_ROUTES.SIGN_UP_WITH_OTP, element: <SignUpWithOTP /> },
  { path: AUTH_ROUTES.VERIFY_OTP, element: <VerifyOTP /> },
  { path: AUTH_ROUTES.GOOGLE_OAUTH_CALLBACK, element: <GoogleOAuthFailure /> },
];

export const protectedRoutePaths = [
  { path: PROTECTED_ROUTES.WORKSPACE, element: <WorkspaceDashboard /> },
  { path: PROTECTED_ROUTES.TASKS, element: <Tasks /> },
  { path: PROTECTED_ROUTES.MEMBERS, element: <Members /> },
  { path: PROTECTED_ROUTES.SETTINGS, element: <Settings /> },
  { path: PROTECTED_ROUTES.PROJECT_DETAILS, element: <ProjectDetails /> },
  { path: PROTECTED_ROUTES.PROFILE, element: <Profile /> },
];

export const baseRoutePaths = [
  { path: BASE_ROUTE.INVITE_URL, element: <InviteUser /> },
  { path: "/test-splash", element: <TestSplash /> },
  { path: LEGAL_ROUTES.TERMS_OF_SERVICE, element: <TermsOfService /> },
  { path: LEGAL_ROUTES.PRIVACY_POLICY, element: <PrivacyPolicy /> },
  { path: LEGAL_ROUTES.ABOUT, element: <About /> },
];
