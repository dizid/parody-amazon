export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  reviews: number
  rating: number
  deliveryTime: string
  badges?: string[]
  topReview?: string
  perUnit?: string
  subscription?: string
  specifications?: string[]
  warning?: string
  footnote?: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface DeliveryOption {
  id: string
  name: string
  time: string
  price: string
  description: string
}

export interface Fee {
  name: string
  amount: number
  reason: string
}

export interface Category {
  id: string
  name: string
  icon: string
  subcategories?: string[]
}

export interface Review {
  id: string
  title: string
  body: string
  author: string
  verified: string
  rating: number
  helpful: number
}
