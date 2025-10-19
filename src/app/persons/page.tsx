'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockPersons } from '@/lib/mock-data';
import { Search, Eye, User } from 'lucide-react';

export default function PersonsPage() {
  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Persons Registry</h1>
          <p className="text-muted-foreground mt-1">
            Search and view registered persons
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Persons ({mockPersons.length})</CardTitle>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by name or NID..." className="pl-9" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>NID Number</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Date of Birth</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Province</TableHead>
                  <TableHead>Mobile</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPersons.slice(0, 20).map((person) => (
                  <TableRow key={person.person_id}>
                    <TableCell className="font-mono font-medium">
                      {person.nids_number || (
                        <Badge variant="outline" className="text-xs">Not issued</Badge>
                      )}
                    </TableCell>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        {person.given_names} {person.family_name}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">
                      {person.date_of_birth}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{person.gender}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {person.place_of_birth_province}
                    </TableCell>
                    <TableCell className="text-sm font-mono">
                      {person.mobile_no}
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="ghost">
                        <Eye className="h-4 w-4" />
                      </Button>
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
