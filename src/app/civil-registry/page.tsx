'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Baby, Skull, Heart, Plus } from 'lucide-react';

export default function CivilRegistryPage() {
  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Civil Registry</h1>
          <p className="text-muted-foreground mt-1">
            Birth, death, and marriage records management
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Birth Records</CardTitle>
              <Baby className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <p className="text-xs text-muted-foreground">+23 this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Death Records</CardTitle>
              <Skull className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">456</div>
              <p className="text-xs text-muted-foreground">+8 this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Marriage Records</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">789</div>
              <p className="text-xs text-muted-foreground">+12 this month</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Registry Records</CardTitle>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Record
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="births">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="births">
                  <Baby className="h-4 w-4 mr-2" />
                  Births
                </TabsTrigger>
                <TabsTrigger value="deaths">
                  <Skull className="h-4 w-4 mr-2" />
                  Deaths
                </TabsTrigger>
                <TabsTrigger value="marriages">
                  <Heart className="h-4 w-4 mr-2" />
                  Marriages
                </TabsTrigger>
              </TabsList>

              <TabsContent value="births" className="space-y-4 pt-4">
                <div className="text-center py-12 text-muted-foreground">
                  <Baby className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Birth records will be displayed here</p>
                  <p className="text-sm mt-2">Certificate management, parent details, and registration data</p>
                </div>
              </TabsContent>

              <TabsContent value="deaths" className="space-y-4 pt-4">
                <div className="text-center py-12 text-muted-foreground">
                  <Skull className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Death records will be displayed here</p>
                  <p className="text-sm mt-2">Certificate management, cause of death, and informant details</p>
                </div>
              </TabsContent>

              <TabsContent value="marriages" className="space-y-4 pt-4">
                <div className="text-center py-12 text-muted-foreground">
                  <Heart className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Marriage records will be displayed here</p>
                  <p className="text-sm mt-2">Certificate management, spouse details, and witness information</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
