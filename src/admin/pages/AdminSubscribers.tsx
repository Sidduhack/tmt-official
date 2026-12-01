import { useState, useEffect } from 'react';
import { Search, Loader2, Mail, ChevronLeft, ChevronRight, Filter, MoreVertical, Trash2, Check, X, Send, Clock } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Separator } from '@/components/ui/Separator';
import { adminSubscriberService, adminCampaignService } from '@/services/api';
import type { Subscriber, NotificationCampaign } from '@/types';

const STATUS_FILTERS = ['all', 'confirmed', 'pending', 'unsubscribed'] as const;

export function AdminSubscribers() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<typeof STATUS_FILTERS[number]>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 20;

  useEffect(() => { adminSubscriberService.getCounts().then(setCounts).catch(console.error); }, []);
  useEffect(() => { fetchSubscribers(); }, [currentPage, searchQuery, statusFilter]);

  const fetchSubscribers = async () => {
    setLoading(true);
    try {
      const data = await adminSubscriberService.getAll({ status: statusFilter !== 'all' ? statusFilter : undefined, search: searchQuery || undefined });
      setSubscribers(data);
    } catch (error) { console.error('Failed to load subscribers:', error); }
    finally { setLoading(false); }
  };

  const handleStatusChange = async (id: string, status: Subscriber['status']) => {
    try { await adminSubscriberService.updateStatus(id, status); fetchSubscribers(); } catch (err) { alert('Failed to update status'); }
  };

  const handleDelete = async (id: string) => { if (!confirm('Delete this subscriber?')) return; try { await adminSubscriberService.delete(id); fetchSubscribers(); } catch (err) { alert('Failed to delete subscriber'); } };

  const handleSendCampaign = async () => {
    if (!confirm('Send campaign to all confirmed subscribers?')) return;
    try {
      const campaign = await adminCampaignService.create({ subject: 'TMT OFFICIAL Update', content: 'Test campaign content', status: 'scheduled', recipient_count: counts.confirmed || 0, scheduled_at: new Date().toISOString() });
      await adminCampaignService.send(campaign.id);
      alert('Campaign sent!');
    } catch (err) { alert('Failed to send campaign'); }
  };

  return <div className="space-y-6"><div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"><div><h1 className="heading-1 text-3xl">Subscribers</h1><p className="body-md text-[rgb(var(--color-text-muted))]">Manage email subscribers</p></div><Button variant="primary" onClick={handleSendCampaign}><Send className="w-5 h-5 mr-2" />Send Campaign</Button></div><div className="grid grid-cols-2 lg:grid-cols-4 gap-4"><StatCard title="Total" value={counts.confirmed + counts.pending + counts.unsubscribed} icon={<Mail className="w-6 h-6" />} color="accent" /><StatCard title="Confirmed" value={counts.confirmed} icon={<Check className="w-6 h-6" />} color="success" /><StatCard title="Pending" value={counts.pending} icon={<Clock className="w-6 h-6" />} color="warning" /><StatCard title="Unsubscribed" value={counts.unsubscribed} icon={<X className="w-6 h-6" />} color="error" /></div><Card variant="elevated" padding="none"><div className="p-4 border-b border-[rgb(var(--color-glass-border))] flex flex-col lg:flex-row gap-4"><div className="relative flex-1 max-w-xs"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-subtle))]" /><Input placeholder="Search subscribers..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-12" /></div><select value={statusFilter} onChange={e => setStatusFilter(e.target.value as typeof statusFilter)} className="glass-input"><option value="all">All Status</option><option value="confirmed">Confirmed</option><option value="pending">Pending</option><option value="unsubscribed">Unsubscribed</option></select></div>{loading ? <SubscriberTableSkeleton /> : <SubscriberTable subscribers={subscribers} onStatusChange={handleStatusChange} onDelete={handleDelete} />}<SubscriberPagination current={currentPage} total={Math.ceil(subscribers.length / 20)} onChange={setCurrentPage} /></Card></div>;

