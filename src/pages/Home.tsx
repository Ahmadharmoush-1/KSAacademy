import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ActivityCard } from '@/components/ActivityCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStudents } from '@/contexts/StudentsContext';
import { Zap, Users, Trophy, Target } from 'lucide-react';
import heroImage from '@/assets/hero-academy.jpg';
import footballImage from '@/assets/footballImage.jpg';
import swimmingImage from '@/assets/swimming-activity.jpg';
import karateImage from '@/assets/karate-activity.jpg';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { activeStudents } = useStudents();

  const activities = [
    {
      title: t('activities.football'),
      description: t('activities.football.desc'),
      image: footballImage,
      icon: <Trophy className="h-6 w-6" />,
    },
    {
      title: t('activities.swimming'),
      description: t('activities.swimming.desc'),
      image: swimmingImage,
      icon: <Target className="h-6 w-6" />,
    },
    {
      title: t('activities.karate'),
      description: t('activities.karate.desc'),
      image: karateImage,
      icon: <Zap className="h-6 w-6" />,
    },
  ];

  const stats = [
    { icon: <Users className="h-8 w-8" />, value: `${activeStudents}+`, label: t('stats.activeStudents') },
    { icon: <Trophy className="h-8 w-8" />, value: '15+', label: t('stats.championships') },
    { icon: <Target className="h-8 w-8" />, value: '10+', label: t('stats.experience') },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Football Academy Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-hero opacity-80" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 fade-in">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-medium slide-up">
            {t('hero.subtitle')}
          </p>
          <p className="text-lg mb-12 text-white/90 max-w-2xl mx-auto slide-up">
            {t('hero.description')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center bounce-in">
            <Button 
              size="lg"
              onClick={() => navigate('/register')}
              className="btn-hero text-lg px-8 py-4"
            >
              {t('hero.cta.register')}
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => navigate('/activities')}
              className="bg-white/10 border-white text-white hover:bg-white hover:text-primary backdrop-blur-sm text-lg px-8 py-4"
            >
              {t('hero.cta.learn')}
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text fade-in">
              {t('activities.title')}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto slide-up">
              Choose from our professional programs designed to develop athletic excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <div 
                key={index}
                className="bounce-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <ActivityCard
                    image={''} {...activity}
                    onRegister={() => navigate('/register')}                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 fade-in">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto slide-up">
            Join hundreds of athletes who have transformed their potential into performance
          </p>
          <Button 
            size="lg"
            onClick={() => navigate('/register')}
            className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-4 text-lg bounce-in"
          >
            Start Registration
          </Button>
        </div>
      </section>
    </div>
  );
};