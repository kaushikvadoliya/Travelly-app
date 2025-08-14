export type FaqType = {
  id: number;
  title: string;
  description: string;
};

export const faqData: FaqType[] = [
  {
    id: 1,
    title: 'How does booking work in your app?',
    description:
      'You can search for available offers by entering your travel dates, destination, and preferences. Once you find a suitable option, simply confirm your booking and complete the payment.',
  },
  {
    id: 2,
    title: 'Can I cancel or modify my booking?',
    description:
      'Yes, most bookings can be canceled or modified before the start date. The cancellation policy depends on the provider, so always review it before confirming.',
  },
  {
    id: 3,
    title: 'What payment methods you accept?',
    description:
      'We accept major credit/debit cards, UPI payments, and certain digital wallets. Availability may vary depending on your region.',
  },
  {
    id: 4,
    title: 'Is there a service fee for booking?',
    description:
      'In some cases, a small service fee may apply to cover processing costs. This will be clearly displayed before you confirm your booking.',
  },
  {
    id: 5,
    title: 'How do I contact customer support?',
    description:
      'You can reach our 24/7 customer support via in-app chat, email, or phone. Our team is always ready to help you with any queries.',
  },
  {
    id: 6,
    title: 'Do you offer discounts promo codes?',
    description:
      'Yes, we often run seasonal promotions and offer special discounts for new users. Keep an eye on our app notifications and email newsletters.',
  },
];
