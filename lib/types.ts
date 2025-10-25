export interface Car {
  id: string
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  transmission: "Manual" | "Automática"
  fuelType: "Gasolina" | "Diésel" | "Eléctrico" | "Híbrido"
  color: string
  description: string
  images: string[]
  location: string
  sellerId: string
  sellerName: string
  sellerPhone: string
  createdAt: Date
  featured?: boolean
}

export interface User {
  id: string
  email: string
  name: string
  phone: string
  createdAt: Date
}
