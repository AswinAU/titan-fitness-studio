import {
  Activity,
  BadgeCheck,
  Bolt,
  Dumbbell,
  Flame,
  HeartPulse,
  Medal,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  Users,
} from 'lucide-react';

export const imageUrls = {
  hero:
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2200&q=85',
  about:
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1600&q=85',
  lifestyle:
    'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1500&q=85',
  trainingFloor:
    'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1400&q=85',
  recovery:
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=85',
  boxing:
    'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1400&q=85',
  strength:
    'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1400&q=85',
  contact:
    'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1600&q=85',
};

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Membership', href: '/membership' },
  { label: 'Trainers', href: '/trainers' },
  { label: 'Contact', href: '/contact' },
];

export const highlights = [
  {
    title: 'Strength Lab',
    text: 'Elite racks, calibrated plates, turf lanes, and coach-led progressions for serious strength.',
    icon: Dumbbell,
  },
  {
    title: 'Conditioning Zone',
    text: 'HIIT, sled pushes, assault bikes, boxing rounds, and metabolic finishers built for momentum.',
    icon: Bolt,
  },
  {
    title: 'Recovery Lounge',
    text: 'Mobility sessions, guided cooldowns, and recovery tools that keep training sustainable.',
    icon: HeartPulse,
  },
];

export const experienceModes = [
  {
    name: 'Strength Lab',
    label: 'Private strength floor',
    time: '05:30 AM',
    coach: 'Maya Brooks',
    capacity: 72,
    intensity: 'Controlled power',
    image: imageUrls.strength,
    icon: Dumbbell,
    note: 'Paused tempo work, calibrated plates, and coach-led bar speed checks.',
  },
  {
    name: 'Metcon Suite',
    label: 'Conditioning circuit',
    time: '06:15 PM',
    coach: 'Jordan Kim',
    capacity: 84,
    intensity: 'High-output rounds',
    image: imageUrls.boxing,
    icon: Bolt,
    note: 'Sled pushes, boxing rounds, bikes, and finishers tuned to your output zone.',
  },
  {
    name: 'Recovery Ritual',
    label: 'Mobility and reset',
    time: '08:00 PM',
    coach: 'Elena Torres',
    capacity: 48,
    intensity: 'Downshift and restore',
    image: imageUrls.recovery,
    icon: HeartPulse,
    note: 'Guided mobility, breath work, and recovery tools that keep intensity sustainable.',
  },
];

export const studioMoments = [
  {
    title: 'Concierge Check-In',
    text: 'Fast towel handoff, class confirmation, and coach notes before you step onto the floor.',
    metric: '02 min',
    label: 'arrival flow',
    icon: BadgeCheck,
  },
  {
    title: 'Performance Tracking',
    text: 'Strength, conditioning, and recovery markers are reviewed monthly with a coach.',
    metric: '96%',
    label: 'retention',
    icon: Activity,
  },
  {
    title: 'Recovery Lounge',
    text: 'Cooldown rituals, mobility support, and premium amenities are built into the rhythm.',
    metric: '24/7',
    label: 'app access',
    icon: Sparkles,
  },
];

export const whyChoose = [
  {
    title: 'Coach-built programming',
    text: 'Every member gets a plan that matches their goals, experience, and weekly rhythm.',
    icon: ShieldCheck,
  },
  {
    title: 'Small group energy',
    text: 'Train with focus, accountability, and atmosphere without getting lost in a crowd.',
    icon: Users,
  },
  {
    title: 'Premium equipment',
    text: 'From competition benches to smart cardio stations, every corner is built to perform.',
    icon: Medal,
  },
  {
    title: 'Results tracking',
    text: 'Monthly assessments, strength benchmarks, and habit reviews keep progress visible.',
    icon: Activity,
  },
];

export const stats = [
  { value: 12, suffix: '+', label: 'Years coaching' },
  { value: 1800, suffix: '+', label: 'Members transformed' },
  { value: 42, suffix: '', label: 'Weekly classes' },
  { value: 96, suffix: '%', label: 'Member retention' },
];

