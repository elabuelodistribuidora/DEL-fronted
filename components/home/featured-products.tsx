'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CarouselRow } from '@/components/home/product-carousel'
import { productsService } from '@/services/products.service'
import type { Product } from '@/types/product'

export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    productsService
      .list({ featured: true, limit: 12 })
      .then((res) => setProducts(res.data))
      .catch(() => setProducts([]))
  }, [])

  if (products.length === 0) return null

  const row1 = products.filter((_, i) => i % 2 === 0)
  const row2 = products.filter((_, i) => i % 2 !== 0)

  return (
    <section className="overflow-hidden bg-background py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Destacados
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold text-foreground sm:text-3xl">
              Productos destacados
            </h2>
          </div>
          <Button variant="ghost" asChild className="text-primary">
            <Link href="/catalogo">
              Ver todo <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
      <div className="mt-8 space-y-4 px-4">
        <CarouselRow items={row1} />
        {row2.length > 0 && <CarouselRow items={row2} reverse />}
      </div>
    </section>
  )
}
