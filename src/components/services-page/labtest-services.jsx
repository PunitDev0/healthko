// pages/index.js or app/page.js (depending on Next.js version)
// Assuming Next.js 13+ with app router, but works in pages too.
// Tailwind CSS is assumed to be set up in your project.

import { ArrowBigRight, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function LabTestsServices() {
    const mainCategories = [
        { title: 'Fever & flu', img: '/assets/Lab Test/Fever & Flu.png' },
        { title: 'Diabetes care', img: '/assets/Lab Test/Diabetes Care.png' },
        { title: 'Vitamin levels', img: '/assets/Lab Test/Vitamins Level.png' },
        { title: 'Heart health', img: '/assets/Lab Test/Heart health.png' },
        { title: 'Kidney health', img: '/assets/Lab Test/Kidney health.png' },
        { title: 'Liver care', img: '/assets/Lab Test/Liver Health.png' },
        { title: 'Thyroid care', img: '/assets/Lab Test/Thyroid Care.png' },
        { title: 'Pregnancy', img: '/assets/Lab Test/Pregnancy.png' },
        { title: 'Immunity tests', img: '/assets/Lab Test/Immunity tests.png' },
        { title: 'Joint pains', img: '/assets/Lab Test/Joint Pain.png' },
        { title: 'Allergies', img: '/assets/Lab Test/Allergies.png' },
        { title: 'Hormone checks', img: '/assets/Lab Test/Hormone checks.png' },
        { title: 'Cancer screening', img: '/assets/Lab Test/Cancer Screening.png' },
        { title: 'Iron studies', img: '/assets/Lab Test/Iron Studies.png' },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="bg-white px-6 py-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800">Book Lab Test Online with HealthKo</h1>
                    <a href="#" className="text-blue-600 hover:underline text-sm">View more →</a>
                </div>
            </div>

            {/* Health Categories Grid */}
            <div className="px-6 py-8">
                <div className="grid grid-cols-6 gap-6 mb-8">
                    {mainCategories.map((cat, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <div className="w-32 h-32 bg-blue-50 rounded-lg  relative mb-2">
                                <Image
                                    src={cat.img}
                                    alt={cat.title}
                                    fill
                                    className="object-contain rounded"
                                />
                            </div>
                            <h3 className="text-sm font-medium text-gray-700">{cat.title}</h3>
                        </div>
                    ))}
                </div>

                {/* Easy ways to book */}
                <div className="mb-8">
                    <h2 className="text-xl font-semibold mb-4">Easy ways to book a test</h2>
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium flex items-center gap-2">
                        <span className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-blue-500 font-bold">↑</span>
                        Upload Prescription
                        <span className="ml-2 rounded-full bg-blue-100">
                            <ArrowRight size={16} className="text-blue-600" />
                        </span>
                        <Image
                            src={'/assets/Frame 40.png'}
                            alt={'Upload Prescription'}
                            width={50}
                            height={50}
                            className="object-contain rounded"
                        />
                    </button>
                </div>

                {/* Recommended Checkups for Men */}
                <div className="mb-12">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold">Recommended Checkups for Men</h2>
                        <p className="text-sm text-gray-600">Curated by Doctors for you</p>
                    </div>
                    <div className="flex gap-6">
                        <div className="bg-blue-50 rounded-lg p-4 text-center flex-1 relative">
                            <div className="w-full h-40 bg-blue-200 rounded-lg relative mb-2">
                                <Image
                                    src="/assets/Under25.png"
                                    alt="Under 25 years"
                                    fill
                                    className="object-contain rounded"
                                />
                            </div>
                            <div className="absolute top-2 left-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">♂</div>
                            <h3 className="text-sm font-medium bg-white border border-blue-200 rounded-2xl text-gray-700">Under 25 years</h3>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-4 text-center flex-1 relative">
                            <div className="w-full bg-blue-200 rounded-lg h-40 relative mb-2">
                                <Image
                                    src="/assets/Under25-30.png"
                                    alt="25-50 years"
                                    fill
                                    className="object-contain rounded"
                                />
                            </div>
                            <div className="absolute top-2 left-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">♂</div>
                            <h3 className="text-sm font-medium bg-white border border-blue-200 rounded-2xl text-gray-700">25-50 years</h3>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-4 text-center flex-1 relative">
                            <div className="w-full bg-blue-200 rounded-lg h-40 relative mb-2">
                                <Image
                                    src="/assets/Above50.png"
                                    alt="Above 50 years"
                                    fill
                                    className="object-contain rounded"
                                />
                            </div>
                            <div className="absolute top-2 left-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">♂</div>
                            <h3 className="text-sm font-medium bg-white border border-blue-200 rounded-2xl text-gray-700">Above 50 years</h3>
                        </div>
                        <div className="bg-blue-500 rounded-lg p-4 text-center flex-1">
                            <div className="w-12 h-12 bg-white rounded-full mx-auto mb-2 flex items-center justify-center text-blue-500 font-bold">ℹ</div>
                            <h3 className="text-white text-sm font-medium">Find More<br />Packages</h3>
                        </div>
                    </div>
                </div>

                {/* Recommended Checkups for Women */}
                <div className="mb-12">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold">Recommended Checkups for Women</h2>
                        <p className="text-sm text-gray-600">Curated by Doctors for you</p>
                    </div>
                    <div className="flex gap-6">
                        <div className="bg-blue-50 rounded-lg p-4 text-center flex-1 relative">
                            <div className="w-full h-40 bg-blue-200 rounded-lg relative mb-2">
                                <Image
                                    src="/assets/WomenUnder25.png"
                                    alt="Under 25 years"
                                    fill
                                    className="object-contain rounded"
                                />
                            </div>
                            <div className="absolute top-2 left-2 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs">♀</div>
                            <h3 className="text-sm font-medium bg-white border border-blue-200 rounded-2xl text-gray-700">Under 25 years</h3>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-4 text-center flex-1 relative">
                            <div className="w-full h-40 relative bg-blue-200 rounded-lg mb-2">
                                <Image
                                    src="/assets/WomenUnder25-30.png"
                                    alt="25-50 years"
                                    fill
                                    className="object-contain rounded"
                                />
                            </div>
                            <div className="absolute top-2 left-2 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs">♀</div>
                            <h3 className="text-sm font-medium bg-white border border-blue-200 rounded-2xl text-gray-700">25-50 years</h3>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-4 text-center flex-1 relative">
                            <div className="w-full h-40 relative bg-blue-200 rounded-lg mb-2">
                                <Image
                                    src="/assets/WomenAbove50.png"
                                    alt="Above 50 years"
                                    fill
                                    className="object-contain rounded"
                                />
                            </div>
                            <div className="absolute top-2 left-2 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs">♀</div>
                            <h3 className="text-sm font-medium bg-white border border-blue-200 rounded-2xl text-gray-700">Above 50 years</h3>
                        </div>
                        <div className="bg-blue-500 rounded-lg p-4 text-center flex-1">
                            <div className="w-12 h-12 bg-white rounded-full mx-auto mb-2 flex items-center justify-center text-blue-500 font-bold">♀</div>
                            <h3 className="text-white text-sm font-medium">Find More<br />Women's Care<br />Packages</h3>
                        </div>
                    </div>
                </div>

               

                {/* Footer Note */}
                <div className="bg-blue-50 rounded-lg p-6 text-center border border-blue-200">
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">✓</div>
                        <p className="text-sm text-gray-700">We ensure top-quality, well-vetted content</p>
                    </div>
                    <p className="text-sm text-gray-600">Reviewed by experts to guarantee accuracy and reliability.</p>
                    <a href="#" className="text-blue-600 hover:underline text-sm mt-2 block">Want to know how we do it? →</a>
                </div>
            </div>
        </div>
    );
}