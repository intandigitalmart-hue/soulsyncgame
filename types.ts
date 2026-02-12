
export enum CategoryType {
  PINK = 'PINK',
  PURPLE = 'PURPLE',
  ORANGE = 'ORANGE'
}

export interface QuestionCard {
  id: string;
  category: CategoryType;
  text: string;
}

export interface CategoryInfo {
  type: CategoryType;
  label: string;
  description: string;
  colorClass: string;
  bgGradient: string;
  borderColor: string;
  textColor: string;
}
