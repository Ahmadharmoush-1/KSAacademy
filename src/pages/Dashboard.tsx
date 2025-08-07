import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStudents } from '@/contexts/StudentsContext';
import { 
  User, 
  CreditCard, 
  Calendar, 
  Bell, 
  Settings, 
  Trophy,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { t } = useLanguage();
  const { activeStudents } = useStudents();

  // Mock user data
  const user = {
    name: 'Ahmed Al-Mansouri',
    email: 'ahmed@email.com',
    activity: 'Football Academy',
    subscriptionStatus: 'active',
    nextPayment: '2024-03-15',
    memberSince: '2023-01-15'
  };

  const upcomingSessions = [
    {
      activity: 'Football Training',
      date: '2024-02-15',
      time: '16:00',
      coach: 'Coach Hassan',
      status: 'confirmed'
    },
    {
      activity: 'Fitness Session',
      date: '2024-02-17',
      time: '17:30',
      coach: 'Coach Sara',
      status: 'pending'
    },
    {
      activity: 'Team Practice',
      date: '2024-02-19',
      time: '15:00',
      coach: 'Coach Hassan',
      status: 'confirmed'
    }
  ];

  const notifications = [
    {
      type: 'payment',
      title: 'Payment Reminder',
      message: 'Your subscription renewal is due on March 15th',
      time: '2 hours ago',
      isRead: false
    },
    {
      type: 'schedule',
      title: 'Training Update',
      message: 'Tomorrow\'s session moved to 5:00 PM',
      time: '1 day ago',
      isRead: true
    },
    {
      type: 'achievement',
      title: 'Congratulations!',
      message: 'You\'ve completed 10 training sessions this month',
      time: '3 days ago',
      isRead: true
    }
  ];

  const paymentHistory = [
    { date: '2024-01-15', amount: '299 SAR', status: 'completed', method: 'Credit Card' },
    { date: '2023-12-15', amount: '299 SAR', status: 'completed', method: 'Credit Card' },
    { date: '2023-11-15', amount: '299 SAR', status: 'completed', method: 'Bank Transfer' },
  ];

  return (
    <div className="min-h-screen py-8 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div className="fade-in">
            <h1 className="text-4xl font-bold gradient-text mb-2">
              {t('dashboard.title')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('dashboard.welcome')}, {user.name}
            </p>
          </div>
          <Button variant="outline" className="mt-4 md:mt-0">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Subscription Status */}
            <Card className="card-premium slide-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  {t('dashboard.subscription')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-2xl font-bold">{user.activity}</div>
                    <div className="text-muted-foreground">Member since {user.memberSince}</div>
                  </div>
                  <span className="status-active">
                    {t(`subscription.${user.subscriptionStatus}`)}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="p-4 bg-secondary/50 rounded-lg">
                    <div className="text-sm text-muted-foreground">Next Payment</div>
                    <div className="font-semibold">{user.nextPayment}</div>
                  </div>
                  <div className="p-4 bg-secondary/50 rounded-lg">
                    <div className="text-sm text-muted-foreground">Monthly Fee</div>
                    <div className="font-semibold">299 SAR</div>
                  </div>
                </div>
                <Button className="w-full mt-4 btn-hero">
                  {t('subscription.renew')}
                </Button>
              </CardContent>
            </Card>

            {/* Training Schedule */}
            <Card className="card-premium slide-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  {t('dashboard.schedule')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingSessions.map((session, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${
                          session.status === 'confirmed' ? 'bg-success' : 'bg-warning'
                        }`} />
                        <div>
                          <div className="font-semibold">{session.activity}</div>
                          <div className="text-sm text-muted-foreground">
                            with {session.coach}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{session.date}</div>
                        <div className="text-sm text-muted-foreground">{session.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment History */}
            <Card className="card-premium slide-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  {t('dashboard.payments')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentHistory.map((payment, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <CheckCircle className="h-5 w-5 text-success" />
                        <div>
                          <div className="font-semibold">{payment.amount}</div>
                          <div className="text-sm text-muted-foreground">
                            {payment.method}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{payment.date}</div>
                        <span className="status-active text-xs">
                          {payment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  {t('common.viewAll')} Payments
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Academy Stats */}
            <Card className="card-premium bounce-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  {t('stats.academyStats')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground">
                    <Users className="h-8 w-8" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold gradient-text">{activeStudents}</div>
                    <div className="text-sm text-muted-foreground">{t('stats.activeStudents')}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="text-lg font-semibold">15+</div>
                      <div className="text-xs text-muted-foreground">{t('stats.championships')}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold">10+</div>
                      <div className="text-xs text-muted-foreground">{t('stats.experience')}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="card-premium bounce-in">
              <CardHeader>
                <CardTitle>{t('common.quickActions')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <CreditCard className="h-4 w-4 mr-2" />
                  {t('common.makePayment')}
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  {t('common.bookSession')}
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <User className="h-4 w-4 mr-2" />
                  {t('common.updateProfile')}
                </Button>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card className="card-premium bounce-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  {t('dashboard.notifications')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification, index) => (
                    <div 
                      key={index}
                      className={`p-3 rounded-lg border ${
                        !notification.isRead ? 'bg-primary/5 border-primary/20' : 'bg-secondary/50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {notification.type === 'payment' && <CreditCard className="h-4 w-4 text-warning mt-1" />}
                        {notification.type === 'schedule' && <Clock className="h-4 w-4 text-primary mt-1" />}
                        {notification.type === 'achievement' && <Trophy className="h-4 w-4 text-success mt-1" />}
                        <div className="flex-1">
                          <div className="font-medium text-sm">{notification.title}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {notification.message}
                          </div>
                          <div className="text-xs text-muted-foreground mt-2">
                            {notification.time}
                          </div>
                        </div>
                        {!notification.isRead && (
                          <div className="w-2 h-2 bg-primary rounded-full" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  {t('common.viewAll')} Notifications
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};