export const testimonials = [
  {
    name: 'Ariana Patel',
    role: 'Founder, morning member',
    quote:
      'Titan feels like training inside a performance studio. The coaching is precise, the music hits, and the progress is real.',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Marcus Reed',
    role: 'Hybrid athlete',
    quote:
      'I joined for strength and stayed for the community. The Pro plan gave me structure without making fitness feel complicated.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Leah Morgan',
    role: 'Elite member',
    quote:
      'The trainers understand busy schedules. I am stronger, leaner, and more consistent than I have ever been.',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80',
  },
];

export const plans = [
  {
    name: 'Basic',
    price: '$39',
    cadence: '/month',
    description: 'A confident start for independent gym training.',
    features: ['Full gym access', 'Locker room access', 'Monthly body scan', 'Open gym hours'],
    icon: Flame,
  },
  {
    name: 'Pro',
    price: '$79',
    cadence: '/month',
    description: 'The best blend of coaching, classes, and accountability.',
    features: ['Everything in Basic', 'Unlimited group classes', 'Quarterly goal review', 'Nutrition starter guide'],
    icon: Trophy,
    recommended: true,
  },
  {
    name: 'Elite',
    price: '$149',
    cadence: '/month',
    description: 'High-touch training for ambitious transformation goals.',
    features: ['Everything in Pro', '4 personal training sessions', 'Recovery lounge access', 'Priority class booking'],
    icon: Sparkles,
  },
];

export const trainers = [
  {
    name: 'Maya Brooks',
    specialty: 'Strength and Olympic lifting',
    bio: 'A national-level lifting coach known for technical detail, calm confidence, and measurable strength cycles.',
    image:
      'https://images.unsplash.com/photo-1609899464726-209befaac5e8?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Jordan Kim',
    specialty: 'HIIT and athletic conditioning',
    bio: 'Jordan builds fast, gritty sessions that improve endurance, speed, and body composition without wasted reps.',
    image:
      'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Elena Torres',
    specialty: 'Mobility and corrective training',
    bio: 'Elena helps members move better, recover faster, and train hard with fewer setbacks.',
    image:
      'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Andre Wilson',
    specialty: 'Boxing and fat-loss coaching',
    bio: 'Andre blends boxing fundamentals with sharp conditioning blocks for high-energy, confidence-building workouts.',
    image:
      'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?auto=format&fit=crop&w=900&q=85',
  },
];

export const galleryImages = [
  { src: imageUrls.trainingFloor, alt: 'Titan Fitness Studio strength floor' },
  { src: imageUrls.boxing, alt: 'Boxing conditioning class' },
  { src: imageUrls.recovery, alt: 'Recovery and mobility training' },
  { src: imageUrls.strength, alt: 'Strength training athlete' },
];

export const openingHours = [
  { day: 'Monday - Friday', time: '5:00 AM - 10:00 PM' },
  { day: 'Saturday', time: '6:00 AM - 8:00 PM' },
  { day: 'Sunday', time: '7:00 AM - 6:00 PM' },
];

export const contactMethods = {
  phone: '+1 (415) 555-0198',
  email: 'hello@titanfitness.studio',
  address: '128 Iron Avenue, San Francisco, CA',
};

export const featureBadges = ['Strength', 'HIIT', 'Boxing', 'Mobility', 'Recovery', 'Nutrition'];

export const promisePoints = [
  'No overcrowded training floor',
  'Coach check-ins every month',
  'Clean locker rooms and towel service',
  'Flexible class schedule for busy professionals',
];

export const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
];

export const values = [
  {
    title: 'Train with intent',
    text: 'Every session has a purpose, whether you are building max strength, improving mobility, or sharpening conditioning.',
    icon: Timer,
  },
  {
    title: 'Earn confidence',
    text: 'We pair challenging training with expert coaching so members leave each session more capable than they arrived.',
    icon: BadgeCheck,
  },
];
