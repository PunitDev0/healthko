'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Clock, Minus, Plus, ShoppingCart } from 'lucide-react';

import { useCategoryBySlug } from '@/lib/queries/useCategoryBySlug';
import { useSubCategories } from '@/lib/queries/useSubCategories';
import { useServices } from '@/lib/queries/useServices';
import {
  useCart,
  useAddToCart,
  useUpdateCartItem,
  useRemoveFromCart,
} from '@/lib/queries/useCart';
import { useAuth } from '@/context/AuthContext';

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

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export default function HomeServicesPage() {
  const CATEGORY_SLUG = 'home-visit';
  const LIMIT = 6;

  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [sortOption, setSortOption] = useState('price_desc');
  const [page, setPage] = useState(1);

  const { user } = useAuth();
  const isAuthenticated = !!user;

  const { data: cartData, isLoading: cartLoading } = useCart(isAuthenticated);
  const cartItems = cartData?.items || [];

  const addMutation = useAddToCart();
  const updateMutation = useUpdateCartItem();
  const removeMutation = useRemoveFromCart();

  useEffect(() => {
    setPage(1);
  }, [selectedSubCategory, sortOption]);

  const { data: category } = useCategoryBySlug(CATEGORY_SLUG);
  const { data: subCatData } = useSubCategories(category?._id);
  const subCategories = subCatData?.subCategories || [];

  const { data, isLoading, error } = useServices({
    categoryId: category?._id,
    subCategoryId: selectedSubCategory,
    sort: sortOption,
    page,
    limit: LIMIT,
  });

  const services = data?.services || [];
  const pagination = data?.pagination;

  const getQuantityInCart = (serviceId) => {
    const item = cartItems.find((i) => i.service._id === serviceId);
    return item ? item.quantity : 0;
  };

  const handleIncrease = (serviceId) => {
    if (!isAuthenticated) {
      alert('Please log in to add services');
      return;
    }
    const currentQty = getQuantityInCart(serviceId);
    if (currentQty === 0) {
      addMutation.mutate({ serviceId, quantity: 1 });
    } else {
      updateMutation.mutate({ serviceId, quantity: currentQty + 1 });
    }
  };

  const handleDecrease = (serviceId) => {
    const currentQty = getQuantityInCart(serviceId);
    if (currentQty <= 1) {
      removeMutation.mutate(serviceId);
    } else {
      updateMutation.mutate({ serviceId, quantity: currentQty - 1 });
    }
  };

  const isMutating = () => addMutation.isPending || updateMutation.isPending || removeMutation.isPending;

  const formatDuration = (minutes) => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins === 0 ? `${hours} hour${hours > 1 ? 's' : ''}` : `${hours}h ${mins}m`;
    }
    return `${minutes} mins`;
  };

  if (isLoading || cartLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Loading services...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Failed to load services.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-24 max-w-7xl">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Home Services</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Filter Sidebar */}
          <aside className="hidden lg:block lg:w-64 shrink-0">
            <div className="sticky top-28">
              <Card className="shadow-sm">
                <CardContent className="p-6 space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg">Filters</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedSubCategory(null);
                        setSortOption('price_desc');
                      }}
                    >
                      Clear All
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <p className="font-medium text-sm text-gray-700">Service Type</p>
                    {subCategories.map((sub) => (
                      <div key={sub._id} className="flex items-center gap-3">
                        <Checkbox
                          checked={selectedSubCategory === sub._id}
                          onCheckedChange={(checked) =>
                            setSelectedSubCategory(checked ? sub._id : null)
                          }
                        />
                        <label className="text-sm cursor-pointer text-gray-700">{sub.name}</label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <h1 className="text-3xl font-bold text-gray-900">
                {category?.name || 'Home Visit Services'}
              </h1>

              <Select value={sortOption} onValueChange={setSortOption}>
                <SelectTrigger className="w-full sm:w-56">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {services.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-xl text-gray-500">
                  No services found matching your filters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => {
                  const qty = getQuantityInCart(service._id);
                  const loading = isMutating();
                  const totalDuration = service.duration * qty;

                  return (
                    <Card
                      key={service._id}
                      className="overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col"
                    >
                      <div className="relative h-48">
                        <Image
                          src={service.image || '/placeholder-service.jpg'}
                          alt={service.name}
                          fill
                          className="object-cover"
                        />
                        <Badge className="absolute top-3 right-3" variant="secondary">
                          Home Visit
                        </Badge>
                      </div>

                      <CardContent className="p-2">
                        <CardTitle className="text-lg line-clamp-2">{service.name}</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                          <Clock className="h-4 w-4" />
                          <span>{formatDuration(service.duration)} per session</span>
                        </div>
                        {service.subCategory && (
                          <CardDescription className="mt-2">
                            {service.subCategory.name}
                          </CardDescription>
                        )}
                        <div className='flex items-center justify-between'>
                          <div className="flex-1 flex flex-col justify-between">
                              <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold text-blue-600">
                                  ₹{service.price}
                                </span>
                              </div>
                          </div>
                          <CardFooter className="p-0 flex flex-col items-center">
                           
                            {qty === 0 ? (
                              <Button
                                className="w-full bg-blue-600 hover:bg-blue-700 font-medium text-base py-5"
                                onClick={() => handleIncrease(service._id)}
                                disabled={loading}
                              >
                                {loading ? (
                                  'Adding...'
                                ) : (
                                  <>
                                    <ShoppingCart className="mr-2 h-5 w-5" />
                                    Add to Cart
                                  </>
                                )}
                              </Button>
                            ) : (
                              <div className="w-full flex justify-center">
                                <div className="flex items-center bg-blue-600 text-white rounded-full overflow-hidden shadow-md">
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-6 w-6 hover:bg-blue-700"
                                    onClick={() => handleDecrease(service._id)}
                                    disabled={loading}
                                  >
                                    <Minus className="h-5 w-5" />
                                  </Button>

                                  <span className=" font-bold text-lg min-w-16 text-center">
                                    {loading ? '...' : qty}
                                  </span>

                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-6 w-6 hover:bg-blue-700"
                                    onClick={() => handleIncrease(service._id)}
                                    disabled={loading}
                                  >
                                    <Plus className="h-5 w-5" />
                                  </Button>
                                </div>
                              </div>
                            )}
                          </CardFooter>
                        </div>
                          
                      </CardContent>


                    </Card>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {pagination?.totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-12">
                <Button
                  variant="outline"
                  disabled={page === 1}
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                >
                  Previous
                </Button>

                <span className="text-sm font-medium text-gray-700">
                  Page {pagination.page} of {pagination.totalPages}
                </span>

                <Button
                  variant="outline"
                  disabled={page === pagination.totalPages}
                  onClick={() => setPage(p => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}