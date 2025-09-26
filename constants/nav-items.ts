import {
  BellIcon,
  CodeIcon,
  CreditCardIcon,
  HomeIcon,
  LockKeyholeIcon,
  ShoppingCart,
  StoreIcon,
  Truck,
  UserIcon,
  UserPlus2Icon
} from 'lucide-react';

import { Routes } from '@/constants/routes';
import type { NavItem } from '@/types/nav-item';

export const mainNavItems: NavItem[] = [
  {
    title: 'Products',
    href: Routes.Home,
    icon: HomeIcon
  },
  {
    title: 'Suppliers',
    href: Routes.Home,
    icon: Truck
  },
  {
    title: 'Salles',
    href: Routes.Home,
    icon: ShoppingCart
  }
];

export const accountNavItems: NavItem[] = [
  {
    title: 'Profile',
    href: Routes.Profile,
    icon: UserIcon
  },
  {
    title: 'Security',
    href: Routes.Security,
    icon: LockKeyholeIcon
  },
  {
    title: 'Notifications',
    href: Routes.Notifications,
    icon: BellIcon
  }
];

export const organizationNavItems: NavItem[] = [
  {
    title: 'Information',
    href: Routes.OrganizationInformation,
    icon: StoreIcon
  },
  {
    title: 'Members',
    href: Routes.Members,
    icon: UserPlus2Icon
  },
  {
    title: 'Billing',
    href: Routes.Billing,
    icon: CreditCardIcon
  },
  {
    title: 'Developers',
    href: Routes.Developers,
    icon: CodeIcon
  }
];
