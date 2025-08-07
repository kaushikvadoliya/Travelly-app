export type TravelCardItem = {
  id?: number;
  title?: string;
  price?: string;
  rating?: number;
  image?: string;
  location: string;
  date?: string;
  included?: string;
  description?: string;
};

export const data1 = [
  {
    id: 1,
    title: 'Cultural Paris',
    location: 'Paris, France',
    date: 'June 02 - June 09, 2022',
    included: 'Transport and hotel',
    description:
      'Excursions to the most famous Parisian museums (Musée du Louvre, Musée d’Orsay, Parc et château de Versailles, Musée national Picasso, Grand Palais)',
    price: '$300',
    rating: 4.5,
    image:
      'https://plus.unsplash.com/premium_photo-1661919210043-fd847a58522d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFyaXN8ZW58MHx8MHx8fDA%3D',
  },
  {
    id: 2,
    title: 'Perfect Honeymoon',
    location: 'Nice, France',
    date: 'Aug 01 - Aug 10, 2022',
    included: 'Luxury suite, breakfast',
    description:
      'Romantic beachside retreat with private tours of the French Riviera, gourmet dinners, and spa access.',
    price: '$550',
    rating: 4.5,
    image:
      'https://blog.dookinternational.com/images/post-media/GleKq1736932680.jpg',
  },
  {
    id: 3,
    title: 'Romantic Venice',
    location: 'Venice, Italy',
    date: 'Sep 05 - Sep 12, 2022',
    included: 'Gondola ride, dinner',
    description:
      'Explore Venice’s canals, bridges, and vibrant culture with evening gondola rides and romantic dinners.',
    price: '$480',
    rating: 4.7,
    image:
      'https://travelinginheels.com/wp-content/uploads/2020/11/romantic-venice-iealy-scaled.jpg',
  },
  {
    id: 4,
    title: 'Colorful Lisbon',
    location: 'Lisbon, Portugal',
    date: 'July 10 - July 17, 2022',
    included: 'City pass, metro tickets',
    description:
      'Discover Lisbon’s historical trams, street art, and Fado music with a complete city pass.',
    price: '$320',
    rating: 4.3,
    image:
      'https://www.sostravel.com/wp-content/uploads/2019/06/AdobeStock_250335508-1.jpeg',
  },
  {
    id: 5,
    title: 'Charming Bruges',
    location: 'Bruges, Belgium',
    date: 'Oct 15 - Oct 22, 2022',
    included: 'Museum access, hotel',
    description:
      'Wander medieval streets and canals with included access to top museums and historic sites.',
    price: '$400',
    rating: 4.4,
    image:
      'https://backroadjournal.wordpress.com/wp-content/uploads/2021/08/5c09fc0c-9b3e-4310-a003-aca60a804dab_1_201_a.jpeg',
  },
];

export const data2 = [
  {
    id: 1,
    title: 'Beautiful Santorini',
    location: 'Santorini, Greece',
    date: 'May 15 - May 22, 2022',
    included: 'Cliffside resort, cruise',
    description:
      'Enjoy breathtaking views, a caldera sunset cruise, and white-washed architecture.',
    price: '$620',
    rating: 4.8,
    image:
      'https://static.ffx.io/images/$zoom_1%2C$multiply_0.4709%2C$ratio_1.777778%2C$width_1699%2C$x_0%2C$y_74/t_crop_custom/q_86%2Cf_auto/1bbd4cf22d05e4c591dbfa55ac3a10ea3062003d',
  },
  {
    id: 2,
    title: 'Historical Rome',
    location: 'Rome, Italy',
    date: 'Apr 10 - Apr 17, 2022',
    included: 'Colosseum tour, hotel',
    description:
      'A journey through time with guided tours of Roman landmarks and delicious street food.',
    price: '$350',
    rating: 4.6,
    image: 'https://www.historyhit.com/app/uploads/2020/11/Roman-Forum.jpg',
  },
  {
    id: 3,
    title: 'Modern Berlin',
    location: 'Berlin, Germany',
    date: 'Aug 21 - Aug 28, 2022',
    included: 'Museum pass, subway',
    description:
      'Vibrant city tour including Berlin Wall, museums, modern art, and hip cafes.',
    price: '$390',
    rating: 4.2,
    image:
      'https://travelpast50.com/wp-content/uploads/2021/01/germany-berlin-brandenberg-gate.jpg',
  },
  {
    id: 4,
    title: 'Sunny Barcelona',
    location: 'Barcelona, Spain',
    date: 'June 11 - June 18, 2022',
    included: 'Sagrada Família tour',
    description:
      'Sunny beach vibes and Gaudí architecture meet in this artistic European gem.',
    price: '$410',
    rating: 4.5,
    image:
      'https://c8.alamy.com/comp/2T1JG5K/an-empty-avenue-wind-palm-trees-and-street-lights-leading-to-a-monument-on-a-sunny-day-in-barcelona-spain-2T1JG5K.jpg',
  },
];

export type HotelType = {
  id?: number;
  title?: string;
  location?: string;
  image?: string;
  description?: string;
  price?: number;
};

