import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function CheckoutSummarySidebar({ currentStep, subtotal, discount, total, itemCount, onNext,handleConfirmAndPay,loading }) {
    return (
        <div className="lg:col-span-1">
            <Card className="sticky top-32 shadow-2xl border-0">
                <CardContent className="p-8 space-y-8">
                    <h3 className="text-2xl font-bold">Order Summary</h3>
                    <Separator />
                    <div className="space-y-4">
                        <div className="flex justify-between text-lg">
                            <span>Subtotal ({itemCount} items)</span>
                            <span>₹{subtotal}</span>
                        </div>
                        {discount > 0 && (
                            <div className="flex justify-between text-lg text-green-600 font-medium">
                                <span>Discount</span>
                                <span>-₹{discount}</span>
                            </div>
                        )}
                        <Separator />
                        <div className="flex justify-between text-2xl font-bold">
                            <span>Total</span>
                            <span className="text-blue-600">₹{total}</span>
                        </div>
                    </div>
                    {currentStep < 3 ? (
                        <Button
                            size="lg"
                            onClick={onNext}
                            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold text-xl py-9 rounded-full shadow-2xl"
                        >
                            Next
                            <ChevronRight className="ml-3 w-7 h-7" />
                        </Button>
                    ) : (
                        <Button
                            size="lg"
                            onClick={handleConfirmAndPay}
                            // disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl py-9 rounded-full shadow-2xl"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                                    Processing Payment...
                                </>
                            ) : (
                                "Confirm & Pay"
                            )}
                        </Button>
                    )}
                    <p className="text-center text-sm text-gray-500">
                        By continuing, you accept our{" "}
                        <Link href="/terms" className="underline">T&C</Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="underline">Privacy Policy</Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}