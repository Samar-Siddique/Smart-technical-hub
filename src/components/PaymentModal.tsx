import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
    Elements,
    CardNumberElement,
    CardExpiryElement,
    CardCvcElement,
    useStripe,
    useElements,
} from "@stripe/react-stripe-js";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Lock, Tag, CheckCircle } from "lucide-react";
import config from "@/config";

// Initialize Stripe from centralized config
const stripePromise = loadStripe(config.stripe.publicKey);

const CheckoutForm = ({ amount, onSuccess, onClose, courseTitle, enableDiscount = true, installmentTotal }: { amount: number, onSuccess: () => void, onClose: () => void, courseTitle: string, enableDiscount?: boolean, installmentTotal?: number }) => {
    const stripe = useStripe();
    const elements = useElements();

    // Detect dark mode to sets Stripe input text color
    const isDarkMode = document.documentElement.classList.contains('dark');

    const inputStyle = {
        base: {
            fontSize: "16px",
            color: isDarkMode ? "#ffffff" : "#18181b",
            "::placeholder": {
                color: "#a1a1aa",
            },
        },
        invalid: {
            color: "#ef4444",
        },
    };

    const [error, setError] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);
    const [step, setStep] = useState(1); // Step 1: Details, Step 2: Payment

    // Payment Mode State
    const [paymentMode, setPaymentMode] = useState<'full' | 'installment'>('full');
    const [installmentAmount, setInstallmentAmount] = useState<number | string>(""); // Empty by default

    // Calculate Discount if enabled
    const discountPercentage = enableDiscount ? 25 : 0;
    const fullPriceWithDiscount = Math.round(amount * (100 - discountPercentage) / 100);

    // Determine the total price reference based on mode
    const totalReferencePrice = paymentMode === 'installment' && installmentTotal ? installmentTotal : fullPriceWithDiscount;

    // User Details State
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    // Enrollment Check State
    const [existingEnrollment, setExistingEnrollment] = useState<any>(null);
    const [checkingEnrollment, setCheckingEnrollment] = useState(false);

    const checkEnrollmentStatus = async (emailToCheck: string) => {
        if (!emailToCheck || !emailToCheck.includes('@')) return;
        setCheckingEnrollment(true);
        try {
            const response = await fetch(`${config.apiBaseUrl}/check-enrollment?email=${encodeURIComponent(emailToCheck)}&courseTitle=${encodeURIComponent(courseTitle)}`);
            if (response.ok) {
                const data = await response.json();
                setExistingEnrollment(data.enrolled ? data : null);

                // If provided returning balance, pre-fill installment amount, but allow edits.
                if (data.enrolled && data.status === 'partial_paid') {
                    // Do NOT force paymentMode to 'full'. 
                    // Just rely on isPayingRemaining.
                    // Pre-fill the input with the remaining amount as a convenience, but let them change it.
                    setInstallmentAmount(data.remaining);
                }
            }
        } catch (error) {
            console.error("Failed to check enrollment", error);
        } finally {
            setCheckingEnrollment(false);
        }
    };

    // Derived State for Logic
    const isPayingRemaining = existingEnrollment?.status === 'partial_paid' && existingEnrollment?.remaining > 0;
    const isFullyPaid = existingEnrollment?.status === 'fully_paid' || (existingEnrollment?.enrolled && existingEnrollment?.remaining === 0);
    // Determines the actual money leaving the user's pocket
    // Determines the actual money leaving the user's pocket
    const amountToCharge = isPayingRemaining
        ? (Number(installmentAmount) || 0)
        : (paymentMode === 'full' ? fullPriceWithDiscount : Number(installmentAmount) || 0);

    const handleNext = async () => {
        if (!name || !email || !phone) {
            setError("Please fill in all user details (Name, Email, Phone).");
            return;
        }
        setError(null);
        await checkEnrollmentStatus(email);
        setStep(2);
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (isFullyPaid) return;

        if (!stripe || !elements) {
            return;
        }

        const installmentAmountNum = Number(installmentAmount);

        // Validation only applies if NOT paying off a remaining balance
        if (!isPayingRemaining) {
            if (paymentMode === 'installment' && installmentAmountNum < 1) {
                setError("Minimum installment amount is AED 1");
                return;
            }
            if (paymentMode === 'installment' && installmentAmountNum > totalReferencePrice) {
                setError(`Amount cannot exceed the total price of AED ${totalReferencePrice}`);
                return;
            }
        } else {
            // Validation for returning users (paying remaining balance)
            if (installmentAmountNum > existingEnrollment.remaining) {
                setError(`Amount cannot exceed the remaining balance of AED ${existingEnrollment.remaining.toLocaleString()}`);
                return;
            }
            // Optional: Enforce a minimum for subsequent payments too, unless remaining is small
            if (installmentAmountNum < 1 && existingEnrollment.remaining > 1) {
                setError("Minimum payment amount is AED 1");
                return;
            }
            if (installmentAmountNum <= 0) {
                setError("Please enter a valid amount");
                return;
            }

            // Ensure the user doesn't leave a tiny balance that they can't pay later (less than min installment)
            const futureRemaining = existingEnrollment.remaining - installmentAmountNum;
            if (futureRemaining > 0 && futureRemaining < 1) {
                setError(`This payment would leave a balance of AED ${futureRemaining.toLocaleString()}. The remaining balance cannot be less than AED 1. Please pay the full AED ${existingEnrollment.remaining.toLocaleString()} or reduce payment.`);
                return;
            }
        }

        setProcessing(true);
        setError(null);

        const cardElement = elements.getElement(CardNumberElement);

        if (!cardElement) {
            setProcessing(false);
            return;
        }

        try {
            const { error, paymentMethod } = await stripe.createPaymentMethod({
                type: 'card',
                card: cardElement,
            });

            if (error) {
                setError(error.message || "An error occurred");
                setProcessing(false);
            } else {
                const response = await fetch(`${config.apiBaseUrl}/payment`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        amount: amountToCharge,
                        paymentMethodId: paymentMethod.id,
                        name,
                        email,
                        phone,
                        courseTitle,
                        // Pass metadata for backend
                        metadata: {
                            paymentType: isPayingRemaining ? 'balance_payment' : paymentMode,
                            courseTitle: courseTitle,
                            totalCoursePrice: isPayingRemaining ? existingEnrollment.totalPrice : totalReferencePrice,
                            remainingBalance: isPayingRemaining ? 0 : (totalReferencePrice - amountToCharge), // If paying remaining, balance becomes 0
                            appliedDiscount: enableDiscount ? '25%' : 'None',
                            isBalancePayment: isPayingRemaining,
                            userName: name,
                            userEmail: email,
                            userPhone: phone
                        }
                    }),
                });

                const paymentResult = await response.json();

                if (!response.ok) {
                    setError(paymentResult.message || paymentResult.error || "Payment failed");
                    setProcessing(false);
                    return;
                }

                // CRITICAL: Handle 3D Secure authentication requirement
                if (paymentResult.requiresAction && paymentResult.clientSecret) {
                    const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(
                        paymentResult.clientSecret
                    );

                    if (confirmError) {
                        setError(confirmError.message || "Authentication failed. Please try again.");
                        setProcessing(false);
                        return;
                    }

                    // After successful 3D Secure authentication, verify payment completed
                    if (paymentIntent.status !== 'succeeded') {
                        setError(`Payment ${paymentIntent.status}. Please contact support.`);
                        setProcessing(false);
                        return;
                    }

                    // Payment succeeded after authentication - now enroll the user

                    // Make enrollment call after successful authentication
                    try {
                        const enrollResponse = await fetch(`${config.apiBaseUrl}/enroll-after-auth`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                paymentIntentId: paymentIntent.id,
                                amount: amountToCharge,
                                name,
                                email,
                                phone,
                                courseTitle,
                                metadata: {
                                    paymentType: isPayingRemaining ? 'balance_payment' : paymentMode,
                                    courseTitle: courseTitle,
                                    totalCoursePrice: isPayingRemaining ? existingEnrollment.totalPrice : totalReferencePrice,
                                    remainingBalance: isPayingRemaining ? 0 : (totalReferencePrice - amountToCharge),
                                    appliedDiscount: enableDiscount ? '25%' : 'None',
                                    isBalancePayment: isPayingRemaining,
                                    userName: name,
                                    userEmail: email,
                                    userPhone: phone
                                }
                            }),
                        });

                        const enrollResult = await enrollResponse.json();

                        if (!enrollResponse.ok) {
                            setError(enrollResult.message || "Payment succeeded but enrollment failed. Please contact support.");
                            setProcessing(false);
                            return;
                        }

                        // Success after 3D Secure
                        onSuccess();
                        setProcessing(false);
                        return;
                    } catch (enrollErr) {
                        setError("Payment succeeded but enrollment failed. Please contact support.");
                        setProcessing(false);
                        return;
                    }
                }

                // Check for successful payment (no 3D Secure required)
                if (paymentResult.success && paymentResult.message?.includes("successful")) {
                    onSuccess();
                } else if (paymentResult.error) {
                    setError(paymentResult.error);
                } else {
                    // Payment didn't succeed and didn't require action - something went wrong
                    setError("Payment incomplete. Please try again.");
                }
                setProcessing(false);
            }
        } catch (err) {
            console.error('Payment error:', err);
            setError("Payment failed. Please try again.");
            setProcessing(false);
        }
    };

    if (isFullyPaid) {
        return (
            <div className="flex flex-col items-center justify-center space-y-4 py-8 text-center animate-in fade-in">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-green-700">Already Enrolled</h3>
                    <p className="text-muted-foreground mt-2">
                        You have fully paid for this course.<br />
                        <span className="text-sm">({courseTitle})</span>
                    </p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg w-full max-w-sm border border-border">
                    <div className="flex justify-between text-sm mb-2">
                        <span>Total Paid:</span>
                        <span className="font-bold text-green-600">AED {existingEnrollment.amountPaid.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span>Status:</span>
                        <span className="font-bold uppercase text-green-600">Fully Paid</span>
                    </div>
                </div>
                <Button onClick={onClose} variant="outline" className="mt-4">
                    Close
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6 pt-2">
            {step === 1 && (
                <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Full Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-2 bg-background border rounded-md focus:outline-none focus:ring-1 focus:ring-primary text-sm"
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-2 bg-background border rounded-md focus:outline-none focus:ring-1 focus:ring-primary text-sm"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Phone</label>
                            <input
                                type="tel"
                                placeholder="+971 50 123 4567"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full p-2 bg-background border rounded-md focus:outline-none focus:ring-1 focus:ring-primary text-sm"
                                required
                            />
                        </div>
                    </div>

                    {error && <div className="text-destructive text-sm bg-destructive/10 p-2 rounded">{error}</div>}

                    <div className="flex justify-end pt-4">
                        <Button
                            type="button"
                            onClick={handleNext}
                            disabled={checkingEnrollment}
                            className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                            {checkingEnrollment ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Checking...
                                </>
                            ) : (
                                "Next"
                            )}
                        </Button>
                    </div>
                </div>
            )}

            {step === 2 && (
                <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">

                    {/* Payment Mode Selection - Hide if paying remaining balance */}
                    {!isPayingRemaining && (
                        <div className="flex p-1 bg-muted rounded-lg mb-4">
                            <button
                                type="button"
                                onClick={() => setPaymentMode('full')}
                                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${paymentMode === 'full'
                                    ? 'bg-background shadow-sm text-foreground'
                                    : 'text-muted-foreground hover:text-foreground'
                                    }`}
                            >
                                Full Payment {enableDiscount && "(25% OFF)"}
                            </button>
                            <button
                                type="button"
                                onClick={() => setPaymentMode('installment')}
                                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${paymentMode === 'installment'
                                    ? 'bg-background shadow-sm text-foreground'
                                    : 'text-muted-foreground hover:text-foreground'
                                    }`}
                            >
                                Pay in Installments
                            </button>
                        </div>
                    )}

                    {isPayingRemaining && (
                        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 p-4 rounded-lg mb-4 flex items-start gap-3">
                            <div className="mt-0.5">
                                <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">i</div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-blue-900 dark:text-blue-200">Payment Continuation</h4>
                                <p className="text-sm text-blue-700 dark:text-blue-300">
                                    Welcome back, {existingEnrollment.name?.split(' ')[0]}. You have an outstanding balance of <span className="font-bold">AED {amountToCharge.toLocaleString()}</span>.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Price Summary */}
                    <div className="bg-secondary/20 p-4 rounded-lg space-y-3 border border-border/50">
                        {isPayingRemaining ? (
                            <>
                                <div className="flex justify-between items-center text-sm text-muted-foreground">
                                    <span>Total Course Price</span>
                                    <span>AED {existingEnrollment.totalPrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm text-green-600">
                                    <span>Already Paid</span>
                                    <span>- AED {existingEnrollment.amountPaid.toLocaleString()}</span>
                                </div>
                                <div className="pt-4 border-t border-border/50">
                                    <div className="flex justify-between items-center text-sm text-muted-foreground pb-2">
                                        <span>Current Remaining Balance</span>
                                        <span className="font-semibold text-foreground">AED {existingEnrollment.remaining.toLocaleString()}</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium">Enter Payment Amount (AED)</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-2.5 text-muted-foreground text-sm">AED</span>
                                            <input
                                                type="number"
                                                value={installmentAmount}
                                                onChange={(e) => setInstallmentAmount(e.target.value)}
                                                className="w-full pl-12 pr-4 py-2 bg-background border rounded-md focus:outline-none focus:ring-1 focus:ring-primary [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                                min={1}
                                                max={existingEnrollment.remaining}
                                            />
                                        </div>
                                    </div>
                                    <div className="pt-2 flex justify-between items-center text-sm">
                                        <span className="text-muted-foreground">Balance After Payment:</span>
                                        <span className="font-semibold text-primary">AED {(existingEnrollment.remaining - (Number(installmentAmount) || 0)).toLocaleString()}</span>
                                    </div>
                                </div>
                            </>
                        ) : paymentMode === 'full' ? (

                            <>
                                <div className="flex justify-between items-center text-sm text-muted-foreground">
                                    <span>{enableDiscount ? "Original Price" : "Total Price"}</span>
                                    {enableDiscount ? (
                                        <span className="line-through">AED {amount.toLocaleString()}</span>
                                    ) : (
                                        <span>AED {amount.toLocaleString()}</span>
                                    )}
                                </div>
                                {enableDiscount && (
                                    <div className="flex justify-between items-center text-primary font-bold text-lg">
                                        <span className="flex items-center gap-2">
                                            <Tag className="w-4 h-4" /> 25% Discount Applied
                                        </span>
                                        <span>AED {fullPriceWithDiscount.toLocaleString()}</span>
                                    </div>
                                )}
                                {!enableDiscount && (
                                    <div className="flex justify-between items-center text-primary font-bold text-lg">
                                        <span>Total to Pay</span>
                                        <span>AED {fullPriceWithDiscount.toLocaleString()}</span>
                                    </div>
                                )}
                            </>
                        ) : (
                            <>
                                <div className="flex justify-between items-center text-sm text-muted-foreground pb-2">
                                    <span>Installment Plan Total</span>
                                    <span className="font-semibold text-foreground">AED {totalReferencePrice.toLocaleString()}</span>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium">Enter Installment Amount (AED)</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-muted-foreground text-sm">AED</span>
                                        <input
                                            type="number"
                                            value={installmentAmount}
                                            onChange={(e) => setInstallmentAmount(e.target.value)}
                                            className="w-full pl-12 pr-4 py-2 bg-background border rounded-md focus:outline-none focus:ring-1 focus:ring-primary [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                            min={1}
                                            max={totalReferencePrice}
                                        />
                                    </div>
                                </div>
                                <div className="pt-2 border-t border-border/50 flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground">Remaining Balance:</span>
                                    <span className="font-semibold">AED {(totalReferencePrice - (Number(installmentAmount) || 0)).toLocaleString()}</span>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Card Number</label>
                            <div className="p-3 border rounded-md bg-background/50 border-input focus-within:ring-1 focus-within:ring-ring">
                                <CardNumberElement options={{ style: inputStyle, showIcon: true }} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Expiry Date</label>
                                <div className="p-3 border rounded-md bg-background/50 border-input focus-within:ring-1 focus-within:ring-ring">
                                    <CardExpiryElement options={{ style: inputStyle }} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">CVC</label>
                                <div className="p-3 border rounded-md bg-background/50 border-input focus-within:ring-1 focus-within:ring-ring">
                                    <CardCvcElement options={{ style: inputStyle }} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {error && <div className="text-destructive text-sm bg-destructive/10 p-2 rounded">{error}</div>}

                    <div className="flex justify-end gap-3 mt-6">
                        <Button type="button" variant="outline" onClick={() => setStep(1)} disabled={processing}>
                            Back
                        </Button>
                        <Button
                            type="submit"
                            disabled={!stripe || processing}
                            className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
                                </>
                            ) : (
                                <>
                                    <Lock className="mr-2 h-4 w-4" /> Pay AED {amountToCharge.toLocaleString()}
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            )}
        </div>
    );
};

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    amount: number;
    courseTitle: string;
    enableDiscount?: boolean;
    installmentTotal?: number;
}

const PaymentModal = ({ isOpen, onClose, amount, courseTitle, enableDiscount = true, installmentTotal }: PaymentModalProps) => {
    const [success, setSuccess] = useState(false);

    const handleSuccess = () => {
        setSuccess(true);
        // You might want to auto-close or show a success message here
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md bg-card text-card-foreground border-border">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-xl">
                        Secure Payment
                    </DialogTitle>
                    <DialogDescription>
                        Complete your enrollment for <span className="font-semibold text-primary">{courseTitle}</span>
                    </DialogDescription>
                </DialogHeader>

                {success ? (
                    <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-in fade-in zoom-in duration-300">
                        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-8 h-8 text-green-500" />
                        </div>
                        <h3 className="text-xl font-bold">Payment Successful!</h3>
                        <p className="text-muted-foreground text-center">
                            You have successfully enrolled in {courseTitle}.
                        </p>
                        <Button onClick={onClose} className="mt-4 w-full">
                            Go to Course
                        </Button>
                    </div>
                ) : !config.stripe.publicKey ? (
                    <div className="flex flex-col items-center justify-center py-8 space-y-4 text-center">
                        <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
                            <Lock className="w-8 h-8 text-destructive" />
                        </div>
                        <h3 className="text-xl font-bold text-destructive">Configuration Error</h3>
                        <p className="text-muted-foreground">
                            Payment system is currently unavailable.<br />
                            <span className="text-xs text-muted-foreground/70">(Missing Stripe Public Key)</span>
                        </p>
                        <Button onClick={onClose} variant="outline" className="mt-4">
                            Close
                        </Button>
                    </div>
                ) : (
                    <Elements stripe={stripePromise}>
                        <CheckoutForm
                            amount={amount}
                            onSuccess={handleSuccess}
                            onClose={onClose}
                            courseTitle={courseTitle}
                            enableDiscount={enableDiscount}
                            installmentTotal={installmentTotal}
                        />
                    </Elements>
                )}
            </DialogContent>
        </Dialog>
    );
};


export default PaymentModal;
