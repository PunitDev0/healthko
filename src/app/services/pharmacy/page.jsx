'use client';

import Image from 'next/image';
import { useState } from 'react';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export default function PharmacyPage() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [sortOption, setSortOption] = useState('Price High to Low');

  const categories = [
    'Liver Care',
    'Cardiac Care',
    'Kidney Care',
    'Urinary Care',
    'Nasal Congestion',
    'Skin Infection',
    'Eye Condition',
  ];

  const products = [
    {
      id: 1,
      name: 'Medicine Name',
      company: 'By Company Name',
      category: 'Liver Care',
      originalPrice: 748,
      discountedPrice: 658,
      discount: 12,
      image:
        'https://imgs.search.brave.com/h-DhBWy9Enyvt94hDFMIxmfXeEN5nyyvYl_z1QwHEZo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAxLzg5LzgwLzE0/LzM2MF9GXzE4OTgw/MTQwOF9JWTR0QjVL/Z1ZTemtPVE11RDNG/T3Z5emlYbjI2cFA0/eC5qcGc',
      inStock: true,
    },
    {
      id: 2,
      name: 'Medicine Name',
      company: 'By Company Name',
      category: 'Cardiac Care',
      originalPrice: 748,
      discountedPrice: 658,
      discount: 12,
      image:
        'https://imgs.search.brave.com/h-DhBWy9Enyvt94hDFMIxmfXeEN5nyyvYl_z1QwHEZo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAxLzg5LzgwLzE0/LzM2MF9GXzE4OTgw/MTQwOF9JWTR0QjVL/Z1ZTemtPVE11RDNG/T3Z5emlYbjI2cFA0/eC5qcGc',
      inStock: true,
    },
    {
      id: 3,
      name: 'Medicine Name',
      company: 'By Company Name',
      category: 'Kidney Care',
      originalPrice: 748,
      discountedPrice: 658,
      discount: 12,
      image:
        'https://imgs.search.brave.com/h-DhBWy9Enyvt94hDFMIxmfXeEN5nyyvYl_z1QwHEZo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAxLzg5LzgwLzE0/LzM2MF9GXzE4OTgw/MTQwOF9JWTR0QjVL/Z1ZTemtPVE11RDNG/T3Z5emlYbjI2cFA0/eC5qcGc',
      inStock: true,
    },
  ];

  /* ---------------- HANDLERS ---------------- */

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 15000]);
  };

  /* ---------------- FILTER + SORT ---------------- */

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    const priceMatch =
      product.discountedPrice >= priceRange[0] &&
      product.discountedPrice <= priceRange[1];

    return categoryMatch && priceMatch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'Price High to Low') {
      return b.discountedPrice - a.discountedPrice;
    }
    if (sortOption === 'Price Low to High') {
      return a.discountedPrice - b.discountedPrice;
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 lg:px-0">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className="text-blue-600">
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/services" className="text-blue-600">
                Services
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-blue-700">
                Pharmacy
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col lg:flex-row lg:space-x-8">
          {/* FILTER SIDEBAR */}
          <aside className="w-full lg:w-64 mb-8 lg:mb-0">
            <Card>
              <CardContent className="p-6 space-y-6">
                <div className="flex justify-between items-center">
                  <Badge className="">
                    {selectedCategories.length} Filters Applied
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAllFilters}
                    className=""
                  >
                    Clear all
                  </Button>
                </div>

                {/* Categories */}
                <div className="space-y-3">
                  <Label className="text-base font-semibold ">
                    Category
                  </Label>

                  {categories.map((category) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox
                        id={category}
                        checked={selectedCategories.includes(category)}
                        onCheckedChange={() => toggleCategory(category)}
                      />
                      <label
                        htmlFor={category}
                        className={`text-sm cursor-pointer ${
                          selectedCategories.includes(category)
                            ? 'font-semibold'
                            : ''
                        }`}
                      >
                        {category}
                      </label>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <Label className="text-base font-semibold ">
                    Price
                  </Label>

                  <div className="flex justify-between text-xs ">
                    <span>₹0</span>
                    <span>₹15,000</span>
                  </div>

                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={15000}
                    step={100}
                  />

                  <div className="flex space-x-3">
                    <Input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([+e.target.value, priceRange[1]])
                      }
                      className="h-8 border-blue-300"
                    />
                    <Input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], +e.target.value])
                      }
                      className="h-8 border-blue-300"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* MAIN CONTENT */}
          <main className="flex-1">
            <div className="flex flex-col sm:flex-row justify-between mb-6 gap-4">
              <CardTitle className="text-2xl font-bold ">
                Medicines
              </CardTitle>

              <Select value={sortOption} onValueChange={setSortOption}>
                <SelectTrigger className="w-[200px] border-blue-300">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Price High to Low">
                    Price High to Low
                  </SelectItem>
                  <SelectItem value="Price Low to High">
                    Price Low to High
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((product) => (
                <Card
                  key={product.id}
                  className="hover:shadow-lg transitio sm:p-2"
                >
                  <div className="relative h-48 bg-muted">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover rounded-xl"
                    />
                  </div>

                  <CardHeader className="p-0 mt-3">
                    <CardTitle className="text-lg ">
                      {product.name}
                    </CardTitle>
                    <CardDescription className="">
                      {product.company}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0 mt-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold ">
                        ₹{product.discountedPrice}
                      </span>
                      <span className="line-through text-sm text-gray-400">
                        ₹{product.originalPrice}
                      </span>
                      <Badge className="bg-blue-100 text-blue-700">
                        {product.discount}% off
                      </Badge>
                    </div>
                  </CardContent>

                  <CardFooter className="mt-4 p-0">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
