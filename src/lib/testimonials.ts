// Client testimonials for the home page.
// IMPORTANT: every entry is a PLACEHOLDER. Replace with real comments, and only with the client's permission.
// avatar: a photo path (e.g. '/assets/clients/name.jpg') or null to show initials.
export type Testimonial = {
  name: string;
  role: string;
  company: string;
  rating: number; // 1 to 5
  comment: string;
  avatar: string | null;
};

export const TESTIMONIALS = {
  eyebrow: 'Testimonials',
  title: 'What Our',
  highlight: 'Clients Say',
  items: [
    {
      name: 'Client Name',
      role: 'PLACEHOLDER role',
      company: 'PLACEHOLDER company',
      rating: 5,
      comment: 'PLACEHOLDER: replace with a real client comment.',
      avatar: null,
    },
    {
      name: 'Client Name',
      role: 'PLACEHOLDER role',
      company: 'PLACEHOLDER company',
      rating: 5,
      comment: 'PLACEHOLDER: replace with a real client comment.',
      avatar: null,
    },
    {
      name: 'Client Name',
      role: 'PLACEHOLDER role',
      company: 'PLACEHOLDER company',
      rating: 4,
      comment: 'PLACEHOLDER: replace with a real client comment.',
      avatar: null,
    },
    {
      name: 'Client Name',
      role: 'PLACEHOLDER role',
      company: 'PLACEHOLDER company',
      rating: 4,
      comment: 'PLACEHOLDER: replace with a real client comment.',
      avatar: null,
    },
    {
      name: 'Client Name',
      role: 'PLACEHOLDER role',
      company: 'PLACEHOLDER company',
      rating: 4,
      comment: 'PLACEHOLDER: replace with a real client comment.',
      avatar: null,
    },
  ] satisfies Testimonial[],
};
