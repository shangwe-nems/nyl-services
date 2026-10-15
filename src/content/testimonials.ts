export interface Testimonial {
  image: string;
  name: string;
  role: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    image: "/test1.jpg",
    name: "Prof Ir Bienvenue",
    role: "PICAGL Projet",
    quote:
      "Nous avons reçu des machines de transformation agricole de bonne qualité et dans un délai réduit grâce à NYL SERVICES",
  },
  {
    image: "/test2.jpg",
    name: "Michael Mulumba",
    role: "Fonds Social",
    quote:
      "Nos équipements médicaux nous sont bien parvenus et ont été bien installés. Merci NYL SERVICES.",
  },
  {
    image: "/test3.jpg",
    name: "Olivier RUKENGWA",
    role: "CEO de Oliver Soft",
    quote:
      "Je n’y croyais pas encore jusqu’à ce que je sois servi en fourniture par Nyl services au moment où je le voulais.",
  },
];
