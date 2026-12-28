// Queries GROQ centralizadas de Sanity para Restaurant Banys La Gavina
import { groq } from 'next-sanity'

export const hoursContentQuery = groq`
  *[_type == "hoursContent" && locale == $locale && isActive == true][0] {
    _id,
    locale,
    title,
    subtitle,
    operatingDays,
    operatingHours,
    specialHours[] {
      title,
      description,
      dates,
      lunch,
      dinner,
      isActive
    },
    reservationNote,
    isActive,
    lastUpdated
  }
`

export const contactContentQuery = groq`
  *[_type == "contactContent" && locale == $locale][0] {
    _id,
    locale,
    hero {
      badge,
      title,
      subtitle
    },
    reservationCta {
      title,
      description,
      buttonText
    },
    celebrationsSection {
      title,
      subtitle,
      description,
      celebrationTypes[] {
        icon,
        iconColor,
        title,
        features[]
      },
      ctaText
    },
    contactInfo {
      title,
      subtitle,
      description,
      contactMethods[] {
        type,
        icon,
        label,
        value,
        link
      }
    },
    scheduleSection {
      title,
      subtitle,
      description,
      scheduleNote,
      schedules[] {
        period,
        days,
        hours,
        note
      }
    },
    locationSection {
      title,
      subtitle,
      address,
      mapDescription,
      transportInfo[] {
        type,
        icon,
        title,
        description
      }
    },
    finalCta {
      title,
      description,
      buttons[] {
        text,
        href,
        variant,
        icon
      }
    }
  }
`

export const celebrationsContentQuery = groq`
  *[_type == "celebrationsContent" && locale == $locale][0] {
    _id,
    locale,
    hero {
      badge,
      title,
      subtitle,
      description,
      heroSlider-> {
        _id,
        name,
        title,
        isActive,
        autoplaySpeed,
        showOnMobile,
        images[] {
          image {
            asset-> {
              _id,
              url,
              metadata {
                dimensions,
                lqip
              }
            },
            alt
          },
          caption
        }
      }
    },
    celebrationTypesSection {
      title,
      subtitle,
      description,
      celebrationTypes[] {
        icon,
        iconColor,
        title,
        description,
        capacity,
        features[]
      }
    },
    capacitySection {
      title,
      subtitle,
      description,
      spaces[] {
        name,
        capacity,
        description,
        features[],
        icon
      }
    },
    servicesSection {
      title,
      subtitle,
      description,
      services[] {
        icon,
        title,
        description,
        included
      }
    },
    whyChooseSection {
      title,
      subtitle,
      description,
      features[] {
        icon,
        title,
        description
      },
      highlightedCelebrations {
        title,
        celebrations[] {
          icon,
          title,
          description
        }
      }
    },
    contactCta {
      title,
      description,
      buttons[] {
        text,
        href,
        variant,
        icon
      }
    }
  }
`

export const reservasContentQuery = groq`
  *[_type == "reservasContent" && locale == $locale][0] {
    _id,
    locale,
    hero {
      title,
      subtitle,
      description
    },
    reservationMethods {
      title,
      subtitle,
      telefono {
        title,
        description
      },
      whatsapp {
        title,
        description
      }
    },
    advantages {
      title,
      items[]
    },
    schedule {
      title,
      description,
      horariosSection {
        title,
        verano {
          label,
          horario
        },
        invierno {
          label,
          horario
        },
        reservaNote
      },
      musicSection {
        title,
        verano {
          title,
          description,
          subtitle
        },
        finesdeSemana {
          title,
          description,
          subtitle
        },
        restaurantNote
      },
      especialTitle,
      especial
    },
    finalCta {
      title,
      description,
      buttons {
        callButton,
        menuButton
      }
    },
    seo {
      title,
      description,
      keywords
    }
  }
`

export const homeContentQuery = groq`
  *[_type == "homeContent" && !(_id in path("drafts.**")) && isActive == true] | order(order asc) {
    _id,
    sectionId,
    order,
    heroTitle,
    heroSubtitle,
    heroDescription,
    heroBackgroundImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt
    },
    aboutTitle,
    aboutSubtitle,
    aboutDescription,
    aboutImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt
    },
    aboutFeatures[] {
      icon,
      title,
      description
    },
    specialtiesTitle,
    specialtiesSubtitle,
    specialtyItems[] {
      name,
      description,
      price,
      image {
        asset->{
          _id,
          url,
          metadata {
            dimensions,
            lqip
          }
        },
        alt
      }
    },
    locationTitle,
    locationSubtitle,
    locationDescription,
    locationImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt
    }
  }
`

export const menuContentQuery = groq`
  *[_type == "menuContent" && !(_id in path("drafts.**")) && isActive == true] | order(order asc) {
    _id,
    sectionId,
    order,
    heroTitle,
    heroSubtitle,
    heroDescription,
    heroBackgroundImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt
    },
    introTitle,
    introDescription,
    categoryTitles,
    categoryDescriptions
  }
`

export const menuItemsQuery = groq`
  *[_type == "menuItem" && !(_id in path("drafts.**")) && isActive == true] | order(category asc, order asc) {
    _id,
    name,
    description,
    price,
    category,
    recommended,
    order,
    image {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt
    },
    allergens
  }
`

export const siteImagesQuery = groq`
  *[_type == "siteConfig" && configType == "site-images"][0] {
    heroBackgroundImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt
    },
    heroImageUrl,
    historyBackgroundImage {
      asset->{
        _id,
        url,
        metadata {
          dimensions,
          lqip
        }
      },
      alt
    },
    historyImageUrl
  }
`
