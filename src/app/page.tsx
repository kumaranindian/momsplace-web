import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, Users, Award, Heart, Clock, Shield, BookOpen, Palette, Music, Gamepad2 } from "lucide-react"
import Link from "next/link"
import Testimonials from "@/components/Testimonials"
import AnimatedBackground from "@/components/AnimatedBackground"
import PlayfulIcon from "@/components/PlayfulIcons"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 py-20 overflow-hidden">
        <AnimatedBackground />
        <div className="absolute inset-0 bg-white/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Where Little
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600"> Dreams </span>
                Take Flight
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Nurturing young minds with love, care, and quality Montessori education in Pallikaranai, Chennai. 
                Creating a foundation for lifelong learning and growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-pink-600 hover:bg-pink-700 text-lg px-8 py-3">
                  Schedule a Visit
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                  Learn More
                </Button>
              </div>
              <div className="flex items-center justify-center lg:justify-start mt-8 space-x-6">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-gray-600 font-medium">4.9/5 Rating</span>
                </div>
                <div className="text-gray-600">
                  <span className="font-bold text-pink-600">78+</span> Happy Families
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300 hover:shadow-3xl">
                <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-6 h-96 flex items-center justify-center relative overflow-hidden">
                  {/* Playful decorative elements */}
                  <div className="absolute top-4 left-4 animate-bounce">
                    <PlayfulIcon type="blocks" size={32} className="text-pink-400" />
                  </div>
                  <div className="absolute top-4 right-4 animate-pulse">
                    <PlayfulIcon type="balloon" size={28} className="text-purple-400" />
                  </div>
                  <div className="absolute bottom-4 left-6 animate-bounce" style={{animationDelay: '0.5s'}}>
                    <PlayfulIcon type="crayon" size={24} className="text-yellow-400" />
                  </div>
                  <div className="absolute bottom-4 right-6 animate-pulse" style={{animationDelay: '1s'}}>
                    <PlayfulIcon type="toy" size={30} className="text-green-400" />
                  </div>
                  
                  <div className="text-center z-10">
                    <div className="w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse shadow-lg">
                      <Heart className="w-16 h-16 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Loving Environment</h3>
                    <p className="text-gray-600">Where every child feels safe, loved, and valued</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Mom's Place?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide a nurturing environment where children develop confidence, creativity, and a love for learning
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
                  <PlayfulIcon type="book" size={32} className="text-pink-600" />
                </div>
                <CardTitle className="text-xl">Professional Teachers</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Caring, well-organized teachers who provide individual attention based on each child's interests and needs
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
                  <PlayfulIcon type="puzzle" size={32} className="text-purple-600" />
                </div>
                <CardTitle className="text-xl">Montessori Method</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Proven educational approach that encourages self-directed learning and hands-on exploration
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
                  <PlayfulIcon type="art" size={32} className="text-indigo-600" />
                </div>
                <CardTitle className="text-xl">Creative Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Dancing, coloring, crafting, and other engaging activities that children love and learn from
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
                  <PlayfulIcon type="toy" size={32} className="text-green-600" />
                </div>
                <CardTitle className="text-xl">Safe Environment</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Secure, clean, and child-friendly facilities designed with safety as our top priority
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <CardTitle className="text-xl">Flexible Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Daycare services and flexible timing to accommodate working parents' schedules
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce">
                  <PlayfulIcon type="balloon" size={32} className="text-red-600" />
                </div>
                <CardTitle className="text-xl">Proven Results</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  4.9/5 rating with 78+ positive reviews from satisfied parents and families
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Programs
            </h2>
            <p className="text-xl text-gray-600">
              Age-appropriate programs designed to nurture every stage of your child's development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-pink-50 to-pink-100 group relative overflow-hidden">
              <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <PlayfulIcon type="blocks" size={48} className="text-pink-300" />
              </div>
              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center group-hover:animate-bounce">
                    <PlayfulIcon type="toy" size={24} className="text-pink-700" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-pink-700">Nursery</CardTitle>
                    <CardDescription className="text-lg font-medium text-pink-600">Ages 1.5 - 2.5 years</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="crayon" size={16} className="text-pink-500" />
                    <span>Sensory exploration activities</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="toy" size={16} className="text-pink-500" />
                    <span>Basic social skills development</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="music" size={16} className="text-pink-500" />
                    <span>Music and movement</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="balloon" size={16} className="text-pink-500" />
                    <span>Safe play environment</span>
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-pink-600 hover:bg-pink-700 transform hover:scale-105 transition-all duration-200">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-purple-50 to-purple-100 group relative overflow-hidden">
              <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <PlayfulIcon type="art" size={48} className="text-purple-300" />
              </div>
              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center group-hover:animate-bounce">
                    <PlayfulIcon type="crayon" size={24} className="text-purple-700" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-purple-700">Pre-KG</CardTitle>
                    <CardDescription className="text-lg font-medium text-purple-600">Ages 2.5 - 3.5 years</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="book" size={16} className="text-purple-500" />
                    <span>Language development</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="art" size={16} className="text-purple-500" />
                    <span>Creative arts and crafts</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="blocks" size={16} className="text-purple-500" />
                    <span>Basic numeracy concepts</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="toy" size={16} className="text-purple-500" />
                    <span>Independence skills</span>
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-purple-600 hover:bg-purple-700 transform hover:scale-105 transition-all duration-200">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-indigo-50 to-indigo-100 group relative overflow-hidden">
              <div className="absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <PlayfulIcon type="puzzle" size={48} className="text-indigo-300" />
              </div>
              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-indigo-200 rounded-full flex items-center justify-center group-hover:animate-bounce">
                    <PlayfulIcon type="book" size={24} className="text-indigo-700" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl text-indigo-700">Kindergarten</CardTitle>
                    <CardDescription className="text-lg font-medium text-indigo-600">Ages 3.5 - 5 years</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="puzzle" size={16} className="text-indigo-500" />
                    <span>School readiness preparation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="book" size={16} className="text-indigo-500" />
                    <span>Advanced literacy skills</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="blocks" size={16} className="text-indigo-500" />
                    <span>Mathematical concepts</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <PlayfulIcon type="balloon" size={16} className="text-indigo-500" />
                    <span>Social emotional learning</span>
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 transform hover:scale-105 transition-all duration-200">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Give Your Child the Best Start?
          </h2>
          <p className="text-xl text-pink-100 mb-8">
            Join our loving community and watch your child thrive in a nurturing environment
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Schedule a Visit
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3 text-white border-white hover:bg-white hover:text-pink-600">
              Call Now: +91 98765 43210
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
