import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  Handshake,
  FileText,
  Truck,
  CreditCard,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useApp();
  const navigate = useNavigate();

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredNotifs = notifications.filter(n => (filter === 'all' ? true : !n.read));

  const getIcon = (type: string) => {
    switch (type) {
      case 'negotiation':
        return <Handshake className="w-4 h-4 text-amber-600" />;
      case 'contract':
        return <FileText className="w-4 h-4 text-primary" />;
      case 'delivery':
        return <Truck className="w-4 h-4 text-blue-600" />;
      case 'payment':
        return <CreditCard className="w-4 h-4 text-emerald-600" />;
      case 'land':
        return <MapPin className="w-4 h-4 text-amber-700" />;
      default:
        return <Bell className="w-4 h-4 text-secondary" />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight">
            Notification Center
          </h1>
          <p className="text-xs sm:text-sm text-secondary mt-0.5">
            Operational activity alerts across price negotiations, delivery milestones, and escrow releases
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            icon={<CheckCircle2 className="w-3.5 h-3.5 text-primary" />}
            onClick={markAllNotificationsAsRead}
          >
            Mark All as Read
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`text-xs px-3.5 py-1.5 rounded-xl border transition cursor-pointer ${
            filter === 'all'
              ? 'bg-forest text-white border-forest font-semibold'
              : 'bg-white text-secondary border-bordercolor hover:bg-offwhite'
          }`}
        >
          All Activity ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('unread')}
          className={`text-xs px-3.5 py-1.5 rounded-xl border transition cursor-pointer ${
            filter === 'unread'
              ? 'bg-forest text-white border-forest font-semibold'
              : 'bg-white text-secondary border-bordercolor hover:bg-offwhite'
          }`}
        >
          Unread ({notifications.filter(n => !n.read).length})
        </button>
      </div>

      {/* List */}
      {filteredNotifs.length === 0 ? (
        <EmptyState
          title="No notifications to show"
          description={filter === 'unread' ? 'All notifications have been read!' : 'No activity logged yet.'}
          actionLabel={filter === 'unread' ? 'View All Notifications' : undefined}
          onAction={() => setFilter('all')}
        />
      ) : (
        <div className="space-y-3">
          {filteredNotifs.map(n => (
            <Card
              key={n.id}
              hoverable
              onClick={() => {
                markNotificationAsRead(n.id);
                if (n.linkRoute) navigate(n.linkRoute);
              }}
              className={`p-4 flex items-start gap-3.5 transition ${
                !n.read ? 'bg-primary-50/40 border-primary-200 ring-1 ring-primary-100' : 'bg-white'
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-offwhite border border-bordercolor flex items-center justify-center shrink-0 mt-0.5">
                {getIcon(n.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-charcoal">{n.title}</h4>
                  <span className="text-[11px] text-secondary/80 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {n.timestamp}
                  </span>
                </div>
                <p className="text-xs text-secondary mt-1 leading-relaxed">{n.message}</p>
                {n.linkRoute && (
                  <span className="text-xs font-semibold text-primary hover:underline mt-2 inline-flex items-center gap-1">
                    <span>View Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                )}
              </div>

              {!n.read && (
                <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0 mt-2" />
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
