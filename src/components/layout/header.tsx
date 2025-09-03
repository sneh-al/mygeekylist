import Link from 'next/link'
import { Bell, Search } from 'lucide-react'

import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { siteConfig } from '@/config/site'
import GoogleAuth from '../ui/GoogleAuth'

export function SiteHeader() {
    return (
        <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
            <div className="container m-auto flex h-14 items-center">
                <div className="mr-4 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <span className="hidden font-bold sm:inline-block">
                            MyGeekyList
                        </span>
                    </Link>
                    <NavigationMenu>
                        <NavigationMenuList>
                            {siteConfig.navItems.map((item) => (
                                <NavigationMenuItem key={item.href}>
                                    <Link
                                        href={item.href}
                                        passHref
                                    >
                                        {/* <NavigationMenuLink
                                            className={navigationMenuTriggerStyle()}
                                        > */}
                                            {item.label}
                                        {/* </NavigationMenuLink> */}
                                    </Link>
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                        <div className="relative">
                            <Search className="text-muted-foreground absolute top-2.5 left-2.5 h-4 w-4" />
                            <Input
                                type="search"
                                placeholder="Search..."
                                className="bg-background w-full rounded-lg pl-8 md:w-[200px] lg:w-[320px]"
                            />
                        </div>
                    </div>
                    <nav className="flex items-center space-x-2">
                        {/* <Button variant="ghost" size="icon">
                            <Bell className="h-4 w-4" />
                        </Button>
                        <Avatar className="h-8 w-8">
                            <AvatarImage
                                src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                                alt="User"
                            />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar> */}
                        <GoogleAuth />
                    </nav>
                </div>
            </div>
        </header>
    )
}
