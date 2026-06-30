export interface Gig {
  id: string;
  tag: string;
  title: string;
  city: string;
  date: string;
  crowd: string;
  crowdNum: number;
  img: string;
  venueName: string;
  description: string;
  highlights: string[];
}

export interface EquipmentItem {
  id: string;
  num: string;
  title: string;
  description: string;
  category: string;
}

export interface ServiceItem {
  id: string;
  idx: string;
  title: string;
  description: string;
  details: string[];
}

export interface TourDate {
  date: string;
  title: string;
  city: string;
  capacity: string;
  status: 'Completed' | 'Upcoming' | 'Sold Out';
}
