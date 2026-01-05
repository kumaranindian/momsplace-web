import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Baby, Users, GraduationCap, Clock, Heart, BookOpen, Palette, Music, Gamepad2, Star } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Programs & Curriculum | Mom's Place Pre-Playschool - Age-Appropriate Learning",
  description: "Explore our comprehensive programs for Nursery (1.5-2.5 years), Pre-KG (2.5-3.5 years), and Kindergarten (3.5-5 years) with Montessori methodology in Pallikaranai, Chennai.",
  keywords: "nursery program Chennai, kindergarten curriculum, Montessori preschool programs, early childhood education Pallikaranai",
}

export default function Programs() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Programs
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Age-appropriate programs designed to nurture every stage of your child's development with proven Montessori methods
            </p>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Nursery Program */}
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-shadow bg-gradient-to-br from-pink-50 to-pink-100">
              <CardHeader className="text-center pb-6">
                <div className="w-20 h-20 bg-pink-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Baby className="w-10 h-10 text-pink-700" />
                </div>
                <CardTitle className="text-3xl text-pink-700 mb-2">Nursery</CardTitle>
                <CardDescription className="text-lg font-medium text-pink-600">Ages 1.5 - 2.5 years</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Program Highlights:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-pink-500" />
                      <span>Sensory exploration activities</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-pink-500" />
                      <span>Basic social skills development</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Music className="w-4 h-4 text-pink-500" />
                      <span>Music and movement sessions</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Gamepad2 className="w-4 h-4 text-pink-500" />
                      <span>Safe play environment</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Daily Schedule:</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Morning Circle</span>
                      <span>9:00 - 9:30 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sensory Play</span>
                      <span>9:30 - 10:30 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Snack Time</span>
                      <span>10:30 - 11:00 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Music & Movement</span>
                      <span>11:00 - 11:30 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Rest Time</span>
                      <span>11:30 - 12:30 PM</span>
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-pink-600 hover:bg-pink-700">
                  Learn More About Nursery
                </Button>
              </CardContent>
            </Card>

            {/* Pre-KG Program */}
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-shadow bg-gradient-to-br from-purple-50 to-purple-100">
              <CardHeader className="text-center pb-6">
                <div className="w-20 h-20 bg-purple-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-10 h-10 text-purple-700" />
                </div>
                <CardTitle className="text-3xl text-purple-700 mb-2">Pre-KG</CardTitle>
                <CardDescription className="text-lg font-medium text-purple-600">Ages 2.5 - 3.5 years</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Program Highlights:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-purple-500" />
                      <span>Language development activities</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Palette className="w-4 h-4 text-purple-500" />
                      <span>Creative arts and crafts</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-purple-500" />
                      <span>Basic numeracy concepts</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-purple-500" />
                      <span>Independence skills building</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Daily Schedule:</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Morning Assembly</span>
                      <span>9:00 - 9:30 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Language Activities</span>
                      <span>9:30 - 10:30 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Snack & Play</span>
                      <span>10:30 - 11:15 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Arts & Crafts</span>
                      <span>11:15 - 12:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Story Time</span>
                      <span>12:00 - 12:30 PM</span>
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Learn More About Pre-KG
                </Button>
              </CardContent>
            </Card>

            {/* Kindergarten Program */}
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-shadow bg-gradient-to-br from-indigo-50 to-indigo-100">
              <CardHeader className="text-center pb-6">
                <div className="w-20 h-20 bg-indigo-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-10 h-10 text-indigo-700" />
                </div>
                <CardTitle className="text-3xl text-indigo-700 mb-2">Kindergarten</CardTitle>
                <CardDescription className="text-lg font-medium text-indigo-600">Ages 3.5 - 5 years</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Program Highlights:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center space-x-2">
                      <GraduationCap className="w-4 h-4 text-indigo-500" />
                      <span>School readiness preparation</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-indigo-500" />
                      <span>Advanced literacy skills</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-indigo-500" />
                      <span>Mathematical concepts</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-indigo-500" />
                      <span>Social emotional learning</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Daily Schedule:</h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Morning Circle</span>
                      <span>9:00 - 9:30 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Literacy Block</span>
                      <span>9:30 - 10:30 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Break & Snack</span>
                      <span>10:30 - 11:00 AM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Math Activities</span>
                      <span>11:00 - 12:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Project Work</span>
                      <span>12:00 - 1:00 PM</span>
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
                  Learn More About Kindergarten
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive support for working families
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <Clock className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-xl">Daycare Services</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600 mb-4">
                  Extended care hours to accommodate working parents' schedules
                </CardDescription>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Early drop-off from 7:30 AM</li>
                  <li>• Late pick-up until 6:00 PM</li>
                  <li>• Nutritious meals provided</li>
                  <li>• Supervised activities</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-xl">Tuition Services</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600 mb-4">
                  Additional academic support and enrichment programs
                </CardDescription>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Individual attention</li>
                  <li>• Homework assistance</li>
                  <li>• Skill reinforcement</li>
                  <li>• Progress tracking</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <GraduationCap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <CardTitle className="text-xl">Montessori Training</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600 mb-4">
                  Professional development for aspiring Montessori teachers
                </CardDescription>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Certified training programs</li>
                  <li>• Hands-on experience</li>
                  <li>• Expert guidance</li>
                  <li>• Career support</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Montessori Method */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                The Montessori Method
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our programs are built on the proven Montessori methodology, which emphasizes 
                self-directed learning, hands-on exploration, and collaborative play. This approach 
                helps children develop independence, confidence, and a natural love for learning.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="w-3 h-3 text-pink-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Child-Centered Learning</h4>
                    <p className="text-gray-600">Activities designed around each child's interests and developmental stage</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="w-3 h-3 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Prepared Environment</h4>
                    <p className="text-gray-600">Carefully designed spaces that encourage exploration and independence</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="w-3 h-3 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Mixed Age Groups</h4>
                    <p className="text-gray-600">Opportunities for peer learning and mentorship</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <BookOpen className="w-24 h-24 text-purple-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Proven Method</h3>
                  <p className="text-gray-600">Over 100 years of educational excellence worldwide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Find the Perfect Program for Your Child
          </h2>
          <p className="text-xl text-pink-100 mb-8">
            Schedule a visit to see our programs in action and meet our dedicated teachers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Schedule a Visit
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3 text-white border-white hover:bg-white hover:text-pink-600">
              Download Brochure
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
