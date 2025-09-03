import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MediaCard } from '@/components/media-card'
import { Star } from 'lucide-react'

const relatedData = [
    {
        title: 'The Witcher 3: Wild Hunt',
        href: '/game/1',
        imageUrl: '/placeholders/trend-1.jpeg',
    },
    {
        title: 'Red Dead Redemption 2',
        href: '/game/2',
        imageUrl: '/placeholders/trend-2.jpeg',
    },
    {
        title: 'Grand Theft Auto V',
        href: '/game/3',
        imageUrl: '/placeholders/trend-3.jpeg',
    },
    {
        title: "Assassin's Creed Valhalla",
        href: '/game/4',
        imageUrl: '/placeholders/trend-4.jpeg',
    },
    {
        title: 'Fallout 4',
        href: '/game/5',
        imageUrl: '/placeholders/trend-5.jpeg',
    },
]

export default function MediaPage({
    params,
}: {
    params: { mediaType: string; id: string }
}) {
    return (
        <div className="w-full">
            <div
                className="relative h-[400px] bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url(/placeholders/cyberpunk-banner.jpeg)`,
                }}
            >
                <div className="from-background absolute inset-0 bg-gradient-to-t to-transparent" />
            </div>

            <div className="relative container -mt-24 pb-10">
                <div className="flex items-end space-x-4">
                    <div className="h-64 w-48 overflow-hidden rounded-lg shadow-lg">
                        <img
                            src="/placeholders/cyberpunk-poster.jpeg"
                            alt="Cyberpunk 2077"
                            className="h-full w-full object-cover"
                        />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold">Cyberpunk 2077</h1>
                        <div className="mt-2 flex items-center space-x-2">
                            <Badge>Action</Badge>
                            <Badge>RPG</Badge>
                            <Badge>Open World</Badge>
                            <Badge>Sci-Fi</Badge>
                        </div>
                        <div className="mt-4 flex items-center space-x-4">
                            <Button>Add Status</Button>
                            <Button variant="outline">Mark as Played</Button>
                        </div>
                    </div>
                </div>

                <Tabs defaultValue="overview" className="mt-8">
                    <TabsList>
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="reviews">Reviews</TabsTrigger>
                        <TabsTrigger value="related">Related Items</TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview" className="mt-4">
                        <div className="prose dark:prose-invert max-w-none">
                            <h2>Synopsis</h2>
                            <p>
                                Cyberpunk 2077 is an open-world,
                                action-adventure RPG set in the dystopian
                                metropolis of Night City, where players assume
                                the role of V, a mercenary outlaw going after a
                                one-of-a-kind implant that is the key to
                                immortality.
                            </p>

                            <h2>Cast & Crew</h2>
                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center space-x-2">
                                    <Avatar>
                                        <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704e" />
                                        <AvatarFallback>KR</AvatarFallback>
                                    </Avatar>
                                    <span>Keanu Reeves</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Avatar>
                                        <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704f" />
                                        <AvatarFallback>CL</AvatarFallback>
                                    </Avatar>
                                    <span>Cherami Leigh</span>
                                </div>
                            </div>
                        </div>
                    </TabsContent>
                    <TabsContent value="reviews" className="mt-4">
                        <div className="space-y-6">
                            <Card>
                                <CardContent className="p-6">
                                    <div className="flex items-start space-x-4">
                                        <Avatar>
                                            <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704a" />
                                            <AvatarFallback>AT</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <p className="font-semibold">
                                                    Alex Turner
                                                </p>
                                                <p className="text-muted-foreground text-sm">
                                                    2 months ago
                                                </p>
                                            </div>
                                            <div className="mt-1 flex items-center">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className="fill-primary text-primary h-4 w-4"
                                                    />
                                                ))}
                                            </div>
                                            <p className="mt-2 text-sm">
                                                Cyberpunk 2077 is a masterpiece
                                                of storytelling and
                                                world-building. The characters
                                                are compelling, the quests are
                                                engaging, and the city itself is
                                                a character. Highly recommended!
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-6">
                                    <div className="flex items-start space-x-4">
                                        <Avatar>
                                            <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704b" />
                                            <AvatarFallback>SC</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <p className="font-semibold">
                                                    Sophia Clark
                                                </p>
                                                <p className="text-muted-foreground text-sm">
                                                    3 months ago
                                                </p>
                                            </div>
                                            <div className="mt-1 flex items-center">
                                                {[...Array(4)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className="fill-primary text-primary h-4 w-4"
                                                    />
                                                ))}
                                                <Star className="text-muted-foreground h-4 w-4" />
                                            </div>
                                            <p className="mt-2 text-sm">
                                                The game has a few technical
                                                issues, but the story and
                                                gameplay are top-notch. The
                                                world is immersive, and the
                                                choices you make have a real
                                                impact. A must-play for RPG
                                                fans.
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                    <TabsContent value="related" className="mt-4">
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
                            {relatedData.map((media) => (
                                <MediaCard key={media.href} {...media} />
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
