import { Translations, Tour, BlogPost, Review, Destination } from './types';

export const TEXTS: Translations = {
  // Nav
  nav_destinations: { en: 'Destinations', ru: 'Направления' },
  nav_tours: { en: 'Tours', ru: 'Туры' },
  nav_blog: { en: 'Blog', ru: 'Блог' },
  nav_contacts: { en: 'Contacts', ru: 'Контакты' },
  
  // Search
  search_from: { en: 'From where?', ru: 'Откуда?' },
  search_where: { en: 'Where to?', ru: 'Куда?' },
  search_when: { en: 'Departure', ru: 'Когда' },
  search_return: { en: 'Return', ru: 'Обратно' },
  search_passengers: { en: 'Passengers', ru: 'Пассажиры' },
  search_btn: { en: 'Find Tickets', ru: 'Найти билеты' },
  
  // Sections
  sec_showcase: { en: 'Curated Escapes', ru: 'Витрина Туров' },
  sec_map: { en: 'Interactive Map', ru: 'Карта Мира' },
  sec_constructor: { en: 'Tour Constructor', ru: 'Конструктор Тура' },
  sec_blog: { en: 'Inspiration', ru: 'Вдохновение' },
  sec_loyalty: { en: 'Loyalty Club', ru: 'Клуб Привилегий' },
  sec_calendar: { en: 'Season Calendar', ru: 'Календарь Сезонов' },
  sec_proof: { en: 'Happy Travelers', ru: 'Отзывы' },
  sec_help: { en: 'Expert Help', ru: 'Помощь Эксперта' },

  // Constructor
  constr_step1: { en: 'Direction', ru: 'Направление' },
  constr_step2: { en: 'Hotel Type', ru: 'Отель' },
  constr_step3: { en: 'Extras', ru: 'Услуги' },
  constr_total: { en: 'Estimated Total', ru: 'Итого' },
  constr_save: { en: 'Add to Cart', ru: 'В корзину' },

  // Cart & Account
  cart_title: { en: 'Your Journey', ru: 'Ваше Путешествие' },
  cart_empty: { en: 'Your bag is empty.', ru: 'Корзина пуста.' },
  cart_checkout: { en: 'Checkout', ru: 'Оформить' },
  acc_title: { en: 'Travel Profile', ru: 'Профиль' },
  acc_login: { en: 'Login / Register', ru: 'Вход / Регистрация' },
  acc_favorites: { en: 'Saved Dreams', ru: 'Избранное' },

  // Footer
  footer_copy: { en: '© 2024 Helios Travels. All rights reserved.', ru: '© 2024 Helios Travels. Все права защищены.' },
  footer_policy: { en: 'Privacy Policy', ru: 'Политика конфиденциальности' },
};

