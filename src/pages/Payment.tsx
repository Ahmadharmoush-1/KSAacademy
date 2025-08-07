import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { CreditCard, Shield, Check, Lock } from 'lucide-react';

export const Payment: React.FC = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('football-monthly');

  const plans = [
    {
      id: 'football-monthly',
      name: 'Football Academy - Monthly',
      price: '299',
      period: 'month',
      popular: true
    },
    {
      id: 'swimming-monthly',
      name: 'Swimming Program - Monthly',
      price: '249',
      period: 'month',
      popular: false
    },
    {
      id: 'karate-monthly',
      name: 'Karate Classes - Monthly',
      price: '199',
      period: 'month',
      popular: false
    },
    {
      id: 'all-access',
      name: 'All Activities Access',
      price: '499',
      period: 'month',
      popular: false
    }
  ];

  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: '',
    city: '',
    postalCode: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setPaymentForm(prev => ({ ...prev, [field]: value }));
  };

  const handleProcessPayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    toast({
      title: "Payment Successful!",
      description: "Your subscription has been activated. Welcome to Elite Academy!",
    });
    
    setIsProcessing(false);
  };

  const selectedPlanDetails = plans.find(plan => plan.id === selectedPlan);

  return (
    <div className="min-h-screen py-20 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4 fade-in">
            {t('payment.title')}
          </h1>
          <p className="text-xl text-muted-foreground slide-up">
            Complete your registration with secure payment processing
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Plan Selection */}
          <div className="lg:col-span-1">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Select Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedPlan === plan.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-sm">{plan.name}</h3>
                      {plan.popular && (
                        <span className="status-active text-xs">Popular</span>
                      )}
                    </div>
                    <div className="text-2xl font-bold">
                      {plan.price} <span className="text-sm font-normal text-muted-foreground">SAR/{plan.period}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="card-premium mt-6">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subscription</span>
                    <span>{selectedPlanDetails?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Amount</span>
                    <span>{selectedPlanDetails?.price} SAR</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VAT (15%)</span>
                    <span>{selectedPlanDetails ? Math.round(parseInt(selectedPlanDetails.price) * 0.15) : 0} SAR</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>{selectedPlanDetails ? Math.round(parseInt(selectedPlanDetails.price) * 1.15) : 0} SAR</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-2">
            <Card className="card-premium">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Payment Method */}
                <div className="space-y-4">
                  <Label>Payment Method</Label>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 border border-primary bg-primary/5 rounded-lg text-center">
                      <CreditCard className="h-6 w-6 mx-auto mb-2 text-primary" />
                      <span className="text-sm font-medium">Credit Card</span>
                    </div>
                    <div className="p-4 border border-border rounded-lg text-center opacity-50">
                      <span className="text-sm">Bank Transfer</span>
                      <div className="text-xs text-muted-foreground mt-1">Coming Soon</div>
                    </div>
                    <div className="p-4 border border-border rounded-lg text-center opacity-50">
                      <span className="text-sm">Apple Pay</span>
                      <div className="text-xs text-muted-foreground mt-1">Coming Soon</div>
                    </div>
                  </div>
                </div>

                {/* Card Information */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={paymentForm.cardNumber}
                      onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                      className="form-field"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiryDate">Expiry Date</Label>
                      <Input
                        id="expiryDate"
                        placeholder="MM/YY"
                        value={paymentForm.expiryDate}
                        onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                        className="form-field"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        value={paymentForm.cvv}
                        onChange={(e) => handleInputChange('cvv', e.target.value)}
                        className="form-field"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardholderName">Cardholder Name</Label>
                    <Input
                      id="cardholderName"
                      placeholder="Full name as on card"
                      value={paymentForm.cardholderName}
                      onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                      className="form-field"
                    />
                  </div>
                </div>

                {/* Billing Address */}
                <div className="space-y-4">
                  <Label>Billing Address</Label>
                  <Input
                    placeholder="Street address"
                    value={paymentForm.billingAddress}
                    onChange={(e) => handleInputChange('billingAddress', e.target.value)}
                    className="form-field"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="City"
                      value={paymentForm.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className="form-field"
                    />
                    <Input
                      placeholder="Postal Code"
                      value={paymentForm.postalCode}
                      onChange={(e) => handleInputChange('postalCode', e.target.value)}
                      className="form-field"
                    />
                  </div>
                </div>

                {/* Security Notice */}
                <div className="flex items-center gap-3 p-4 bg-success/10 border border-success/20 rounded-lg">
                  <Shield className="h-5 w-5 text-success" />
                  <div className="text-sm">
                    <div className="font-medium">Secure Payment</div>
                    <div className="text-muted-foreground">Your payment information is encrypted and secure</div>
                  </div>
                </div>

                {/* Process Payment Button */}
                <Button
                  onClick={handleProcessPayment}
                  disabled={isProcessing}
                  className="w-full btn-hero"
                  size="lg"
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing Payment...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      Complete Payment - {selectedPlanDetails ? Math.round(parseInt(selectedPlanDetails.price) * 1.15) : 0} SAR
                    </div>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};