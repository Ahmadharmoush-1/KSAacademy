import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStudents } from '@/contexts/StudentsContext';
import { useToast } from '@/hooks/use-toast';
import { User, Mail, Phone, Calendar, Activity } from 'lucide-react';

interface RegistrationForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  activity: string;
}

export const Register: React.FC = () => {
  const { t } = useLanguage();
  const { incrementStudents } = useStudents();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const [form, setForm] = useState<RegistrationForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    birthDate: '',
    activity: ''
  });

  const handleInputChange = (field: keyof RegistrationForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Increment active students counter
    incrementStudents();
    
    toast({
      title: "Registration Successful!",
      description: "Welcome to Elite Academy. Check your email for next steps.",
    });
    
    setIsLoading(false);
    setStep(3); // Success step
  };

  const isStep1Valid = form.firstName && form.lastName && form.email;
  const isStep2Valid = form.phone && form.birthDate && form.activity;

  return (
    <div className="min-h-screen py-20 bg-secondary/30">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4 fade-in">
            {t('register.title')}
          </h1>
          <p className="text-xl text-muted-foreground slide-up">
            {t('register.subtitle')}
          </p>
        </div>

        <Card className="card-premium bounce-in">
          <CardHeader>
            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center gap-4">
                {[1, 2, 3].map((num) => (
                  <React.Fragment key={num}>
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                        step >= num
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {num}
                    </div>
                    {num < 3 && (
                      <div
                        className={`w-12 h-1 rounded transition-colors ${
                          step > num ? 'bg-primary' : 'bg-muted'
                        }`}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <CardTitle className="text-center">
              {step === 1 && 'Personal Information'}
              {step === 2 && 'Contact & Activity'}
              {step === 3 && 'Registration Complete!'}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {step === 1 && (
              <div className="space-y-6 fade-in">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {t('register.form.firstname')}
                  </Label>
                  <Input
                    id="firstName"
                    value={form.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="form-field"
                    placeholder="Enter your first name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">
                    {t('register.form.lastname')}
                  </Label>
                  <Input
                    id="lastName"
                    value={form.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="form-field"
                    placeholder="Enter your last name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {t('register.form.email')}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="form-field"
                    placeholder="Enter your email address"
                  />
                </div>

                <Button
                  onClick={() => setStep(2)}
                  disabled={!isStep1Valid}
                  className="w-full btn-hero"
                >
                  {t('common.next')}
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 fade-in">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    {t('register.form.phone')}
                  </Label>
                  <Input
                    id="phone"
                    value={form.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="form-field"
                    placeholder="+966 50 123 4567"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthDate" className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {t('register.form.birthdate')}
                  </Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={form.birthDate}
                    onChange={(e) => handleInputChange('birthDate', e.target.value)}
                    className="form-field"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    {t('register.form.activity')}
                  </Label>
                  <Select value={form.activity} onValueChange={(value) => handleInputChange('activity', value)}>
                    <SelectTrigger className="form-field">
                      <SelectValue placeholder="Choose your preferred activity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="football">{t('activities.football')}</SelectItem>
                      <SelectItem value="swimming">{t('activities.swimming')}</SelectItem>
                      <SelectItem value="karate">{t('activities.karate')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1"
                  >
                    {t('common.previous')}
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={!isStep2Valid || isLoading}
                    className="flex-1 btn-hero"
                  >
                    {isLoading ? t('common.loading') : t('register.form.submit')}
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center space-y-6 fade-in">
                <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto">
                  <svg className="w-10 h-10 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-success">Welcome to Elite Academy!</h3>
                <p className="text-muted-foreground">
                  Your registration has been successfully submitted. 
                  You will receive a confirmation email with next steps.
                </p>
                <Button onClick={() => window.location.href = '/dashboard'} className="btn-hero">
                  Go to Dashboard
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};