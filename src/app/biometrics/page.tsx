'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Fingerprint, Eye, Camera, Activity } from 'lucide-react';

export default function BiometricsPage() {
  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Biometric Management</h1>
          <p className="text-muted-foreground mt-1">
            Biometric capture, matching, and device management
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Fingerprints</CardTitle>
              <Fingerprint className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4,532</div>
              <p className="text-xs text-muted-foreground">Templates stored</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Iris Scans</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3,891</div>
              <p className="text-xs text-muted-foreground">Templates stored</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Photos</CardTitle>
              <Camera className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4,210</div>
              <p className="text-xs text-muted-foreground">Images stored</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Match Rate</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">98.3%</div>
              <p className="text-xs text-muted-foreground">Accuracy</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Biometric Matching Service</CardTitle>
            <CardDescription>
              AFIS and iris matching engine status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Fingerprint className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">AFIS Engine</p>
                    <p className="text-sm text-muted-foreground">Fingerprint matching service</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="default">Operational</Badge>
                  <div className="text-right text-sm">
                    <p className="font-medium">1:N Search: 2.3s avg</p>
                    <p className="text-muted-foreground">1:1 Verify: 0.4s avg</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Eye className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Iris Matching Engine</p>
                    <p className="text-sm text-muted-foreground">Iris template matching service</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="default">Operational</Badge>
                  <div className="text-right text-sm">
                    <p className="font-medium">1:N Search: 1.8s avg</p>
                    <p className="text-muted-foreground">1:1 Verify: 0.3s avg</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                    <Camera className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">Face Recognition</p>
                    <p className="text-sm text-muted-foreground">Facial matching service (optional)</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="secondary">Standby</Badge>
                  <div className="text-right text-sm">
                    <p className="font-medium">Not configured</p>
                    <p className="text-muted-foreground">-</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Device Management</CardTitle>
            <CardDescription>
              Registered biometric capture devices
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="fingerprint">
              <TabsList>
                <TabsTrigger value="fingerprint">Fingerprint Scanners</TabsTrigger>
                <TabsTrigger value="iris">Iris Scanners</TabsTrigger>
                <TabsTrigger value="tablet">Tablets</TabsTrigger>
              </TabsList>

              <TabsContent value="fingerprint" className="space-y-4 pt-4">
                <div className="space-y-2">
                  {['MARC10', 'MELO31'].map((model, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">Mantra {model}</p>
                        <p className="text-xs text-muted-foreground">Serial: MAN-{model}-{String(i + 1).padStart(3, '0')}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline">FAP{model === 'MARC10' ? '10' : '30'}</Badge>
                        <Badge variant="default">Active</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="iris" className="space-y-4 pt-4">
                <div className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <p className="font-medium">Mantra MIS100V2</p>
                    <p className="text-xs text-muted-foreground">Serial: MAN-IRIS-001</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">Single Eye</Badge>
                    <Badge variant="default">Active</Badge>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="tablet" className="space-y-4 pt-4">
                <div className="space-y-2">
                  {['MOXA73', 'MOXA76'].map((model, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium">{model} Rugged Tablet</p>
                        <p className="text-xs text-muted-foreground">Serial: MOX-{model}-{String(i + 1).padStart(3, '0')}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline">
                          {model === 'MOXA73' ? 'FAP30 + Camera' : 'FAP50 + Iris'}
                        </Badge>
                        <Badge variant="default">Active</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
