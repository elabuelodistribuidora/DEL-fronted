'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CarouselRow } from '@/components/home/product-carousel'
import { productsService } from '@/services/products.service'
import type { Product } from '@/types/product'

export function NewProducts() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    productsService
      .list({ isNew: true, limit: 12 })
      .then((res) => setProducts(res.data))
      .catch(() => setProducts([]))
  }, [])

  if (products.length === 0) return null

  return (
    <section className="overflow-hidden bg-background py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Novedades
            </p>
            <h2 className="mt-2 text-balance text-2xl font-bold text-foreground sm:text-3xl">
              Lo último que llegó
            </h2>
          </div>
          <Button variant="ghost" asChild className="text-primary">
            <Link href="/catalogo">
              Ver todo <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
      <div className="mt-8 px-4">
        <CarouselRow items={products} />
      </div>
    </section>
  )
}
