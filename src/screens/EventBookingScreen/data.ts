import {
  faBook,
  faFootball,
  faMusic,
  faPalette,
  faPizzaSlice,
} from '@fortawesome/free-solid-svg-icons';

export type Category = {
  id?: number;
  name?: string;
  icon?: any;
  selected?: boolean;
};

export const dataArray: Category[] = [
  { id: 1, name: 'pizza', icon: faPizzaSlice, selected: false },
  { id: 2, name: 'football', icon: faFootball, selected: false },
  { id: 3, name: 'book', icon: faBook, selected: false },
  { id: 4, name: 'music', icon: faMusic, selected: false },
  { id: 5, name: 'palette', icon: faPalette, selected: false },
];
