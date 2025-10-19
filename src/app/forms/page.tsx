'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Baby, Skull, Heart, CreditCard, Fingerprint, Camera } from 'lucide-react';

export default function FormsPage() {
  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Enrollment Forms</h1>
          <p className="text-muted-foreground mt-1">
            Birth, Death, Marriage, and NID enrollment forms (Web-based simulation)
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Select Form Type</CardTitle>
            <CardDescription>
              Choose the type of registration to perform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="nid" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="nid">
                  <CreditCard className="h-4 w-4 mr-2" />
                  NID Enrollment
                </TabsTrigger>
                <TabsTrigger value="birth">
                  <Baby className="h-4 w-4 mr-2" />
                  Birth
                </TabsTrigger>
                <TabsTrigger value="death">
                  <Skull className="h-4 w-4 mr-2" />
                  Death
                </TabsTrigger>
                <TabsTrigger value="marriage">
                  <Heart className="h-4 w-4 mr-2" />
                  Marriage
                </TabsTrigger>
              </TabsList>

              {/* NID Enrollment Form */}
              <TabsContent value="nid" className="space-y-4 pt-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="given_names">Given Names *</Label>
                    <Input id="given_names" placeholder="First and middle names" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="family_name">Family Name *</Label>
                    <Input id="family_name" placeholder="Last name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth *</Label>
                    <Input id="dob" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="M">Male</SelectItem>
                        <SelectItem value="F">Female</SelectItem>
                        <SelectItem value="X">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="province">Province *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select province" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="central">Central</SelectItem>
                        <SelectItem value="ncd">National Capital District</SelectItem>
                        <SelectItem value="morobe">Morobe</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mobile">Mobile Number</Label>
                    <Input id="mobile" placeholder="+675 ..." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tribe">Tribe</Label>
                    <Input id="tribe" placeholder="Tribal affiliation" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="clan">Clan</Label>
                    <Input id="clan" placeholder="Clan name" />
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Fingerprint className="h-5 w-5" />
                    Biometric Capture (Simulated)
                  </h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    <Button variant="outline" className="h-24">
                      <div className="text-center">
                        <Camera className="h-6 w-6 mx-auto mb-2" />
                        <p className="text-sm">Capture Photo</p>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-24">
                      <div className="text-center">
                        <Fingerprint className="h-6 w-6 mx-auto mb-2" />
                        <p className="text-sm">Capture Fingerprints</p>
                      </div>
                    </Button>
                    <Button variant="outline" className="h-24">
                      <div className="text-center">
                        <Camera className="h-6 w-6 mx-auto mb-2" />
                        <p className="text-sm">Capture Iris</p>
                      </div>
                    </Button>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1">Submit Enrollment</Button>
                  <Button variant="outline">Save Draft</Button>
                </div>
              </TabsContent>

              {/* Birth Registration Form */}
              <TabsContent value="birth" className="space-y-4 pt-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="birth_cert_no">Certificate Number</Label>
                    <Input id="birth_cert_no" placeholder="Auto-generated" disabled />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birth_date">Date of Birth *</Label>
                    <Input id="birth_date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="child_given_names">Child's Given Names *</Label>
                    <Input id="child_given_names" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="child_family_name">Child's Family Name *</Label>
                    <Input id="child_family_name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birth_hospital">Hospital/Village *</Label>
                    <Input id="birth_hospital" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="child_gender">Gender *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="M">Male</SelectItem>
                        <SelectItem value="F">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <h3 className="font-semibold mb-4">Parent Information</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="mother_name">Mother's Name *</Label>
                      <Input id="mother_name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mother_nid">Mother's NID</Label>
                      <Input id="mother_nid" placeholder="PNG..." />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="father_name">Father's Name *</Label>
                      <Input id="father_name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="father_nid">Father's NID</Label>
                      <Input id="father_nid" placeholder="PNG..." />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1">Register Birth</Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </TabsContent>

              {/* Death Registration Form */}
              <TabsContent value="death" className="space-y-4 pt-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="death_cert_no">Certificate Number</Label>
                    <Input id="death_cert_no" placeholder="Auto-generated" disabled />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="death_date">Date of Death *</Label>
                    <Input id="death_date" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deceased_nid">Deceased's NID</Label>
                    <Input id="deceased_nid" placeholder="PNG..." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deceased_name">Deceased's Name *</Label>
                    <Input id="deceased_name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="death_place">Place of Death *</Label>
                    <Input id="death_place" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cause_of_death">Cause of Death</Label>
                    <Input id="cause_of_death" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="informant_name">Informant Name *</Label>
                    <Input id="informant_name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="informant_relation">Relation to Deceased</Label>
                    <Input id="informant_relation" />
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1">Register Death</Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </TabsContent>

              {/* Marriage Registration Form */}
              <TabsContent value="marriage" className="space-y-4 pt-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="marriage_cert_no">Certificate Number</Label>
                    <Input id="marriage_cert_no" placeholder="Auto-generated" disabled />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="marriage_date">Date of Marriage *</Label>
                    <Input id="marriage_date" type="date" />
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <h3 className="font-semibold mb-4">Bride Information</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="bride_name">Full Name *</Label>
                      <Input id="bride_name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bride_nid">NID Number</Label>
                      <Input id="bride_nid" placeholder="PNG..." />
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <h3 className="font-semibold mb-4">Bridegroom Information</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="groom_name">Full Name *</Label>
                      <Input id="groom_name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="groom_nid">NID Number</Label>
                      <Input id="groom_nid" placeholder="PNG..." />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1">Register Marriage</Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
