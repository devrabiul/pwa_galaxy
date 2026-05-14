import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { AuthLayout } from '@/components/layout/AuthLayout'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { PublicRoute } from './PublicRoute'
import { PrivateRoute } from './PrivateRoute'
import { Loader } from '@/components/ui/Loader'

const LandingPage        = lazy(() => import('@/pages/LandingPage'))
const LoginPage          = lazy(() => import('@/pages/LoginPage'))
const RegisterPage       = lazy(() => import('@/pages/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('@/pages/ForgotPasswordPage'))
const ResetPasswordPage  = lazy(() => import('@/pages/ResetPasswordPage'))
const DashboardPage      = lazy(() => import('@/pages/DashboardPage'))
const WalletPage         = lazy(() => import('@/pages/WalletPage'))
const CartPage           = lazy(() => import('@/pages/CartPage'))
const OrdersPage         = lazy(() => import('@/pages/OrdersPage'))
const ProfilePage        = lazy(() => import('@/pages/ProfilePage'))
const ProfileUpdatePage  = lazy(() => import('@/pages/ProfileUpdatePage'))
const ChangePasswordPage = lazy(() => import('@/pages/ChangePasswordPage'))
const SearchPage         = lazy(() => import('@/pages/SearchPage'))
const NotificationsPage  = lazy(() => import('@/pages/NotificationsPage'))
const SettingsPage       = lazy(() => import('@/pages/SettingsPage'))
const HelpPage           = lazy(() => import('@/pages/HelpPage'))
const FAQPage            = lazy(() => import('@/pages/FAQPage'))
const TicketsPage        = lazy(() => import('@/pages/TicketsPage'))
const TicketDetailsPage  = lazy(() => import('@/pages/TicketDetailsPage'))
const AboutPage          = lazy(() => import('@/pages/AboutPage'))
const ContactPage        = lazy(() => import('@/pages/ContactPage'))
const PrivacyPolicyPage  = lazy(() => import('@/pages/PrivacyPolicyPage'))
const TermsPage          = lazy(() => import('@/pages/TermsPage'))
const NotFoundPage       = lazy(() => import('@/pages/NotFoundPage'))

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center">
      <Loader size="md" />
    </div>
  )
}

function lazy$(Component: React.ComponentType) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  )
}

export const router = createBrowserRouter([
  { path: '/', element: lazy$(LandingPage) },
  {
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: '/login',           element: lazy$(LoginPage)          },
          { path: '/register',        element: lazy$(RegisterPage)       },
          { path: '/forgot-password', element: lazy$(ForgotPasswordPage) },
          { path: '/reset-password',  element: lazy$(ResetPasswordPage)  },
        ],
      },
    ],
  },
  {
    element: <PrivateRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: '/dashboard', element: lazy$(DashboardPage) },
          { path: '/wallet',    element: lazy$(WalletPage)    },
          { path: '/cart',      element: lazy$(CartPage)      },
          { path: '/orders',    element: lazy$(OrdersPage)    },
          { path: '/profile',   element: lazy$(ProfilePage)   },
          { path: '/profile/edit',    element: lazy$(ProfileUpdatePage)  },
          { path: '/change-password', element: lazy$(ChangePasswordPage) },
          { path: '/search',        element: lazy$(SearchPage)        },
          { path: '/notifications', element: lazy$(NotificationsPage) },
          { path: '/settings',      element: lazy$(SettingsPage)      },
          { path: '/help',          element: lazy$(HelpPage)          },
          { path: '/faq',           element: lazy$(FAQPage)           },
          { path: '/tickets',       element: lazy$(TicketsPage)       },
          { path: '/tickets/:id',   element: lazy$(TicketDetailsPage) },
          { path: '/about',         element: lazy$(AboutPage)         },
          { path: '/contact',       element: lazy$(ContactPage)       },
          { path: '/privacy',       element: lazy$(PrivacyPolicyPage) },
          { path: '/terms',         element: lazy$(TermsPage)         },
        ],
      },
    ],
  },
  { path: '*', element: lazy$(NotFoundPage) },
])