function StatCard({ title, value, icon, color }: { title: string; value: number; icon: React.ReactNode; color: 'accent' | 'success' | 'warning' | 'error' }) { const colorClasses = { accent: 'bg-[rgb(var(--color-accent))/0.15] text-[rgb(var(--color-accent))]', success: 'bg-[rgb(var(--color-success))/0.15] text-[rgb(var(--color-success))]', warning: 'bg-[rgb(var(--color-warning))/0.15] text-[rgb(var(--color-warning))]', error: 'bg-[rgb(var(--color-error))/0.15] text-[rgb(var(--color-error))]' }; return <Card variant="elevated" padding="lg"><div className="flex items-start justify-between"><div><p className="body-sm text-[rgb(var(--color-text-muted))] mb-1">{title}</p><p className="font-display font-semibold text-3xl">{value.toLocaleString()}</p></div><div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', colorClasses[color])}>{icon}</div></div></Card>; }

function SubscriberTable({ subscribers, onStatusChange, onDelete }: { subscribers: Subscriber[]; onStatusChange: (id: string, status: 'confirmed' | 'pending' | 'unsubscribed') => void; onDelete: (id: string) => void }) { if (subscribers.length === 0) return <div className="p-8 text-center text-[rgb(var(--color-text-subtle))]">No subscribers found</div>; return <div className="overflow-x-auto"><table className="w-full"><thead><tr className="border-b border-[rgb(var(--color-glass-border))]"><th className="px-4 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-subtle))] uppercase tracking-wider">Email</th><th className="px-4 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-subtle))] uppercase tracking-wider">Status</th><th className="px-4 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-subtle))] uppercase tracking-wider">Preferences</th><th className="px-4 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-subtle))] uppercase tracking-wider">Confirmed</th><th className="px-4 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-subtle))] uppercase tracking-wider">Actions</th></tr></thead><tbody className="divide-y divide-[rgb(var(--color-glass-border))]">{subscribers.map(s => <tr key={s.id} className="hover:bg-[rgb(var(--color-glass-hover))]"><td className="px-4 py-3 font-mono text-sm">{s.email}</td><td className="px-4 py-3"><Badge variant={s.status === 'confirmed' ? 'success' : s.status === 'pending' ? 'warning' : 'error'} size="sm">{s.status}</Badge></td><td className="px-4 py-3">{Object.entries(s.preferences as Record<string, boolean>).filter(([_, v]) => v).map(([k]) => <Badge key={k} variant="default" size="sm" className="mr-1">{k.replace('_', ' ')}</Badge>)}</td><td className="px-4 py-3 text-sm text-[rgb(var(--color-text-muted))]">{s.confirmed_at ? new Date(s.confirmed_at).toLocaleDateString() : '—'}</td><td className="px-4 py-3"><div className="flex items-center gap-2"><select value={s.status} onChange={e => onStatusChange(s.id, e.target.value as 'confirmed' | 'pending' | 'unsubscribed')} className="glass-input text-xs py-1 px-2"><option value="confirmed">Confirmed</option><option value="pending">Pending</option><option value="unsubscribed">Unsubscribed</option></select><Button variant="ghost" size="sm" onClick={() => onDelete(s.id)} className="text-[rgb(var(--color-error))] hover:bg-[rgb(var(--color-error))/0.1]"><Trash2 className="w-4 h-4" /></Button></div></td></tr>)}</tbody></table></div>; }

function SubscriberTableSkeleton() { return <div className="overflow-x-auto"><table className="w-full"><tbody>{Array.from({ length: 5 }).map((_, i) => <tr key={i} className="animate-pulse"><td className="px-4 py-3"><div className="h-4 bg-[rgb(var(--color-glass))] rounded w-48" /></td><td className="px-4 py-3"><div className="h-5 bg-[rgb(var(--color-glass))] rounded w-20" /></td><td className="px-4 py-3"><div className="h-5 bg-[rgb(var(--color-glass))] rounded w-32" /></td><td className="px-4 py-3"><div className="h-4 bg-[rgb(var(--color-glass))] rounded w-20" /></td><td className="px-4 py-3"><div className="h-8 bg-[rgb(var(--color-glass))] rounded w-32" /></td></tr>)}</tbody></table></div>; }

function SubscriberPagination({ current, total, onChange }: { current: number; total: number; onChange: (page: number) => void }) {
  if (total <= 1) return null;
  return (
    <nav className="flex items-center justify-center gap-2 p-4 border-t border-[rgb(var(--color-glass-border))]" aria-label="Pagination">
      <Button variant="ghost" size="sm" onClick={() => onChange(current - 1)} disabled={current <= 1}><ChevronLeft className="w-5 h-5" /></Button>
      <span className="px-4 text-sm text-[rgb(var(--color-text-muted))]">Page {current} of {total}</span>
      <Button variant="ghost" size="sm" onClick={() => onChange(current + 1)} disabled={current >= total}><ChevronRight className="w-5 h-5" /></Button>
    </nav>
  );
}
}
