import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
        <h1 className="text-2xl font-headline">Settings</h1>
        <Card>
        <CardHeader>
            <CardTitle>Profile Details</CardTitle>
            <CardDescription>Manage your personal information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="John Doe" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue="john.doe@example.com" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="mobile">Mobile Number</Label>
                    <Input id="mobile" defaultValue="+91 98765 43210" disabled />
                </div>
            </div>
             <Button>Save Changes</Button>
        </CardContent>
        </Card>
        
        <Card>
        <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>Manage your password and linked accounts.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <Button variant="outline">Change Password / MPIN</Button>
            <Separator/>
            <div className="space-y-2">
                <p className="font-medium">Manage Linked Bank Accounts</p>
                <div className="p-4 border rounded-lg flex items-center justify-between">
                    <p>HDFC Bank - **** **** 1234</p>
                    <Button variant="destructive" size="sm">Remove</Button>
                </div>
                <Button variant="secondary">Add New Account</Button>
            </div>
        </CardContent>
        </Card>
    </div>
  );
}
