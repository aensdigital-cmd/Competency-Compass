
'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cva, type VariantProps } from 'class-variance-authority';
import { ChevronRight, ChevronsLeft, ChevronsRight, MoreHorizontal } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button, type ButtonProps } from '@/components/ui/button';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';


// Main Sidebar Container
// -----------------------------------------------------------------------------

type SidebarContextValue = {
  isCollapsed: boolean;
  isMobile: boolean;
  toggleSidebar: () => void;
  closeSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

const useSidebar = () => {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};

const SidebarProvider = ({ children }: { children: React.ReactNode }) => {
    const isMobile = useIsMobile();
    const [isCollapsed, setIsCollapsed] = React.useState(isMobile);
  
    React.useEffect(() => {
      setIsCollapsed(isMobile);
    }, [isMobile]);
  
    const toggleSidebar = () => {
      setIsCollapsed((prev) => !prev);
    };
  
    const closeSidebar = () => {
      if (isMobile) {
        setIsCollapsed(true);
      }
    };
  
    return (
      <SidebarContext.Provider
        value={{ isCollapsed, isMobile, toggleSidebar, closeSidebar }}
      >
        {children}
      </SidebarContext.Provider>
    );
  };
  

const sidebarVariants = cva('group peer transition-all duration-200', {
  variants: {
    variant: {
      sidebar: 'bg-transparent text-sidebar-foreground',
      classic:
        'border-r border-border bg-card text-card-foreground [--sidebar-width:260px] [--sidebar-collapsed-width:72px]',
    },
    isCollapsed: {
      true: 'w-[--sidebar-collapsed-width]',
      false: 'w-[--sidebar-width]',
    },
  },
  defaultVariants: {
    variant: 'classic',
    isCollapsed: false,
  },
});

interface SidebarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof sidebarVariants> {
  as?: React.ElementType;
}

const Sidebar = React.forwardRef<HTMLDivElement, SidebarProps>(
    ({ as: Comp = 'div', className, variant, ...props }, ref) => {
      const { isCollapsed } = useSidebar();
      return (
        <Comp
          ref={ref}
          className={cn(sidebarVariants({ variant, isCollapsed }), className)}
          {...props}
        />
      );
    }
  );
Sidebar.displayName = 'Sidebar';

const SidebarTrigger = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...props }, ref) => {
    const { isCollapsed, toggleSidebar } = useSidebar();
    return (
      <Button
        ref={ref}
        variant="ghost"
        size="icon"
        className={cn('rounded-full', className)}
        onClick={toggleSidebar}
        {...props}
      >
        {isCollapsed ? <ChevronsRight /> : <ChevronsLeft />}
      </Button>
    );
  }
);
SidebarTrigger.displayName = 'SidebarTrigger';

// Sidebar Header
// -----------------------------------------------------------------------------

const sidebarHeaderVariants = cva('flex items-center', {
  variants: {
    size: {
      default: 'h-16 p-4',
      sm: 'h-14 p-3',
      lg: 'h-20 p-6',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

interface SidebarHeaderProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof sidebarHeaderVariants> {}

const SidebarHeader = React.forwardRef<HTMLDivElement, SidebarHeaderProps>(
  ({ className, size, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(sidebarHeaderVariants({ size }), className)}
      {...props}
    />
  )
);
SidebarHeader.displayName = 'SidebarHeader';

const sidebarHeaderTitleVariants = cva(
  'whitespace-nowrap text-lg font-semibold tracking-tight transition-opacity duration-200 group-data-[collapsed=true]:opacity-0',
  {
    variants: {
      isLogo: {
        true: 'flex items-center gap-2',
      },
    },
  }
);

interface SidebarHeaderTitleProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof sidebarHeaderTitleVariants> {}

const SidebarHeaderTitle = React.forwardRef<
  HTMLDivElement,
  SidebarHeaderTitleProps
>(({ className, isLogo, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(sidebarHeaderTitleVariants({ isLogo }), className)}
    {...props}
  />
));
SidebarHeaderTitle.displayName = 'SidebarHeaderTitle';

// Sidebar Content
// -----------------------------------------------------------------------------

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="content"
      className={cn('flex min-h-0 flex-1 flex-col', className)}
      {...props}
    />
  );
});
SidebarContent.displayName = 'SidebarContent';

// Sidebar Menu
// -----------------------------------------------------------------------------

const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-sidebar="menu"
    className={cn('flex w-full flex-col gap-1 px-4', className)}
    {...props}
  />
));
SidebarMenu.displayName = 'SidebarMenu';