export const TOURS: Tour[] = [
  {
    id: '1',
    title: { en: 'Neon Tokyo Drift', ru: 'Токио Неон' },
    price: 2400,
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1000&auto=format&fit=crop',
    description: { en: 'Cyberpunk vibes, sushi masterclass, and hidden bars.', ru: 'Киберпанк атмосфера, мастер-класс суши и скрытые бары.' },
    duration: '10 Days',
    rating: 4.9,
    discount: 20,
    location: 'Japan',
    tags: ['City', 'Nightlife']
  },
  {
    id: '2',
    title: { en: 'Santorini Sunset', ru: 'Закат Санторини' },
    price: 1800,
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1000&auto=format&fit=crop',
    description: { en: 'White walls, blue domes, and private yacht tour.', ru: 'Белые стены, синие купола и тур на частной яхте.' },
    duration: '7 Days',
    rating: 5.0,
    location: 'Greece',
    tags: ['Beach', 'Romance']
  },
  {
    id: '3',
    title: { en: 'Bali Spirit', ru: 'Дух Бали' },
    price: 1200,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop',
    description: { en: 'Jungle swings, temples, and spiritual cleansing.', ru: 'Качели в джунглях, храмы и духовное очищение.' },
    duration: '14 Days',
    rating: 4.8,
    tags: ['Hot', 'Exotic'],
    location: 'Indonesia'
  },
  {
    id: '4',
    title: { en: 'Maldives Bliss', ru: 'Мальдивы' },
    price: 3500,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1000&auto=format&fit=crop',
    description: { en: 'Overwater bungalows with glass floors.', ru: 'Бунгало на воде со стеклянным полом.' },
    duration: '7 Days',
    rating: 5.0,
    tags: ['Luxury', 'Beach'],
    location: 'Maldives'
  },
  {
    id: '5',
    title: { en: 'Alps Ski Safari', ru: 'Лыжное Сафари Альпы' },
    price: 2100,
    image: 'https://images.unsplash.com/photo-1486175060793-e8d9bb5d13d7?q=80&w=1000&auto=format&fit=crop',
    description: { en: 'Three countries in 7 days on skis.', ru: 'Три страны за 7 дней на лыжах.' },
    duration: '7 Days',
    rating: 4.7,
    tags: ['Ski', 'Sport'],
    location: 'Switzerland'
  },
  {
    id: '6',
    title: { en: 'Cairo Mysteries', ru: 'Тайны Каира' },
    price: 900,
    image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?q=80&w=1000&auto=format&fit=crop',
    description: { en: 'Pyramids, Nile cruise, and ancient markets.', ru: 'Пирамиды, круиз по Нилу и древние рынки.' },
    duration: '5 Days',
    rating: 4.5,
    tags: ['History', 'Hot'],
    location: 'Egypt'
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'jp',
    name: { en: 'Japan', ru: 'Япония' },
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
    tourCount: 12,
    region: 'Asia'
  },
  {
    id: 'it',
    name: { en: 'Italy', ru: 'Италия' },
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&auto=format&fit=crop',
    tourCount: 8,
    region: 'Europe'
  },
  {
    id: 'id',
    name: { en: 'Indonesia', ru: 'Индонезия' },
    image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=800&auto=format&fit=crop',
    tourCount: 15,
    region: 'Asia'
  },
  {
    id: 'ch',
    name: { en: 'Switzerland', ru: 'Швейцария' },
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800&auto=format&fit=crop',
    tourCount: 5,
    region: 'Europe'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: { en: 'Top 5 Hidden Gems in Italy', ru: 'Топ 5 скрытых мест Италии' },
    excerpt: { en: 'Forget Rome and Venice. Discover the secret villages.', ru: 'Забудьте Рим и Венецию. Откройте секретные деревни.' },
    category: { en: 'Guides', ru: 'Гиды' },
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&auto=format&fit=crop',
    date: 'Oct 12, 2024',
    author: 'Sarah Jenkins'
  },
  {
    id: '2',
    title: { en: 'How to Pack Light for Asia', ru: 'Как собрать рюкзак в Азию' },
    excerpt: { en: 'Travel for a month with just one backpack.', ru: 'Путешествуйте месяц с одним рюкзаком.' },
    category: { en: 'Hacks', ru: 'Лайфхаки' },
    image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?q=80&w=800&auto=format&fit=crop',
    date: 'Sep 28, 2024',
    author: 'Mike Ross'
  },
  {
    id: '3',
    title: { en: 'Traveling with Kids: Survival Guide', ru: 'Путешествия с детьми' },
    excerpt: { en: 'Keep them happy and keep your sanity.', ru: 'Как сохранить рассудок и порадовать детей.' },
    category: { en: 'Family', ru: 'Семья' },
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop',
    date: 'Nov 01, 2024',
    author: 'Elena K.'
  },
  {
    id: '4',
    title: { en: 'Digital Nomad Visa Guide 2024', ru: 'Гид по визам для номадов 2024' },
    excerpt: { en: 'Best countries to work remotely from.', ru: 'Лучшие страны для удаленной работы.' },
    category: { en: 'Work', ru: 'Работа' },
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    date: 'Dec 15, 2024',
    author: 'Alex T.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    user: 'Alex K.',
    avatar: 'https://i.pravatar.cc/150?u=a',
    rating: 5,
    text: { en: 'Best trip of my life! The service was impeccable.', ru: 'Лучшая поездка в жизни! Сервис безупречен.' },
    tourName: { en: 'Bali Spirit', ru: 'Дух Бали' }
  },
  {
    id: '2',
    user: 'Maria S.',
    avatar: 'https://i.pravatar.cc/150?u=m',
    rating: 5,
    text: { en: 'Helios made everything so easy. Will return!', ru: 'Helios сделали все так просто. Вернусь!' },
    tourName: { en: 'Neon Tokyo', ru: 'Неоновый Токио' }
  }
];