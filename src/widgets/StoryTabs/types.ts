
export interface IProps {
  // количество табов
  amount: number
  activeTab: number
  // коллбэк при окончании сторисов
  onTabsOver: () => void
  // коллбэк при окончании сториса
  onTabOver: () => void
  // продолжительность сториса
  duration?: number
}