'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, UserPlus, CreditCard, AlertTriangle, TrendingUp, MapPin } from 'lucide-react';
import { mockEnrollments, mockPersons, mockCardIssuances } from '@/lib/mock-data';

export default function DashboardPage() {
  const totalPersons = mockPersons.length;
  const totalEnrollments = mockEnrollments.length;
  const pendingEnrollments = mockEnrollments.filter(e => e.status === 'pending').length;
  const duplicateSuspects = mockEnrollments.filter(e => e.status === 'duplicate_suspect').length;
  const cardsIssued = mockCardIssuances.filter(c => c.print_status === 'printed').length;
  const cardsPending = mockCardIssuances.filter(c => c.print_status === 'pending' || c.print_status === 'queued').length;

  const recentEnrollments = mockEnrollments.slice(0, 5);

  const provinceStats = mockPersons.reduce((acc, person) => {
    const province = person.place_of_birth_province || 'Unknown';
    acc[province] = (acc[province] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topProvinces = Object.entries(provinceStats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Overview of the Papua New Guinea National Identity System
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Persons</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalPersons.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600 inline-flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +12.5%
                </span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Enrollments</CardTitle>
              <UserPlus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalEnrollments}</div>
              <p className="text-xs text-muted-foreground">
                <Badge variant="outline" className="text-xs">{pendingEnrollments} pending</Badge>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cards Issued</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cardsIssued}</div>
              <p className="text-xs text-muted-foreground">
                <Badge variant="outline" className="text-xs">{cardsPending} in queue</Badge>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Duplicate Suspects</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{duplicateSuspects}</div>
              <p className="text-xs text-muted-foreground">
                Require manual review
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Two Column Layout */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Recent Enrollments */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Enrollments</CardTitle>
              <CardDescription>Latest enrollment attempts submitted</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentEnrollments.map((enrollment) => (
                  <div key={enrollment.attempt_id} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">
                        {enrollment.form_data.given_names} {enrollment.form_data.family_name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Device: {enrollment.device_id} • {enrollment.created_at}
                      </p>
                    </div>
                    <Badge variant={
                      enrollment.status === 'approved' ? 'default' :
                      enrollment.status === 'pending' ? 'secondary' :
                      enrollment.status === 'duplicate_suspect' ? 'destructive' :
                      'outline'
                    }>
                      {enrollment.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Provinces */}
          <Card>
            <CardHeader>
              <CardTitle>Top Provinces</CardTitle>
              <CardDescription>Registrations by province</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProvinces.map(([province, count], index) => (
                  <div key={province} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{province}</p>
                        <p className="text-xs text-muted-foreground">{count} registrations</p>
                      </div>
                    </div>
                    <div className="text-sm font-medium">#{index + 1}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
            <CardDescription>Current system health and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <div>
                  <p className="text-sm font-medium">Biometric Matching</p>
                  <p className="text-xs text-muted-foreground">Operational</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <div>
                  <p className="text-sm font-medium">Database</p>
                  <p className="text-xs text-muted-foreground">Healthy</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-yellow-500" />
                <div>
                  <p className="text-sm font-medium">Card Printer Queue</p>
                  <p className="text-xs text-muted-foreground">{cardsPending} jobs waiting</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
