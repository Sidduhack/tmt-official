import { useState, useEffect } from 'react';
import { Loader2, ChevronLeft, ChevronRight, Calendar, BarChart3, TrendingUp, Users, Mail, MessageSquare, FileText, Eye } from 'lucide-react';
import { cn, formatDate } from '@/utils/helpers';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Separator } from '@/components/ui/Separator';
import { adminAnalyticsService } from '@/services/api';

const DATE_RANGES = [{ value: 7, label: '7 Days' }, { value: 30, label: '30 Days' }, { value: 90, label: '90 Days' }, { value: 365, label: '1 Year' }];

export function AdminAnalytics() {
  const [days, setDays] = useState(30);
  const [summary, setSummary] = useState<{ event_name: string; count: number; unique_sessions: number }[]>([]);
  const [daily, setDaily] = useState<{ date: string; event_name: string; count: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadAnalytics(); }, [days]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const [summaryData, dailyData] = await Promise.all([
        adminAnalyticsService.getSummary(days),
        adminAnalyticsService.getDaily(days),
      ]);
      setSummary(summaryData);
      setDaily(dailyData);
    } catch (error) { console.error('Failed to load analytics:', error); }
    finally { setLoading(false); }
  };

  const totalEvents = summary.reduce((acc, s) => acc + s.count, 0);
  const totalSessions = summary.reduce((acc, s) => acc + s.unique_sessions, 0);

  return <div className="space-y-6"><div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"><div><h1 className="heading-1 text-3xl">Analytics</h1><p className="body-md text-[rgb(var(--color-text-muted))]">Platform analytics overview</p></div><select value={days} onChange={e => setDays(Number(e.target.value))} className="glass-input py-2 px-4 w-auto appearance-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23a0a0aa\' stroke-width=\'2\'%3E%3Cpath d=\'M6 9l6 6 6-6\'/%3E%3C/svg%3E")', backgroundSize: '16px', backgroundPosition: 'right 12px center', backgroundRepeat: 'no-repeat' }}>{DATE_RANGES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}</select></div><div className="grid grid-cols-2 lg:grid-cols-4 gap-6"><MetricCard title="Total Events" value={totalEvents} icon={<BarChart3 className="w-6 h-6" />} color="accent" /><MetricCard title="Unique Sessions" value={totalSessions} icon={<Users className="w-6 h-6" />} color="success" /><MetricCard title="Event Types" value={summary.length} icon={<FileText className="w-6 h-6" />} color="warning" /><MetricCard title="Period" value={`${days} days`} icon={<Calendar className="w-6 h-6" />} color="error" /></div><div className="grid lg:grid-cols-2 gap-6"><Card variant="elevated" padding="lg"><CardHeader><CardTitle>Events Summary</CardTitle><CardDescription>Last {days} days</CardDescription></CardHeader><CardContent><EventSummaryTable data={summary} /></CardContent></Card><Card variant="elevated" padding="lg"><CardHeader><CardTitle>Daily Activity</CardTitle><CardDescription>Event trends over time</CardDescription></CardHeader><CardContent><DailyActivityChart data={daily} /></CardContent></Card></div><Card variant="elevated" padding="lg"><CardHeader><CardTitle>Top Events</CardTitle><CardDescription>Most frequent events in the last {days} days</CardDescription></CardHeader><CardContent><TopEventsList data={summary} /></CardContent></Card></div>;

