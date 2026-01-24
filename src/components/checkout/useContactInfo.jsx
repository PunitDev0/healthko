import { useState } from "react";

export function useContactInfo() {
  const [contactInfo, setContactInfo] = useState({
    firstName: "",
    lastName: "",
    birthDate: "",
    sex: "",
    phone: "",
    email: "",
  });

  const handleContactConfirm = () => {
    if (
      !contactInfo.firstName ||
      !contactInfo.lastName ||
      !contactInfo.birthDate ||
      !contactInfo.sex ||
      !contactInfo.phone ||
      !contactInfo.email
    ) {
      alert("Please fill all required fields");
      return false;
    }
    return true;
  };

  return { contactInfo, setContactInfo, handleContactConfirm };
}