const SidebarMenuItem = React.forwardRef<
  HTMLLIElement,
  React.LiHTMLAttributes<HTMLLIElement>
>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    data-sidebar="menu-item"
    className={cn('group/menu-item', className)}
    {...props}
  />
));
SidebarMenuItem.displayName = 'SidebarMenuItem';

// Sidebar Menu Button
// -----------------------------------------------------------------------------

const sidebarMenuButtonVariants = cva(
  'peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      size: {
        default: 'h-10',
        sm: 'h-9',
        lg: 'h-11',
      },
      active: {
        true: 'bg-primary text-primary-foreground',
        false:
          'bg-transparent text-sidebar-foreground hover:bg-muted/50 hover:text-foreground',
      },
    },
    defaultVariants: {
      size: 'default',
      active: false,
    },
  }
);

interface SidebarMenuButtonProps
  extends ButtonProps,
    VariantProps<typeof sidebarMenuButtonVariants> {
  as?: React.ElementType;
  href?: string;
  tooltip?: React.ReactNode;
}

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuButtonProps
>(
  (
    { as, asChild, className, href, isActive, size = 'default', tooltip, ...props },
    ref
  ) => {
    const { isCollapsed } = useSidebar();
    const Comp = asChild ? Slot : as || (href ? Link : 'button');

    const button = (
        <Comp
          ref={ref}
          data-sidebar="menu-button"
          data-size={size}
          data-active={isActive}
          className={cn(
            sidebarMenuButtonVariants({ size, active: isActive }),
            'justify-start',
            className
          )}
          {...(href && { href: href })}
          {...props}
        />
    );

    if (tooltip && isCollapsed) {
      return (
        <TooltipProvider delayDuration={0}>
            <Tooltip>
            <TooltipTrigger asChild>{button}</TooltipTrigger>
            <TooltipContent side="right">
                <p>{tooltip}</p>
            </TooltipContent>
            </Tooltip>
        </TooltipProvider>
      );
    }
    return button;
  }
);
SidebarMenuButton.displayName = 'SidebarMenuButton';

// Sidebar Menu Sub
// -----------------------------------------------------------------------------

const SidebarMenuSub = Collapsible;

const SidebarMenuSubTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof SidebarMenuButton>
>(({ children, ...props }, ref) => {
  return (
    <CollapsibleTrigger asChild>
      <SidebarMenuButton ref={ref} {...props}>
          {children}
        <ChevronRight className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90" />
      </SidebarMenuButton>
    </CollapsibleTrigger>
  );
});
SidebarMenuSubTrigger.displayName = 'SidebarMenuSubTrigger';

const SidebarMenuSubButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuButtonProps
>(({ className, ...props }, ref) => {
  return (
    <SidebarMenuButton
      ref={ref}
      className={cn('justify-between', className)}
      {...props}
    />
  );
});
SidebarMenuSubButton.displayName = 'SidebarMenuSubButton';

const SidebarMenuSubContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof CollapsibleContent>
>(({ className, ...props }, ref) => {
  return (
    <CollapsibleContent
      ref={ref}
      className={cn('relative ml-5 py-1 pl-5', className)}
      {...props}
    >
      <div className="absolute left-0 top-0 h-full w-px bg-border" />
    </CollapsibleContent>
  );
});
SidebarMenuSubContent.displayName = 'SidebarMenuSubContent';

// Sidebar Footer
// -----------------------------------------------------------------------------

const sidebarFooterVariants = cva('flex items-center gap-2', {
  variants: {
    size: {
      default: 'h-16 p-4',
      sm: 'h-14 p-3',
      lg: 'h-20 p-6',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

interface SidebarFooterProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof sidebarFooterVariants> {}

const SidebarFooter = React.forwardRef<HTMLDivElement, SidebarFooterProps>(
  ({ className, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('mt-auto border-t border-border', className)}
      >
        <div className={cn(sidebarFooterVariants({ size }))} {...props} />
      </div>
    );
  }
);
SidebarFooter.displayName = 'SidebarFooter';

// Dropdown Menu for Collapsed State
// -----------------------------------------------------------------------------

const SidebarMenuDropdown = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-10 w-10">
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuItem>Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
SidebarMenuDropdown.displayName = 'SidebarMenuDropdown';

export {
  Sidebar,
  SidebarProvider,
  useSidebar,
  SidebarTrigger,
  SidebarHeader,
  SidebarHeaderTitle,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubTrigger,
  SidebarMenuSubContent,
  SidebarFooter,
  SidebarMenuDropdown,
};