export const hotelData = [
  {
    id: 1,
    title: 'Palazzo Dama',
    location: 'London',
    price: 30,
    image:
      'https://bynder.onthebeach.co.uk/cdn-cgi/image/width=1400,quality=70,fit=cover,format=auto/m/6da0ecb6efd3aaca/original/Palazzo-Dama-Italy-Rome-Pool-3.jpg',
    description:
      'Offers ultimate comfort and luxury. This 4-storied hotel is a beautiful combination of traditional grandeur and modern facilities.',
  },
  {
    id: 2,
    title: 'The Grand Plaza',
    location: 'Paris',
    price: 45,
    image:
      'https://digital.ihg.com/is/image/ihg/crowne-plaza-paris-7722807536-2x1',
    description:
      'Located in the heart of Paris, this hotel is ideal for both business and leisure travelers.',
  },
  {
    id: 3,
    title: 'Ocean View',
    location: 'Miami',
    price: 50,
    image:
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/326631853.jpg?k=fab28be8339ffd3060141afcf0d25aba4d38aba5c5e582ebd6a9e414850788bd&o=&hp=1',
    description:
      'A stunning beachfront property with world-class amenities and scenic views.',
  },
  {
    id: 4,
    title: 'Mountain Escape',
    location: 'Switzerland',
    price: 80,
    image: 'https://i.cdn.newsbytesapp.com/images/l39620250515152946.jpeg',
    description:
      'An alpine retreat offering breathtaking views and luxury accommodations.',
  },
  {
    id: 5,
    title: 'Urban Inn',
    location: 'New York',
    price: 40,
    image:
      'https://digital.ihg.com/is/image/ihg/holiday-inn-new-york-3579777711-4x3',
    description:
      'Conveniently located in downtown Manhattan with modern rooms and quick access to attractions.',
  },
  {
    id: 6,
    title: 'Lake Palace',
    location: 'Udaipur',
    price: 100,
    image:
      'https://www.americanexpress.com/en-us/travel/discover/photos/6342/53525/1600/Exterior.jpg?ch=560',
    description:
      'A majestic stay over the lake with royal architecture and premium service.',
  },
  {
    id: 7,
    title: 'Skyline Hotel',
    location: 'Dubai',
    price: 90,
    image:
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/278688883.jpg?k=b8d13c5e9096c7c731f36f71e93004b3eb0ea0f03ca7ae9aa22b711c067a2cc1&o=&hp=1',
    description:
      'A modern hotel with panoramic skyline views and luxurious interiors.',
  },
  {
    id: 8,
    title: 'Green Meadows',
    location: 'Ireland',
    price: 70,
    image:
      'https://greenmeadowfarm.ie/wp-content/uploads/2022/06/The-Loft-Exterior-7693.jpg',
    description:
      'Peaceful countryside resort with green surroundings and hearty Irish meals.',
  },
  {
    id: 9,
    title: 'Desert Mirage',
    location: 'Rajasthan',
    price: 60,
    image:
      'https://content.jdmagicbox.com/comp/jaisalmer/u3/9999p2992.2992.200109200805.g2u3/catalogue/mirage-camps-jaisalmer-collectorate-jaisalmer-camp-organisers-UcQunUMM5t.jpg',
    description:
      'Stay in the golden sands with traditional hospitality and desert tours.',
  },
  {
    id: 10,
    title: 'City Comforts',
    location: 'Tokyo',
    price: 55,
    image:
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/33/36/f0/caption.jpg?w=900&h=500&s=1',
    description: 'Compact yet comfortable rooms in the bustling city of Tokyo.',
  },
  {
    id: 11,
    title: 'Beach Paradise',
    location: 'Bali',
    price: 85,
    image:
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/547748050.jpg?k=5ef03e3b76de1602468eeed407454afc91987d1e11bc27c9b103969889801707&o=&hp=1',
    description:
      'A perfect beachside getaway with modern tropical architecture and private cottages.',
  },
  {
    id: 12,
    title: 'Snow Drift Inn',
    location: 'Canada',
    price: 75,
    image:
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/61/fe/98/snowdrift-bed-and-breakfast.jpg?w=500&h=400&s=1',
    description:
      'Ideal for winter vacations with cozy rooms and snow activities.',
  },
  {
    id: 13,
    title: 'Jungle Lodge',
    location: 'Amazon',
    price: 65,
    image:
      'https://res.cloudinary.com/rainforest-cruises/images/c_fill,g_auto/f_auto,q_auto/w_1120,h_732,c_fill,g_auto/v1622488543/shutterstock_1389268868-lodges-manausjpg1120/shutterstock_1389268868-lodges-manausjpg1120-1120x732.jpg',
    description:
      'A wild stay in the rainforest with nature tours and adventure packages.',
  },
  {
    id: 14,
    title: 'Island View',
    location: 'Maldives',
    price: 110,
    image:
      'https://maldives.holidayinnresorts.com/wp-content/uploads/2023/05/167.jpg',
    description: 'Premium water villas with glass floors and sunset dinners.',
  },
];
