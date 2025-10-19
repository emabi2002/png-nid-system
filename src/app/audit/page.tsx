'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockAuditLogs } from '@/lib/mock-data';
import { Search, FileSearch } from 'lucide-react';

export default function AuditPage() {
  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Audit Logs</h1>
          <p className="text-muted-foreground mt-1">
            Complete system activity and change history
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>System Activity</CardTitle>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search logs..." className="pl-9" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Actor</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Target</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockAuditLogs.slice(0, 50).map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="text-sm">
                      {log.timestamp}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{log.actor_name}</p>
                        <p className="text-xs text-muted-foreground font-mono">{log.actor_id}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={
                        log.action === 'created' ? 'default' :
                        log.action === 'updated' ? 'secondary' :
                        log.action === 'deleted' ? 'destructive' :
                        'outline'
                      }>
                        {log.action}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{log.target_table}</p>
                        <p className="text-xs text-muted-foreground font-mono">{log.target_id}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm font-mono">
                      {log.ip_address}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="cursor-pointer">
                        <FileSearch className="h-3 w-3 mr-1" />
                        View
                      </Badge>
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
