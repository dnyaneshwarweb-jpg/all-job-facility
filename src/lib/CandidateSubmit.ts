import { Candidate } from "@/types/Candidate";

const WHATSAPP_NUMBER = "919765890620";

export function submitCandidate(form: Candidate) {
  if (
    !form.name ||
    !form.mobile ||
    !form.qualification ||
    !form.sector ||
    !form.agree
  ) {
    alert("Please fill all required fields.");
    return;
  }

  const message = `
📝 *New Candidate Registration*

👤 Name: ${form.name}
📱 Mobile: ${form.mobile}
🎂 Age: ${form.age}
🎓 Qualification: ${form.qualification}
💼 Experience: ${form.experience}
🏭 Job Sector: ${form.sector}
📍 Preferred City: ${form.city}
💰 Expected Salary: ${form.salary}

📝 Message:
${form.message}
`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;

  window.open(url, "_blank");
}