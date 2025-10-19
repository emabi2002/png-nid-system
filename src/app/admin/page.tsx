'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Settings, Users, Shield, Database, Server } from 'lucide-react';

export default function AdminPage() {
  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">System Administration</h1>
          <p className="text-muted-foreground mt-1">
            System settings, user management, and configuration
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* System Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                System Settings
              </CardTitle>
              <CardDescription>Core system configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="system_name">System Name</Label>
                <Input id="system_name" defaultValue="PNG National Identity System" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nid_prefix">NID Number Prefix</Label>
                <Input id="nid_prefix" defaultValue="PNG" disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nid_next">Next NID Number</Label>
                <Input id="nid_next" defaultValue="1000100" type="number" />
              </div>
              <Button className="w-full">Save Settings</Button>
            </CardContent>
          </Card>

          {/* User Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                User Management
              </CardTitle>
              <CardDescription>System users and roles</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 border rounded">
                  <div>
                    <p className="font-medium text-sm">Administrator</p>
                    <p className="text-xs text-muted-foreground">Full system access</p>
                  </div>
                  <Badge>5 users</Badge>
                </div>
                <div className="flex items-center justify-between p-2 border rounded">
                  <div>
                    <p className="font-medium text-sm">Operator</p>
                    <p className="text-xs text-muted-foreground">Enrollment review & validation</p>
                  </div>
                  <Badge variant="secondary">12 users</Badge>
                </div>
                <div className="flex items-center justify-between p-2 border rounded">
                  <div>
                    <p className="font-medium text-sm">Enumerator</p>
                    <p className="text-xs text-muted-foreground">Field data collection</p>
                  </div>
                  <Badge variant="outline">48 users</Badge>
                </div>
              </div>
              <Button className="w-full" variant="outline">Manage Users</Button>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security & Compliance
              </CardTitle>
              <CardDescription>Security configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Biometric Match Thresholds</Label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Fingerprint</span>
                    <Input className="w-20" defaultValue="75" type="number" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Iris</span>
                    <Input className="w-20" defaultValue="80" type="number" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Face</span>
                    <Input className="w-20" defaultValue="70" type="number" />
                  </div>
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label>Session Timeout (minutes)</Label>
                <Input defaultValue="30" type="number" />
              </div>
              <Button className="w-full">Update Security</Button>
            </CardContent>
          </Card>

          {/* Database & Storage */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Database & Storage
              </CardTitle>
              <CardDescription>Database and storage metrics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Total Persons</span>
                <span className="font-medium">100</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Total Biometric Templates</span>
                <span className="font-medium">450</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Database Size</span>
                <span className="font-medium">245 MB</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Blob Storage</span>
                <span className="font-medium">1.2 GB</span>
              </div>
              <Separator />
              <Button className="w-full" variant="outline">
                <Server className="h-4 w-4 mr-2" />
                Backup Now
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* System Info */}
        <Card>
          <CardHeader>
            <CardTitle>System Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <p className="text-sm text-muted-foreground">Version</p>
                <p className="font-medium">1.0.0 (Prototype)</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Environment</p>
                <p className="font-medium">Development</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">API Status</p>
                <p className="font-medium text-green-600">Operational</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Backup</p>
                <p className="font-medium">2 hours ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
