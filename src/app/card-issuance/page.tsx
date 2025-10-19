'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockCardIssuances, mockPersons } from '@/lib/mock-data';
import { CreditCard, Printer, Download, QrCode } from 'lucide-react';

export default function CardIssuancePage() {
  const pendingCards = mockCardIssuances.filter(c => c.print_status === 'pending' || c.print_status === 'queued');
  const printedCards = mockCardIssuances.filter(c => c.print_status === 'printed');

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Card Issuance</h1>
          <p className="text-muted-foreground mt-1">
            Manage NID card printing and issuance
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Print</CardTitle>
              <Printer className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingCards.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Printed Today</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{printedCards.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Issued</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockCardIssuances.length}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Print Queue</CardTitle>
              <Button>
                <Printer className="h-4 w-4 mr-2" />
                Print All Pending
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>NID Number</TableHead>
                  <TableHead>Person</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockCardIssuances.map((card) => {
                  const person = mockPersons.find(p => p.person_id === card.person_id);
                  return (
                    <TableRow key={card.card_id}>
                      <TableCell className="font-mono font-medium">
                        {card.nids_number}
                      </TableCell>
                      <TableCell>
                        {person ? `${person.given_names} ${person.family_name}` : 'Unknown'}
                      </TableCell>
                      <TableCell className="text-sm">
                        {card.issue_date}
                      </TableCell>
                      <TableCell className="text-sm">
                        {card.expiry_date}
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          card.print_status === 'printed' ? 'default' :
                          card.print_status === 'queued' ? 'secondary' :
                          card.print_status === 'failed' ? 'destructive' :
                          'outline'
                        }>
                          {card.print_status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <QrCode className="h-4 w-4" />
                          </Button>
                          {card.print_status !== 'printed' && (
                            <Button size="sm" variant="ghost">
                              <Printer className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Card Preview */}
        <Card>
          <CardHeader>
            <CardTitle>NID Card Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-w-md mx-auto">
              <div className="aspect-[1.586/1] bg-gradient-to-br from-red-600 to-red-800 rounded-lg p-6 text-white shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-sm">PAPUA NEW GUINEA</h3>
                    <p className="text-xs opacity-90">National Identity Card</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded flex items-center justify-center text-xs">
                    PHOTO
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="text-xs opacity-75">Name</p>
                    <p className="font-semibold">JOHN KILA</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-xs opacity-75">NID Number</p>
                      <p className="font-mono font-semibold">PNG1000001</p>
                    </div>
                    <div>
                      <p className="text-xs opacity-75">Date of Birth</p>
                      <p className="font-semibold">01/01/1990</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs opacity-75">Expires</p>
                    <p className="font-semibold">31/12/2034</p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <div className="w-12 h-12 bg-white/90 rounded flex items-center justify-center">
                    <QrCode className="h-8 w-8 text-black" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
