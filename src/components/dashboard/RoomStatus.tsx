import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';

const RoomStatus = () => {
  return (
    <Card className="xl:col-span-3" x-chunk="dashboard-01-chunk-4">
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Room Status</CardTitle>
        </div>
      </CardHeader>
      <div className="flex items-center justify-between">
        <CardContent>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="px-4">
                  <div className="font-medium">Occupied rooms</div>
                </TableCell>
                <TableCell className="text-right px-20">$250.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="px-4">
                  <div className="font-medium">Clean</div>
                </TableCell>
                <TableCell className="text-right px-20">$250.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="px-4">
                  <div className="font-medium">Dirt</div>
                </TableCell>
                <TableCell className="text-right px-20">$250.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="px-4">
                  <div className="font-medium">Inspected</div>
                </TableCell>
                <TableCell className="text-right px-20">$250.00</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
        <CardContent>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="px-4">
                  <div className="font-medium">Available rooms</div>
                </TableCell>
                <TableCell className="text-right px-20">$250.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="px-4">
                  <div className="font-medium">Clean</div>
                </TableCell>
                <TableCell className="text-right px-20">$250.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="px-4">
                  <div className="font-medium">Dirt</div>
                </TableCell>
                <TableCell className="text-right px-20">$250.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="px-4">
                  <div className="font-medium">Inspected</div>
                </TableCell>
                <TableCell className="text-right px-20">$250.00</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </div>
    </Card>
  );
};

export default RoomStatus;
