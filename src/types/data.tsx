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

export const data1: TravelCardItem[] = [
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
    title: 'Perfect Place',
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
  {
    id: 6,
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
    id: 7,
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
    id: 8,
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
];

export const data2: TravelCardItem[] = [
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
  id: number;
  title?: string;
  location?: string;
  image?: string;
  description?: string;
  price?: number;
  date?: string;
};

export const hotelData: HotelType[] = [
  {
    id: 1,
    title: 'Palazzo Dama',
    location: 'London',
    price: 30,
    date: '2025-09-10',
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
    date: '2025-09-12',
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
    date: '2025-09-15',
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
    date: '2025-09-18',
    image: 'https://i.cdn.newsbytesapp.com/images/l39620250515152946.jpeg',
    description:
      'An alpine retreat offering breathtaking views and luxury accommodations.',
  },
  {
    id: 5,
    title: 'Urban Inn',
    location: 'New York',
    price: 40,
    date: '2025-09-20',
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
    date: '2025-09-22',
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
    date: '2025-09-25',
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
    date: '2025-09-28',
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
    date: '2025-10-02',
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
    date: '2025-10-05',
    image:
      'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/33/36/f0/caption.jpg?w=900&h=500&s=1',
    description: 'Compact yet comfortable rooms in the bustling city of Tokyo.',
  },
  {
    id: 11,
    title: 'Beach Paradise',
    location: 'Bali',
    price: 85,
    date: '2025-10-07',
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
    date: '2025-10-10',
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
    date: '2025-10-13',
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
    date: '2025-10-15',
    image:
      'https://maldives.holidayinnresorts.com/wp-content/uploads/2023/05/167.jpg',
    description: 'Premium water villas with glass floors and sunset dinners.',
  },
];

export type DayType = {
  id: number;
  label: string;
  date: string;
};

export const days: DayType[] = [
  { id: 1, label: 'TH', date: '02' },
  { id: 2, label: 'FR', date: '03' },
  { id: 3, label: 'SA', date: '04' },
  { id: 4, label: 'SU', date: '05' },
  { id: 5, label: 'MO', date: '06' },
  { id: 6, label: 'TU', date: '07' },
  { id: 7, label: 'WE', date: '08' },
];

export type FlightTicket = {
  id: number;
  airline: string;
  fromCode: string;
  fromCity: string;
  toCode: string;
  toCity: string;
  date: string;
  departure: string;
  price: string;
  number: string;
  passenger: string;
  ticket: string;
  class: string;
  seat: string;
};

export const flightTickets: FlightTicket[] = [
  {
    id: 1,
    airline: 'British Airways Flight NL-41',
    fromCode: 'NYC',
    fromCity: 'New York',
    toCode: 'LDN',
    toCity: 'London',
    date: '02 Jun',
    departure: '9:00 AM',
    price: '$50',
    number: 'NL-41',
    passenger: '1 Adult',
    ticket: 'NL82-1',
    class: 'Business',
    seat: '2A',
  },
  {
    id: 2,
    airline: 'British Airways Flight NL-42',
    fromCode: 'NYC',
    fromCity: 'New York',
    toCode: 'LDN',
    toCity: 'London',
    date: '02 Jun',
    departure: '4:30 PM',
    price: '$60',
    number: 'NL-42',
    passenger: '2 Adults',
    ticket: 'NL82-2',
    class: 'Economy',
    seat: '5C',
  },
  {
    id: 3,
    airline: 'Emirates Flight DX-12',
    fromCode: 'DEL',
    fromCity: 'Delhi',
    toCode: 'DXB',
    toCity: 'Dubai',
    date: '03 Jun',
    departure: '6:30 AM',
    price: '$80',
    number: 'DX-12',
    passenger: '1 Adult',
    ticket: 'DX90-1',
    class: 'First Class',
    seat: '1A',
  },
  {
    id: 4,
    airline: 'Emirates Flight DX-13',
    fromCode: 'DEL',
    fromCity: 'Delhi',
    toCode: 'DXB',
    toCity: 'Dubai',
    date: '03 Jun',
    departure: '9:15 PM',
    price: '$75',
    number: 'DX-13',
    passenger: '3 Adults',
    ticket: 'DX90-2',
    class: 'Economy',
    seat: '8B',
  },
  {
    id: 5,
    airline: 'Japan Airlines Flight TY-67',
    fromCode: 'SFO',
    fromCity: 'San Francisco',
    toCode: 'TYO',
    toCity: 'Tokyo',
    date: '04 Jun',
    departure: '10:15 AM',
    price: '$150',
    number: 'TY-67',
    passenger: '1 Adult, 1 Child',
    ticket: 'TY55-1',
    class: 'Business',
    seat: '3D',
  },
  {
    id: 6,
    airline: 'Japan Airlines Flight TY-68',
    fromCode: 'SFO',
    fromCity: 'San Francisco',
    toCode: 'TYO',
    toCity: 'Tokyo',
    date: '04 Jun',
    departure: '11:45 PM',
    price: '$145',
    number: 'TY-68',
    passenger: '1 Adult',
    ticket: 'TY55-2',
    class: 'Economy',
    seat: '10A',
  },
  {
    id: 7,
    airline: 'Singapore Airlines Flight SG-19',
    fromCode: 'BOM',
    fromCity: 'Mumbai',
    toCode: 'SIN',
    toCity: 'Singapore',
    date: '05 Jun',
    departure: '5:45 AM',
    price: '$90',
    number: 'SG-19',
    passenger: '2 Adults',
    ticket: 'SG88-1',
    class: 'First Class',
    seat: '1C',
  },
  {
    id: 8,
    airline: 'Singapore Airlines Flight SG-20',
    fromCode: 'BOM',
    fromCity: 'Mumbai',
    toCode: 'SIN',
    toCity: 'Singapore',
    date: '05 Jun',
    departure: '6:30 PM',
    price: '$85',
    number: 'SG-20',
    passenger: '1 Adult, 1 Infant',
    ticket: 'SG88-2',
    class: 'Economy',
    seat: '6F',
  },
  {
    id: 9,
    airline: 'Air France Flight PR-32',
    fromCode: 'PAR',
    fromCity: 'Paris',
    toCode: 'ROM',
    toCity: 'Rome',
    date: '06 Jun',
    departure: '11:00 AM',
    price: '$60',
    number: 'PR-32',
    passenger: '1 Adult',
    ticket: 'PR12-1',
    class: 'Business',
    seat: '4A',
  },
  {
    id: 10,
    airline: 'Air France Flight PR-33',
    fromCode: 'PAR',
    fromCity: 'Paris',
    toCode: 'ROM',
    toCity: 'Rome',
    date: '06 Jun',
    departure: '3:00 PM',
    price: '$58',
    number: 'PR-33',
    passenger: '2 Adults',
    ticket: 'PR12-2',
    class: 'Economy',
    seat: '7E',
  },
  {
    id: 11,
    airline: 'KLM Royal Dutch Airlines Flight BA-09',
    fromCode: 'BER',
    fromCity: 'Berlin',
    toCode: 'AMS',
    toCity: 'Amsterdam',
    date: '07 Jun',
    departure: '7:30 AM',
    price: '$45',
    number: 'BA-09',
    passenger: '1 Adult',
    ticket: 'BA44-1',
    class: 'Economy',
    seat: '9B',
  },
  {
    id: 12,
    airline: 'KLM Royal Dutch Airlines Flight BA-10',
    fromCode: 'BER',
    fromCity: 'Berlin',
    toCode: 'AMS',
    toCity: 'Amsterdam',
    date: '07 Jun',
    departure: '2:15 PM',
    price: '$50',
    number: 'BA-10',
    passenger: '1 Adult, 1 Child',
    ticket: 'BA44-2',
    class: 'Business',
    seat: '2F',
  },
  {
    id: 13,
    airline: 'Qantas Airways Flight SM-21',
    fromCode: 'SYD',
    fromCity: 'Sydney',
    toCode: 'MEL',
    toCity: 'Melbourne',
    date: '08 Jun',
    departure: '8:20 AM',
    price: '$40',
    number: 'SM-21',
    passenger: '1 Adult',
    ticket: 'SM77-1',
    class: 'Economy',
    seat: '12A',
  },
  {
    id: 14,
    airline: 'Qantas Airways Flight SM-22',
    fromCode: 'SYD',
    fromCity: 'Sydney',
    toCode: 'MEL',
    toCity: 'Melbourne',
    date: '08 Jun',
    departure: '5:50 PM',
    price: '$42',
    number: 'SM-22',
    passenger: '2 Adults',
    ticket: 'SM77-2',
    class: 'Business',
    seat: '3B',
  },
];

export type Event = {
  id: number;
  title: string;
  category: 'pizza' | 'football' | 'book' | 'music' | 'palette';
  location: string;
  date: string;
  time: string;
  description: string;
  image: string;
  price: any;
  taxe: any;
};

export const events: Event[] = [
  {
    id: 1,
    title: 'Baseball match',
    category: 'football',
    location: 'Astoria Park, New York',
    date: '02 June, 2022',
    time: '6:00 - 8:00 PM',
    price: 20,
    taxe: 4,
    description:
      'Exciting baseball match at Astoria Park. Watch top teams battle it out in an electrifying atmosphere.',
    image:
      'https://img.olympics.com/images/image/private/t_s_pog_staticContent_hero_lg/f_auto/primary/xtn2ssecfhdlb9tgonnx',
  },
  {
    id: 2,
    title: 'Cooking asian food',
    category: 'pizza',
    location: 'Carlton, New York',
    price: 10,
    taxe: 2,
    date: '02 June, 2022',
    time: '6:00 - 8:00 PM',
    description:
      'Offers ultimate comfort and luxury. This 4-storied hotel is a beautiful combination of traditional grandeur and modern facilities.',
    image:
      'https://t4.ftcdn.net/jpg/02/64/00/51/360_F_264005197_kz8P2s6Z6RMw3wUtvURy9z9B2i50m0IN.jpg',
  },
  {
    id: 3,
    title: 'Learn yoga',
    category: 'book',
    location: 'Astoria Park, New York',
    price: 15,
    taxe: 3,
    date: '03 June, 2022',
    time: '7:00 - 9:00 AM',
    description:
      'Join our yoga session to improve flexibility, balance, and mental peace with experienced instructors.',
    image:
      'https://yogabasics.com/yogabasics2025/wp-content/uploads/2021/01/yoga-class.jpeg',
  },
  {
    id: 4,
    title: 'Music festival',
    category: 'music',
    price: 30,
    taxe: 6,
    location: 'Central Park, New York',
    date: '05 June, 2022',
    time: '5:00 - 10:00 PM',
    description:
      'Enjoy live performances from top artists in an open-air festival full of music, fun, and food.',
    image:
      'https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?q=80&w=1470&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Painting workshop',
    category: 'palette',
    location: 'Brooklyn Studio, New York',
    date: '10 June, 2022',
    time: '2:00 - 6:00 PM',
    price: 20,
    taxe: 4,
    description:
      'Learn painting techniques from professional artists in a hands-on creative environment.',
    image:
      'https://cdn.aucklandunlimited.com/artgallery/assets/media/artinbloom2.jpg',
  },
  {
    id: 6,
    title: 'Pizza making class',
    category: 'pizza',
    location: 'Little Italy, New York',
    date: '12 June, 2022',
    time: '3:00 - 6:00 PM',
    price: 25,
    taxe: 5,
    description:
      'Master the art of pizza making with authentic Italian techniques.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmxLhFfQJYNPu3hZajEdlwuQOa0D4EnIknw1fn0RSJ11lwfA5DXpv0GYQVCH1TWz2fUPY&usqp=CAU',
  },
  {
    id: 7,
    title: 'Football fan meetup',
    category: 'football',
    location: 'Sports Bar, New York',
    date: '14 June, 2022',
    time: '7:00 - 11:00 PM',
    price: 10,
    taxe: 2,
    description:
      'Watch the big game live with fellow football fans on a giant screen.',
    image:
      'https://media.istockphoto.com/id/469569148/photo/soccer-fans-at-stadium.jpg?s=612x612&w=0&k=20&c=onoPfo3cZe9fH_F_9lXB1d1n3w2HGs2o6640lC-OFZg=',
  },
  {
    id: 8,
    title: 'Book reading club',
    category: 'book',
    location: 'Midtown Library, New York',
    date: '16 June, 2022',
    time: '5:00 - 7:00 PM',
    price: 10,
    taxe: 2,
    description:
      'Discuss the latest book in our monthly reading list with literature lovers.',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdAS_eFqfsmDRNden_SdegPwBOrpaEKlhKzA&s',
  },
  {
    id: 9,
    title: 'Jazz night',
    category: 'music',
    location: 'BlueJazz Club, New York',
    date: '18 June, 2022',
    time: '8:00 - 11:00 PM',
    price: 35,
    taxe: 7,
    description:
      'Experience a soulful evening with the best jazz musicians in town.',
    image:
      'https://images.stockcake.com/public/3/4/6/346258bb-4622-42ad-8263-1d6c8c422933_large/jazz-night-out-stockcake.jpg',
  },
  {
    id: 10,
    title: 'Watercolor painting class',
    category: 'palette',
    location: 'SoHo House, New York',
    date: '20 June, 2022',
    time: '1:00 - 4:00 PM',
    price: 25,
    taxe: 5,
    description:
      'Explore watercolor techniques in this beginner-friendly painting class.',
    image:
      'https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1470&auto=format&fit=crop',
  },
];
