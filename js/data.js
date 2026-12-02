/**
 * js/data.js
 * Cybersecurity Fundamentals Dashboard — Semester 2
 *
 * Array `topics` — data statik 8 topik Cybersecurity Fundamentals.
 * Status default: "not-started"
 */

const topics = [
  {
    id: "cia-triad",
    title: "CIA Triad",
    description: "Confidentiality, Integrity, and Availability — tiga prinsip asas keselamatan maklumat.",
    icon: "fa-solid fa-shield-halved",
    status: "not-started"
  },
  {
    id: "threats-attacks",
    title: "Types of Threats & Attacks",
    description: "Pelbagai jenis ancaman siber dan kaedah serangan yang biasa digunakan oleh penyerang.",
    icon: "fa-solid fa-skull-crossbones",
    status: "not-started"
  },
  {
    id: "cryptography",
    title: "Cryptography Basics",
    description: "Asas kriptografi: enkripsi, dekripsi, kunci simetri dan asimetri, serta fungsi hash.",
    icon: "fa-solid fa-key",
    status: "not-started"
  },
  {
    id: "network-security",
    title: "Network Security",
    description: "Keselamatan rangkaian: firewall, VPN, IDS/IPS, dan protokol keselamatan rangkaian.",
    icon: "fa-solid fa-network-wired",
    status: "not-started"
  },
  {
    id: "malware",
    title: "Malware & Ransomware",
    description: "Jenis-jenis malware termasuk virus, trojan, worm, spyware, dan ransomware.",
    icon: "fa-solid fa-bug",
    status: "not-started"
  },
  {
    id: "social-engineering",
    title: "Social Engineering",
    description: "Teknik manipulasi psikologi seperti phishing, pretexting, dan baiting.",
    icon: "fa-solid fa-user-secret",
    status: "not-started"
  },
  {
    id: "access-control",
    title: "Access Control & Authentication",
    description: "Model kawalan akses (DAC, MAC, RBAC), pengesahan pelbagai faktor, dan pengurusan identiti.",
    icon: "fa-solid fa-lock",
    status: "not-started"
  },
  {
    id: "incident-response",
    title: "Incident Response",
    description: "Fasa tindak balas insiden: Preparation, Detection, Containment, Eradication, Recovery.",
    icon: "fa-solid fa-bell",
    status: "not-started"
  }
];
