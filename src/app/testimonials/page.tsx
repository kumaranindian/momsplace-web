import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Quote, Heart, Users, Award } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Testimonials & Reviews | Mom's Place Pre-Playschool - Parent Feedback",
  description: "Read authentic reviews and testimonials from parents about their experience with Mom's Place Pre-Playschool in Pallikaranai, Chennai. 4.9/5 rating from 78+ families.",
  keywords: "preschool reviews Chennai, parent testimonials Pallikaranai, Mom's Place feedback, preschool ratings",
}

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Mother of Aarav (4 years)",
      rating: 5,
      text: "The teachers at Mom's Place are incredibly professional and caring. They handle each child with such patience and provide individual attention based on their interests. My son loves going to school every day! The Montessori approach has really helped him develop independence and confidence.",
      program: "Kindergarten",
      duration: "2 years with us"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      role: "Father of Ananya (3 years)",
      rating: 5,
      text: "What impressed us most is how well-organized the teachers are and their focus on extra-curricular activities. Ananya has learned so much through dancing, coloring, and crafting activities that she absolutely loves. The creative approach to learning is outstanding.",
      program: "Pre-KG",
      duration: "1.5 years with us"
    },
    {
      id: 3,
      name: "Meera Patel",
      role: "Mother of Arjun (2.5 years)",
      rating: 5,
      text: "The Montessori approach here is excellent. The teachers create such a nurturing environment where children feel safe and loved. The individual care they provide is remarkable. Arjun has blossomed socially and emotionally since joining.",
      program: "Nursery",
      duration: "8 months with us"
    },
    {
      id: 4,
      name: "Suresh Reddy",
      role: "Father of Kavya (4.5 years)",
      rating: 5,
      text: "Mom's Place has been wonderful for our daughter's development. The teachers are professional and the activities are perfectly designed for young children. Kavya is now ready for primary school with excellent foundational skills. Highly recommend this school!",
      program: "Kindergarten",
      duration: "3 years with us"
    },
    {
      id: 5,
      name: "Lakshmi Iyer",
      role: "Mother of Rohan (3.5 years)",
      rating: 5,
      text: "The daycare services are excellent and very accommodating for working parents. The staff takes great care of the children and the facilities are clean and safe. The flexible timing has been a lifesaver for our family.",
      program: "Pre-KG + Daycare",
      duration: "2 years with us"
    },
    {
      id: 6,
      name: "Vikram Singh",
      role: "Father of Diya (2 years)",
      rating: 5,
      text: "We're so happy with Mom's Place! The teachers understand each child's unique needs and interests. The creative activities have helped our daughter develop confidence and social skills. She's made wonderful friends here.",
      program: "Nursery",
      duration: "6 months with us"
    },
    {
      id: 7,
      name: "Anjali Nair",
      role: "Mother of Karthik (4 years)",
      rating: 5,
      text: "The school's focus on holistic development is commendable. Karthik has not only learned academic basics but also important life skills like sharing, empathy, and problem-solving. The teachers are like extended family to us.",
      program: "Kindergarten",
      duration: "2.5 years with us"
    },
    {
      id: 8,
      name: "Deepak Gupta",
      role: "Father of Ishika (3 years)",
      rating: 5,
      text: "The communication between teachers and parents is excellent. We receive regular updates about Ishika's progress and activities. The school truly partners with parents in the child's development journey.",
      program: "Pre-KG",
      duration: "1 year with us"
    },
    {
      id: 9,
      name: "Kavitha Raman",
      role: "Mother of Advik (2.5 years)",
      rating: 5,
      text: "As a working mother, I was worried about leaving my toddler at daycare. But Mom's Place has exceeded all expectations. Advik is happy, learning, and well-cared for. The peace of mind is invaluable.",
      program: "Nursery + Daycare",
      duration: "10 months with us"
    }
  ]

  const stats = [
    { icon: Star, value: "4.9/5", label: "Average Rating" },
    { icon: Users, value: "78+", label: "Happy Families" },
    { icon: Heart, value: "100%", label: "Satisfaction Rate" },
    { icon: Award, value: "5+", label: "Years of Excellence" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Parent Testimonials
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Hear from the families who trust us with their children's early education and development
            </p>
            <div className="flex items-center justify-center space-x-2">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-lg font-semibold text-gray-700">4.9/5</span>
              <span className="text-gray-600">from 78+ verified reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-pink-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Parents Are Saying
            </h2>
            <p className="text-xl text-gray-600">
              Real experiences from real families in our Mom's Place community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-pink-300" />
                  </div>
                  
                  <p className="text-gray-700 mb-6 leading-relaxed flex-grow">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="border-t pt-4 mt-auto">
                    <div className="flex items-start justify-between">
                      <div className="flex-grow">
                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600 mb-2">{testimonial.role}</p>
                        <p className="text-xs text-gray-500">{testimonial.duration}</p>
                      </div>
                      <div className="text-right ml-4">
                        <span className="inline-block bg-pink-100 text-pink-700 text-xs px-2 py-1 rounded-full">
                          {testimonial.program}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Review Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Parents Choose Us
            </h2>
            <p className="text-xl text-gray-600">
              Common themes from our parent reviews
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Professional Teachers</h3>
                <p className="text-gray-600">
                  "Well-organized, caring teachers who provide individual attention based on each child's interests"
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Nurturing Environment</h3>
                <p className="text-gray-600">
                  "Safe, loving environment where children feel valued and develop confidence"
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Creative Activities</h3>
                <p className="text-gray-600">
                  "Focus on extra-curricular activities like dancing, coloring, and crafting that children love"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Join Our Happy Family?
          </h2>
          <p className="text-xl text-pink-100 mb-8">
            Experience the difference that makes parents choose Mom's Place for their children's early education
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Schedule a Visit
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-3 text-white border-white hover:bg-white hover:text-pink-600">
              Contact Us Today
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
