import {IBase} from '../../interface/i-base';

export const MIN_PRICE: IBase[] = [
  {code: '500000', name: '500 ngàn'},
  {code: '1000000', name: 'Một triệu'},
  {code: '2000000', name: 'Hai triệu'},
  {code: '3000000', name: 'Ba triệu'},
  {code: '4000000', name: 'Bốn triệu'},
  {code: '10000000', name: 'Từ 5 triệu trở lên'}
];

export const MAX_PRICE: IBase[] = [
  {code: '2000000', name: 'Hai triệu'},
  {code: '3000000', name: 'Ba triệu'},
  {code: '4000000', name: 'Bốn triệu'},
  {code: '5000000', name: 'Năm Triệu'},
  {code: '6000000', name: 'Sáu triệu'},
  {code: '10000000', name: 'Từ 7 triệu trở lên'}
];

export const TYPE_SEARCH: IBase[] = [
  {code: 'owner', name: 'Chủ nhà'},
  {code: 'tenant', name: 'Người thuê nhà'},
];

export const USER_STATUS: IBase[] = [
  {code: '0', name: 'Đang hoạt động'},
  {code: '1', name: 'Tạm ngưng hoạt động'},
  {code: '2', name: 'Dừng hoạt động'},
];

export const emotionList = [
  { value: 'happy', label: 'Tích cực', icon: '😊' },
  { value: 'neutral', label: 'Trung lập', icon: '😐' },
  { value: 'anxious', label: 'Lo lắng', icon: '😰' },
  { value: 'fear', label: 'Sợ hãi', icon: '😱' },
  { value: 'greedy', label: 'Tham lam', icon: '😈' },
  { value: 'confident', label: 'Tự tin', icon: '😎' }
];



