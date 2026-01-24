import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function ContactDialog({ contactInfo, setContactInfo, handleContactConfirm, open, setOpen }) {
  const onConfirm = () => {
    if (handleContactConfirm()) {
      setOpen(false); // Fixed: Use setOpen prop instead of setOpenContactDialog
    }
  };
  console.log(setOpen);
  

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50">
        <DialogHeader className="pb-4 border-b">
          <DialogTitle className="flex items-center gap-3 text-xl">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              👤
            </div>
            Patient Contact Info
          </DialogTitle>
        </DialogHeader>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>First Name *</Label>
              <Input
                value={contactInfo.firstName}
                onChange={(e) => setContactInfo({ ...contactInfo, firstName: e.target.value })}
                placeholder="First Name"
                className="mt-2"
              />
            </div>
            <div>
              <Label>Last Name *</Label>
              <Input
                value={contactInfo.lastName}
                onChange={(e) => setContactInfo({ ...contactInfo, lastName: e.target.value })}
                placeholder="Last Name"
                className="mt-2"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Date of Birth *</Label>
              <Input
                type="date"
                value={contactInfo.birthDate}
                onChange={(e) => setContactInfo({ ...contactInfo, birthDate: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Sex *</Label>
              <Select
                value={contactInfo.sex}
                onValueChange={(v) => setContactInfo({ ...contactInfo, sex: v })}
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label>Phone Number *</Label>
            <Input
              type="tel"
              value={contactInfo.phone}
              onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
              placeholder="+91 "
              className="mt-2"
            />
          </div>
          <div>
            <Label>Email *</Label>
            <Input
              type="email"
              value={contactInfo.email}
              onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
              placeholder="email@example.com"
              className="mt-2"
            />
          </div>
          <Button onClick={onConfirm} className="w-full bg-blue-600 hover:bg-blue-700">
            Confirm
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}