function MetricCard({ title, value, icon, color }: { title: string; value: number; icon: React.ReactNode; color: 'accent' | 'success' | 'warning' | 'error' }) { const colorClasses = { accent: 'bg-[rgb(var(--color-accent))/0.15] text-[rgb(var(--color-accent))]', success: 'bg-[rgb(var(--color-success))/0.15] text-[rgb(var(--color-success))]', warning: 'bg-[rgb(var(--color-warning))/0.15] text-[rgb(var(--color-warning))]', error: 'bg-[rgb(var(--color-error))/0.15] text-[rgb(var(--color-error))]' }; return <Card variant="elevated" padding="lg"><div className="flex items-start justify-between"><div><p className="body-sm text-[rgb(var(--color-text-muted))] mb-1">{title}</p><p className="font-display font-semibold text-3xl">{value.toLocaleString()}</p></div><div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', colorClasses[color])}>{icon}</div></div></Card>; }

function EventSummaryTable({ data }: { data: { event_name: string; count: number; unique_sessions: number }[] }) { if (data.length === 0) return <div className="text-center py-8 text-[rgb(var(--color-text-subtle))]">No analytics data available</div>; return <div className="overflow-x-auto"><table className="w-full"><thead><tr className="border-b border-[rgb(var(--color-glass-border))]"><th className="px-4 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-subtle))] uppercase tracking-wider">Event</th><th className="px-4 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-subtle))] uppercase tracking-wider">Count</th><th className="px-4 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-subtle))] uppercase tracking-wider">Unique Sessions</th></tr></thead><tbody className="divide-y divide-[rgb(var(--color-glass-border))]">{data.map((item, index) => <tr key={item.event_name} className="hover:bg-[rgb(var(--color-glass-hover))]"><td className="px-4 py-3 font-medium">{item.event_name.replace(/_/g, ' ')}</td><td className="px-4 py-3">{item.count.toLocaleString()}</td><td className="px-4 py-3">{item.unique_sessions.toLocaleString()}</td></tr>)}</tbody></table></div>; }

function DailyActivityChart({ data }: { data: { date: string; event_name: string; count: number }[] }) { if (!data || data.length === 0) return <div className="h-64 flex items-center justify-center text-[rgb(var(--color-text-subtle))]">No daily data available</div>; const events = [...new Set(data.map(d => d.event_name))]; const colors = ['var(--color-accent)', 'var(--color-success)', 'var(--color-warning)', 'var(--color-error)', 'var(--color-accent-hover)']; const dates = [...new Set(data.map(d => d.date))].sort().slice(-14); return <div className="h-64 flex items-end justify-between gap-2 px-2">{dates.map((date, i) => { const dayData = data.filter(d => d.date === date); const total = dayData.reduce((acc, d) => acc + d.count, 0); const maxTotal = Math.max(...dates.map(d => data.filter(x => x.date === d).reduce((acc, x) => acc + x.count, 0))); return <div key={date} className="flex-1 flex flex-col items-center gap-2 min-w-0"><div className="w-full rounded-t bg-gradient-to-t" style={{ height: `${Math.max((total / maxTotal) * 100, 4)}%`, background: `linear-gradient(to top, rgb(${colors[i % colors.length]}), rgb(${colors[i % colors.length]})/0.5)` }} title={`${date}: ${total} events`} /><span className="caption text-center truncate w-full px-1" style={{ fontSize: '10px' }}>{new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span></div>; })}</div>; }

function TopEventsList({ data }: { data: { event_name: string; count: number; unique_sessions: number }[] }) { if (data.length === 0) return <div className="text-center py-8 text-[rgb(var(--color-text-subtle))]">No events data</div>; return <div className="space-y-3">{data.slice(0, 10).map((item, index) => <div key={item.event_name} className="flex items-center justify-between p-3 rounded-xl hover:bg-[rgb(var(--color-glass-hover))] transition-colors"><div className="flex items-center gap-3"><span className="w-8 h-8 rounded-lg bg-[rgb(var(--color-accent))/0.15] flex items-center justify-center text-[rgb(var(--color-accent))] font-display font-semibold">{index + 1}</span><div><p className="font-medium">{item.event_name.replace(/_/g, ' ')}</p><p className="body-sm text-[rgb(var(--color-text-muted))]">{item.unique_sessions.toLocaleString()} unique sessions</p></div></div><div className="text-right"><p className="font-display font-semibold text-lg">{item.count.toLocaleString()}</p><p className="body-sm text-[rgb(var(--color-text-muted))]">events</p></div></div>)}</div>; }