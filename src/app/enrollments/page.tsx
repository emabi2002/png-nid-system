'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockEnrollments } from '@/lib/mock-data';
import { Search, Filter, Eye, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

export default function EnrollmentsPage() {
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredEnrollments = statusFilter === 'all'
    ? mockEnrollments
    : mockEnrollments.filter(e => e.status === statusFilter);

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Enrollment Queue</h1>
          <p className="text-muted-foreground mt-1">
            Review and process enrollment submissions
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Enrollments</CardTitle>
              <div className="flex gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search..." className="pl-9" />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="validated">Validated</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                    <SelectItem value="duplicate_suspect">Duplicate Suspect</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Enrollment ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Device</TableHead>
                  <TableHead>Enumerator</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEnrollments.map((enrollment) => (
                  <TableRow key={enrollment.attempt_id}>
                    <TableCell className="font-mono text-xs">
                      {enrollment.attempt_id}
                    </TableCell>
                    <TableCell className="font-medium">
                      {enrollment.form_data.given_names} {enrollment.form_data.family_name}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {enrollment.device_id}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {enrollment.enumerator_id}
                    </TableCell>
                    <TableCell className="text-sm">
                      {enrollment.created_at}
                    </TableCell>
                    <TableCell>
                      <Badge variant={
                        enrollment.status === 'approved' ? 'default' :
                        enrollment.status === 'pending' ? 'secondary' :
                        enrollment.status === 'duplicate_suspect' ? 'destructive' :
                        enrollment.status === 'rejected' ? 'outline' :
                        'default'
                      }>
                        {enrollment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost">
                          <Eye className="h-4 w-4" />
                        </Button>
                        {enrollment.status === 'pending' && (
                          <>
                            <Button size="sm" variant="ghost" className="text-green-600">
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-red-600">
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
