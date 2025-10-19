'use client';

import { AdminLayout } from '@/components/admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { mockPersons, generateMockDuplicateCandidate } from '@/lib/mock-data';
import { GitMerge, User, Fingerprint, Eye, AlertTriangle } from 'lucide-react';

export default function DeduplicationPage() {
  // Simulate duplicate candidates
  const duplicatePairs = [
    {
      primary: mockPersons[0],
      candidates: [
        generateMockDuplicateCandidate(mockPersons[1], 87.5),
        generateMockDuplicateCandidate(mockPersons[2], 72.3),
      ]
    },
    {
      primary: mockPersons[3],
      candidates: [
        generateMockDuplicateCandidate(mockPersons[4], 91.2),
      ]
    },
  ];

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Deduplication</h1>
          <p className="text-muted-foreground mt-1">
            Review and merge suspected duplicate records
          </p>
        </div>

        <div className="space-y-4">
          {duplicatePairs.map((pair, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      Potential Duplicate Detected
                    </CardTitle>
                    <CardDescription>
                      Review candidates and decide if they should be merged
                    </CardDescription>
                  </div>
                  <Button variant="outline">
                    <GitMerge className="h-4 w-4 mr-2" />
                    Merge Records
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Primary Record */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Badge>Primary Record</Badge>
                      <span className="text-sm font-mono">{pair.primary.person_id}</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">
                          {pair.primary.given_names} {pair.primary.family_name}
                        </span>
                      </div>
                      <div className="text-sm space-y-1 text-muted-foreground">
                        <p>DOB: {pair.primary.date_of_birth}</p>
                        <p>Gender: {pair.primary.gender}</p>
                        <p>Province: {pair.primary.place_of_birth_province}</p>
                        <p>NID: {pair.primary.nids_number || 'Not issued'}</p>
                        <p>Mobile: {pair.primary.mobile_no}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="w-full">
                      <Eye className="h-4 w-4 mr-2" />
                      View Full Record
                    </Button>
                  </div>

                  {/* Duplicate Candidates */}
                  <div className="space-y-4">
                    {pair.candidates.map((candidate, candIndex) => (
                      <div key={candIndex} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <Badge variant="destructive">Match Score: {candidate.match_score.toFixed(1)}%</Badge>
                          <span className="text-xs font-mono text-muted-foreground">
                            {candidate.person_id}
                          </span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">
                              {candidate.person.given_names} {candidate.person.family_name}
                            </span>
                          </div>
                          <div className="text-sm space-y-1 text-muted-foreground">
                            <p>DOB: {candidate.person.date_of_birth}</p>
                            <p>Gender: {candidate.person.gender}</p>
                            <p>Province: {candidate.person.place_of_birth_province}</p>
                            <p>NID: {candidate.person.nids_number || 'Not issued'}</p>
                          </div>
                        </div>

                        <Separator />

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <p className="text-muted-foreground">Fingerprint</p>
                            <p className="font-medium flex items-center gap-1">
                              <Fingerprint className="h-3 w-3" />
                              {candidate.fingerprint_score?.toFixed(1)}%
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Iris</p>
                            <p className="font-medium flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {candidate.iris_score?.toFixed(1)}%
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Face</p>
                            <p className="font-medium">{candidate.face_score?.toFixed(1)}%</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Demographic</p>
                            <p className="font-medium">{candidate.demographic_score?.toFixed(1)}%</p>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button size="sm" variant="default" className="flex-1">
                            Merge
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1">
                            Not a Match
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
