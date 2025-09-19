

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  CircleUser,
  Menu,
  Search,
  BookCopy,
  Users,
  ChevronDown,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';

export default function Header() {
  const pathname = usePathname();
  const showCompetencyMenus = pathname.startsWith('/competencies') || pathname.startsWith('/settings') || pathname === '/ai-suggestions';

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="#"
              className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
            >
              <BookCopy className="h-5 w-5 transition-all group-hover:scale-110" />
              <span className="sr-only">Competency Compass</span>
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
            >
              <Users className="h-5 w-5" />
              Dashboard
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
      
      {showCompetencyMenus && (
        <NavigationMenu className="hidden sm:flex">
          <NavigationMenuList>
              {/* Settings Dropdown */}
              <NavigationMenuItem>
                  <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="gap-1">
                          Settings <ChevronDown className="h-4 w-4" />
                      </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                      <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                          <span>Competency</span>
                          </DropdownMenuSubTrigger>
                          <DropdownMenuPortal>
                          <DropdownMenuSubContent>
                              <DropdownMenuItem asChild>
                              <Link href="/settings/competency">Competency List</Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                              <Link href="/settings/competency-category">Competency Category</Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                              <Link href="/competencies">Competency Model</Link>
                              </DropdownMenuItem>
                          </DropdownMenuSubContent>
                          </DropdownMenuPortal>
                      </DropdownMenuSub>
                      <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                          <span>Job Competency</span>
                          </DropdownMenuSubTrigger>
                          <DropdownMenuPortal>
                          <DropdownMenuSubContent>
                              <DropdownMenuItem asChild>
                              <Link href="/settings/job-title">Job Title</Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                              <Link href="/settings/job-role">Job Role</Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                              <Link href="/settings/job-family">Job Family</Link>
                              </DropdownMenuItem>
                          </DropdownMenuSubContent>
                          </DropdownMenuPortal>
                      </DropdownMenuSub>
                      <DropdownMenuItem asChild><Link href="/ai-suggestions">AI Suggestions</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link href="/competencies">Parameter</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link href="/competencies">Position</Link></DropdownMenuItem>
                      </DropdownMenuContent>
                  </DropdownMenu>
              </NavigationMenuItem>
              {/* Competency Dropdown */}
              <NavigationMenuItem>
                  <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="gap-1">
                          Competency <ChevronDown className="h-4 w-4" />
                      </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                          <DropdownMenuItem asChild>
                              <Link href="/competencies">Competency Detail</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                              <Link href="/competencies">Assessment</Link>
                          </DropdownMenuItem>
                      </DropdownMenuContent>
                  </DropdownMenu>
              </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )}

      <div className="relative ml-auto flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search..."
          className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]"
        />
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" size="icon" className="rounded-full">
            <CircleUser className="h-5 w-5" />
            <span className="sr-only">Toggle user menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Support</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/login">Logout</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
