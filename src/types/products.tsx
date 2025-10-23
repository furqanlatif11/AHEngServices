export interface Product {
  id: string
  name: string
  category?: string | null
  price: number
  description?: string | null
  supplier?: string
  location?: string
  condition?: string
  inStock: boolean
}