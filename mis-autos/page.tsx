"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockCars } from "@/lib/mock-data"
import { Plus, Edit, Trash2, Eye, MapPin, Calendar, Gauge } from "lucide-react"

export default function MisAutosPage() {
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  // Filtrar autos del usuario actual (simulación)
  const userCars = mockCars.filter((car) => car.sellerId === user?.id)

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Mis Autos</h1>
            <p className="text-muted-foreground">Administra tus anuncios publicados</p>
          </div>
          <Link href="/vender">
            <Button size="lg">
              <Plus className="h-4 w-4 mr-2" />
              Publicar Nuevo Auto
            </Button>
          </Link>
        </div>

        {userCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userCars.map((car) => (
              <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-48 bg-muted">
                  <Image
                    src={car.images[0] || "/placeholder.svg?height=200&width=300"}
                    alt={`${car.brand} ${car.model}`}
                    fill
                    className="object-cover"
                  />
                  {car.featured && <Badge className="absolute top-2 right-2 bg-primary">Destacado</Badge>}
                  <Badge className="absolute top-2 left-2 bg-green-600">Activo</Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-lg mb-1">
                    {car.brand} {car.model}
                  </h3>
                  <p className="text-2xl font-bold text-primary mb-3">${car.price.toLocaleString("es-MX")}</p>
                  <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{car.year}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Gauge className="h-4 w-4" />
                      <span>{car.mileage.toLocaleString()} km</span>
                    </div>
                    <div className="flex items-center gap-1 col-span-2">
                      <MapPin className="h-4 w-4" />
                      <span>{car.location}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex gap-2">
                  <Link href={`/comprar/${car.id}`} className="flex-1">
                    <Button variant="outline" className="w-full bg-transparent">
                      <Eye className="h-4 w-4 mr-2" />
                      Ver
                    </Button>
                  </Link>
                  <Button variant="outline" size="icon" className="bg-transparent">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="text-destructive hover:text-destructive bg-transparent"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-16">
            <CardContent>
              <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No tienes autos publicados</h3>
              <p className="text-muted-foreground mb-6">Comienza a vender publicando tu primer auto</p>
              <Link href="/vender">
                <Button size="lg">
                  <Plus className="h-4 w-4 mr-2" />
                  Publicar mi Primer Auto
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Estadísticas */}
        {userCars.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Anuncios Activos</p>
                    <p className="text-3xl font-bold">{userCars.length}</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Eye className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Vistas Totales</p>
                    <p className="text-3xl font-bold">{userCars.length * 127}</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-full">
                    <Eye className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Contactos Recibidos</p>
                    <p className="text-3xl font-bold">{userCars.length * 8}</p>
                  </div>
                  <div className="bg-purple-100 p-3 rounded-full">
                    <Eye className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
