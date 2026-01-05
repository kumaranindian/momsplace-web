import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, Heart, Users, Palette, Music, BookOpen, Gamepad2, Star } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Gallery | Mom's Place Pre-Playschool - See Our Facilities & Activities",
  description: "Explore our beautiful facilities, classrooms, play areas, and see children engaged in various learning activities at Mom's Place Pre-Playschool in Pallikaranai, Chennai.",
  keywords: "preschool gallery Chennai, school facilities Pallikaranai, classroom photos, play area, learning activities",
}

export default function Gallery() {
  const galleryCategories = [
    {
      title: "School Facilities",
      description: "Our beautiful and safe learning environment",
      icon: BookOpen,
      color: "pink",
      images: [
        { 
          id: 1, 
          alt: "Mom's Place Pre Playschool - Main entrance and reception area",
          src: "https://content.jdmagicbox.com/comp/chennai/d8/044pxx44.xx44.200702075656.x4d8/catalogue/mom-s-place-pre-playschool-pallikaranai-chennai-playgroups-sdq7ivsbdr.jpg?w=1200&q=75"
        },
        { 
          id: 2, 
          alt: "Mom's Place Pre Playschool - Bright and colorful classroom setup",
          src: "https://content.jdmagicbox.com/v2/comp/chennai/d8/044pxx44.xx44.200702075656.x4d8/catalogue/mom-s-place-pre-playschool-pallikaranai-chennai-playgroups-smn6t4om8e.jpg?w=1200&q=75"
        },
        { 
          id: 3, 
          alt: "Mom's Place Pre Playschool - Learning materials and educational toys",
          src: "https://content.jdmagicbox.com/v2/comp/chennai/d8/044pxx44.xx44.200702075656.x4d8/catalogue/mom-s-place-pre-playschool-pallikaranai-chennai-playgroups-zv52xzzfoi.jpg?w=1200&q=75"
        }
      ]
    },
    {
      title: "Learning Environment",
      description: "Montessori-based learning spaces designed for young minds",
      icon: Gamepad2,
      color: "purple",
      images: [
        { 
          id: 4, 
          alt: "Mom's Place Pre Playschool - Interactive learning corner with educational materials",
          src: "https://content.jdmagicbox.com/v2/comp/chennai/d8/044pxx44.xx44.200702075656.x4d8/catalogue/mom-s-place-pre-playschool-pallikaranai-chennai-playgroups-02qpssqdhc.jpg?w=1200&q=75"
        },
        { 
          id: 5, 
          alt: "Mom's Place Pre Playschool - Creative activity area with art supplies",
          src: "https://content.jdmagicbox.com/v2/comp/chennai/d8/044pxx44.xx44.200702075656.x4d8/catalogue/mom-s-place-pre-playschool-pallikaranai-chennai-playgroups-qqjcsa7p1v.jpg?w=1200&q=75"
        },
        { 
          id: 6, 
          alt: "Mom's Place Pre Playschool - Reading and story time area",
          src: "https://content.jdmagicbox.com/v2/comp/chennai/d8/044pxx44.xx44.200702075656.x4d8/catalogue/mom-s-place-pre-playschool-pallikaranai-chennai-playgroups-npnbs9ef6k.jpg?w=1200&q=75"
        }
      ]
    },
    {
      title: "Activities & Programs",
      description: "Children engaged in various learning and creative activities",
      icon: Palette,
      color: "indigo",
      images: [
        { 
          id: 7, 
          alt: "Mom's Place Pre Playschool - Children participating in group activities",
          src: "https://content.jdmagicbox.com/v2/comp/chennai/d8/044pxx44.xx44.200702075656.x4d8/catalogue/mom-s-place-pre-playschool-pallikaranai-chennai-playgroups-xg4cd35ayx.jpg?w=1200&q=75"
        },
        { 
          id: 8, 
          alt: "Mom's Place Pre Playschool - Arts and crafts session in progress",
          src: "https://content.jdmagicbox.com/comp/chennai/d8/044pxx44.xx44.200702075656.x4d8/catalogue/mom-s-place-pre-playschool-pallikaranai-chennai-playgroups-sdq7ivsbdr.jpg?w=1200&q=75"
        }
      ]
    }
  ]

  const getColorClasses = (color: string) => {
    const colorMap = {
      pink: "from-pink-50 to-pink-100 text-pink-700 bg-pink-100",
      purple: "from-purple-50 to-purple-100 text-purple-700 bg-purple-100",
      indigo: "from-indigo-50 to-indigo-100 text-indigo-700 bg-indigo-100",
      green: "from-green-50 to-green-100 text-green-700 bg-green-100"
    }
    return colorMap[color as keyof typeof colorMap] || colorMap.pink
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Gallery
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Take a virtual tour of our beautiful facilities and see children learning, playing, and growing in our nurturing environment
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {galleryCategories.map((category, index) => {
            const Icon = category.icon
            const colorClasses = getColorClasses(category.color)
            
            return (
              <div key={category.title} className={`mb-20 ${index !== galleryCategories.length - 1 ? 'border-b border-gray-200 pb-20' : ''}`}>
                <div className="text-center mb-12">
                  <div className={`w-16 h-16 ${colorClasses.split(' ')[2]} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`w-8 h-8 ${colorClasses.split(' ')[1]}`} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {category.title}
                  </h2>
                  <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    {category.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.images.map((image) => (
                    <Card key={image.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden group">
                      <CardContent className="p-0">
                        <div className="relative h-64 overflow-hidden">
                          <img 
                            src={image.src} 
                            alt={image.alt}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                            <Button 
                              variant="secondary" 
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              View Full Size
                            </Button>
                          </div>
                        </div>
                        <div className="p-4">
                          <p className="text-sm text-gray-600 font-medium">
                            {image.alt}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Makes Our Facilities Special
            </h2>
            <p className="text-xl text-gray-600">
              Every corner of our school is designed with children's safety, comfort, and learning in mind
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Child-Safe Design</h3>
                <p className="text-gray-600">
                  All furniture and equipment are designed with rounded edges, non-toxic materials, and child-appropriate heights
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Learning Zones</h3>
                <p className="text-gray-600">
                  Dedicated areas for different activities including reading, arts, science exploration, and quiet reflection
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Open Spaces</h3>
                <p className="text-gray-600">
                  Bright, airy classrooms and play areas that promote movement, collaboration, and natural learning
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-12">
            <Camera className="w-16 h-16 text-pink-600 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              See More in Person
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Pictures can only show so much. Schedule a visit to experience our warm, welcoming environment firsthand and see why children love learning here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-pink-600 hover:bg-pink-700 text-lg px-8 py-3">
                Schedule a Tour
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                Request More Photos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Visit Our Beautiful Campus?
          </h2>
          <p className="text-xl text-pink-100 mb-8">
            Come see where your child will learn, play, and grow in a safe and nurturing environment
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Book a Visit
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3 text-white border-white hover:bg-white hover:text-pink-600">
              Call: +91 98765 43210
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
