export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Mom's Place Pre-Playschool",
    "alternateName": "Mom's Place Preschool",
    "description": "Quality early childhood education with Montessori methods, daycare services, and nurturing environment for children aged 1.5-5 years in Pallikaranai, Chennai.",
    "url": "https://momsplacepreschool.com",
    "logo": "https://momsplacepreschool.com/logo.png",
    "image": "https://momsplacepreschool.com/school-image.jpg",
    "telephone": "+91-98765-43210",
    "email": "info@momsplacepreschool.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No.61, Santhoshstreet, VGP Shanthi Nagar",
      "addressLocality": "Pallikaranai",
      "addressRegion": "Tamil Nadu",
      "postalCode": "600100",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "12.9249",
      "longitude": "80.2056"
    },
    "openingHours": [
      "Mo-Fr 08:00-18:00",
      "Sa 09:00-13:00"
    ],
    "priceRange": "$$",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "78",
      "bestRating": "5",
      "worstRating": "1"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Educational Programs",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Course",
            "name": "Nursery Program",
            "description": "For children aged 1.5-2.5 years with sensory exploration and basic social skills",
            "provider": {
              "@type": "EducationalOrganization",
              "name": "Mom's Place Pre-Playschool"
            }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Course",
            "name": "Pre-KG Program",
            "description": "For children aged 2.5-3.5 years with language development and creative activities",
            "provider": {
              "@type": "EducationalOrganization",
              "name": "Mom's Place Pre-Playschool"
            }
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Course",
            "name": "Kindergarten Program",
            "description": "For children aged 3.5-5 years with school readiness and advanced learning",
            "provider": {
              "@type": "EducationalOrganization",
              "name": "Mom's Place Pre-Playschool"
            }
          }
        }
      ]
    },
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "Montessori Method",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Daycare Services",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Professional Teachers",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Safe Environment",
        "value": true
      }
    ],
    "sameAs": [
      "https://www.justdial.com/Chennai/Moms-Place-Pre-Playschool-Pallikaranai/044PXX44-XX44-200702075656-X4D8_BZDET"
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
