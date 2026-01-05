import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Mother of Aarav (4 years)",
      rating: 5,
      text: "The teachers at Mom's Place are incredibly professional and caring. They handle each child with such patience and provide individual attention based on their interests. My son loves going to school every day!",
      program: "Kindergarten"
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      role: "Father of Ananya (3 years)",
      rating: 5,
      text: "What impressed us most is how well-organized the teachers are and their focus on extra-curricular activities. Ananya has learned so much through dancing, coloring, and crafting activities that she absolutely loves.",
      program: "Pre-KG"
    },
    {
      id: 3,
      name: "Meera Patel",
      role: "Mother of Arjun (2.5 years)",
      rating: 5,
      text: "The Montessori approach here is excellent. The teachers create such a nurturing environment where children feel safe and loved. The individual care they provide is remarkable.",
      program: "Nursery"
    },
    {
      id: 4,
      name: "Suresh Reddy",
      role: "Father of Kavya (4.5 years)",
      rating: 5,
      text: "Mom's Place has been wonderful for our daughter's development. The teachers are professional and the activities are perfectly designed for young children. Highly recommend this school!",
      program: "Kindergarten"
    },
    {
      id: 5,
      name: "Lakshmi Iyer",
      role: "Mother of Rohan (3.5 years)",
      rating: 5,
      text: "The daycare services are excellent and very accommodating for working parents. The staff takes great care of the children and the facilities are clean and safe.",
      program: "Pre-KG"
    },
    {
      id: 6,
      name: "Vikram Singh",
      role: "Father of Diya (2 years)",
      rating: 5,
      text: "We're so happy with Mom's Place! The teachers understand each child's unique needs and interests. The creative activities have helped our daughter develop confidence and social skills.",
      program: "Nursery"
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Parents Say About Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear from the families who trust us with their children's early education
          </p>
          <div className="flex items-center justify-center mt-6 space-x-2">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-lg font-semibold text-gray-700">4.9/5</span>
            <span className="text-gray-600">from 78+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-pink-300" />
                </div>
                
                <p className="text-gray-700 mb-4 leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                    <div className="text-right">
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

        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Join Our Happy Family!
            </h3>
            <p className="text-gray-600 mb-6">
              Experience the difference that individual attention, professional teachers, and a nurturing environment can make in your child's development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Schedule a Visit
              </button>
              <button className="border border-pink-600 text-pink-600 hover:bg-pink-50 px-6 py-3 rounded-lg font-medium transition-colors">
                Read More Reviews
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
