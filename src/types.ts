export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface ClinicInfo {
  name: string;
  doctorName: string;
  tagline: string;
  heroHeadline: string;
  subheadline: string;
  phone: string;
  address: string;
  googleMapsLink: string;
  googleReviewsLink: string;
  doctorBio1: string;
  doctorBio2: string;
  yearsExperience: string;
  rating: string;
  reviewCount: string;
  heroImage: string;
  doctorPhoto: string;
  clinicHours: string;
  services: Service[];
  reviews: Review[];
  socialLinks: {
    instagram: string;
    facebook: string;
  };
}
