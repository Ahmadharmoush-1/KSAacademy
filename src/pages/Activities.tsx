import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Trophy, Target, Zap, Clock, Users, Award } from 'lucide-react';
// import footballImage from '@/assets/hero-academy.jpg';
// import swimmingImage from '@/assets/swimming-activity.jpg';
// import karateImage from '@/assets/karate-activity.jpg';

export const Activities: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const activities = [
    {
      id: 'football',
      title: t('activities.football'),
      description: t('activities.football.desc'),
    //   image: footballImage,
      icon: <Trophy className="h-8 w-8" />,
      price: '299 SAR/month',
      duration: '60 minutes',
      groupSize: '12-15 players',
      ageGroup: '6-18 years',
      features: [
        'Professional coaching',
        'Technical skill development',
        'Tactical understanding',
        'Physical conditioning',
        'Match preparation',
        'Tournament participation'
      ]
    },
    {
      id: 'swimming',
      title: t('activities.swimming'),
      description: t('activities.swimming.desc'),
    //   image: swimmingImage,
      icon: <Target className="h-8 w-8" />,
      price: '249 SAR/month',
      duration: '45 minutes',
      groupSize: '8-10 swimmers',
      ageGroup: '5-16 years',
      features: [
        'Water safety training',
        'Stroke technique',
        'Endurance building',
        'Competition preparation',
        'Lifeguard certified instructors',
        'Individual progress tracking'
      ]
    },
    {
      id: 'karate',
      title: t('activities.karate'),
      description: t('activities.karate.desc'),
    //   image: karateImage,
      icon: <Zap className="h-8 w-8" />,
      price: '199 SAR/month',
      duration: '50 minutes',
      groupSize: '10-12 students',
      ageGroup: '5-17 years',
      features: [
        'Traditional martial arts',
        'Self-defense techniques',
        'Discipline and respect',
        'Belt ranking system',
        'Competition training',
        'Character development'
      ]
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-6 fade-in">
            {t('activities.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto slide-up">
            Discover our comprehensive sports programs designed to develop athletic excellence, 
            character, and lifelong passion for fitness and competition.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="space-y-16">
          {activities.map((activity, index) => (
            <Card 
              key={activity.id} 
              className={`card-premium overflow-hidden ${
                index % 2 === 0 ? 'slide-up' : 'slide-up'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}>
                
                {/* Image Section */}
                <div className={`relative h-80 lg:h-auto ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}>
                  <img
                    // src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <div className="flex items-center gap-3 mb-2">
                      {activity.icon}
                      <h2 className="text-3xl font-bold">{activity.title}</h2>
                    </div>
                    <div className="text-2xl font-bold text-accent">{activity.price}</div>
                  </div>
                </div>

                {/* Content Section */}
                <div className={`p-8 flex flex-col justify-center ${
                  index % 2 === 1 ? 'lg:order-1' : ''
                }`}>
                  <p className="text-lg text-muted-foreground mb-6">
                    {activity.description}
                  </p>

                  {/* Activity Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{activity.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-primary" />
                      <span>{activity.groupSize}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Award className="h-4 w-4 text-primary" />
                      <span>{activity.ageGroup}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="mb-8">
                    <h4 className="font-semibold mb-3">What you'll learn:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activity.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      onClick={() => navigate('/register')}
                      className="btn-hero flex-1"
                    >
                      Register Now
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => navigate('/contact')}
                      className="flex-1"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20 bounce-in">
          <Card className="card-premium max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Not sure which program is right for you?</h3>
              <p className="text-muted-foreground mb-6">
                Schedule a free consultation with our coaches to find the perfect fit for your goals and experience level.
              </p>
              <Button onClick={() => navigate('/contact')} className="btn-hero">
                Schedule Free Consultation
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};