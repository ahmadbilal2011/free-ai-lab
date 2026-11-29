// ============ YOUR SETTINGS: edit these, then Save ============
const S = {
  telegramChatId: 'YOUR_TELEGRAM_ID',              // the number from your "Only me" node
  n8nUrl: 'https://n8n-YOUR-IP-WITH-DASHES.sslip.io', // your n8n address, no / at the end
  aiUrl: 'http://bifrost:8080/v1/chat/completions',  // Bifrost (Lesson 05)
  aiModel: 'gemini/gemini-2.5-flash-lite',            // scores every job (big free allowance); any model your Bifrost key allows
  tailorModel: 'gemini/gemini-2.5-flash',            // writes CV + proposal for the best ones
  jsonMode: true,                                    // set false if your model rejects response_format
  jsearchKey: '',      // free RapidAPI key for JSearch (LinkedIn, Indeed, Glassdoor…). Empty = skipped
  adzunaAppId: '',     // free Adzuna developer app_id. Empty = skipped
  adzunaAppKey: '',    // free Adzuna developer app_key
  maxJobs: 50,         // jobs scored per day
  maxTailored: 15,     // best jobs that get a tailored CV + proposal per day (free AI budget)
  minScore: 6,         // fit score needed to get a CV + proposal (1-10); 6 includes strong matches that may be permanent
  fromEmail: 'YOUR_SENDING_EMAIL',   // the address your SMTP credential sends from
  myName: 'Ahmad Bilal',
};
// ============ YOUR MASTER CV: the only facts the AI may use ============
// Add real things here (e.g. Terraform, Argo CD, Wazuh, real numbers) and every future CV can use them.
// Never put ID / Iqama / passport numbers here: this text goes to free AI services.
const MASTER = {
  name: 'AHMAD BILAL',
  contact: { location: 'Riyadh, Saudi Arabia (GMT+3)', phone: 'YOUR_PHONE', email: 'YOUR_EMAIL', linkedin: 'linkedin.com/in/YOUR_LINKEDIN' },
  availability: 'Available immediately: remote contract, B2B/C2C retainer or fractional lead role (direct or via ELIFAI / Sysnetrix Pvt Ltd). Onsite: Saudi Arabia, UAE, Pakistan; willing to relocate.',
  headlines: {
    cloud: 'Senior Linux, Kubernetes & Cloud Architect | RHEL · GKE · OpenShift · AWS · PMP',
    infra: 'Cloud & IT Infrastructure Architect | Red Hat / Linux · VMware · Storage & Backup · PMP',
    manager: 'IT Infrastructure Architect & Manager | IT Operations · Hybrid Cloud · PMP',
  },
  summary: 'Senior IT Infrastructure & Cloud Operations professional (PMP-certified) with 13+ years designing, running and leading enterprise infrastructure across Linux/Unix/Windows, virtualization, storage, backup and cloud platforms (GCP, AWS, Azure), including national-scale projects in Saudi Arabia.',
  skills: ['Red Hat Enterprise Linux (RHEL 6-10)', 'Ubuntu / Debian', 'Oracle Solaris / HP-UX', 'Windows Server', 'Kubernetes', 'OpenShift / OKD', 'Rancher', 'Google Kubernetes Engine (GKE)', 'Google Cloud Platform (GCP)', 'AWS', 'Azure', 'Hybrid / multi-cloud operations', 'VMware vSphere 7 / vCenter / vCloud Director', 'Proxmox VE', 'Nutanix / Dell HCI', 'Huawei FusionCompute', 'Docker / Podman / LXC', 'Ansible', 'Red Hat Satellite', 'Jenkins', 'GitLab CI', 'Git / GitHub / Gitea', 'Prometheus', 'Grafana', 'Loki', 'Zabbix', 'Nagios / Cacti / SolarWinds', 'AppDynamics', 'Veeam Backup', 'Dell EMC Avamar / RecoverPoint', 'Huawei OceanStor', 'Apache / Nginx / Tomcat', 'HAProxy', 'MySQL', 'DNS / Active Directory', 'Ivanti ITSM & Asset Management', 'CyberArk / Arcon / Thycotic (PAM)', 'Asterisk / VICIdial / FreePBX (VoIP)', 'Data center design & capacity planning', 'IT operations leadership', 'Team management', 'Project management (PMP)'],
  roles: [
    { key: 'flint', company: 'Flint Consulting', place: 'Saudi Arabia', dates: 'Apr 2024 – Present',
      titles: { cloud: 'Sr. Linux / Kubernetes / Cloud Architect', infra: 'Infrastructure & Data-Center Architect', manager: 'Infrastructure & Data-Center Architect' },
      facts: ['Lead the design, capacity planning, deployment and operations of hybrid IT infrastructure across GCP, AWS, Red Hat, Veeam, Ivanti and VMware',
        'Manage and operate RHEL (8, 9, 10) and Ubuntu servers in a hybrid environment (GCP, GKE and VMware)',
        'GKE deployments and architecture with CI/CD (Jenkins, GitLab); Kubernetes with Rancher, OpenShift and OKD',
        'Monitoring and alerting with Zabbix, Prometheus and Grafana',
        'IT operations of an OTT platform; R&D on multi-cloud platforms',
        'Manage cross-functional technical teams and align infrastructure with business objectives',
        'Hardware: Dell, HP, IBM/Lenovo, Supermicro, H3C, Huawei, Cisco'] },
    { key: 'hawasabah', company: 'HAWASABAH', place: 'Saudi Arabia', dates: 'Jan 2023 – Mar 2024',
      titles: { cloud: 'Team Lead IT Operations / Sr. Linux Admin', infra: 'Team Lead IT Operations / Sr. Linux Admin', manager: 'Team Lead IT Operations / Sr. Linux Admin' },
      facts: ['National Performance Centre (ADAA) project: IT operations on Linux servers (RHEL 6-9, Ubuntu, Oracle Solaris, HP-UX)',
        'New deployments and automation with Ansible; patching and updates with Red Hat Satellite',
        'Backups and hypervisors (VMware vCenter, vCloud Director)',
        'Application performance tuning and monitoring with AppDynamics',
        'Led cross-functional teams delivering hybrid infrastructure across GCP, AWS, Red Hat, Veeam, Ivanti and VMware'] },
    { key: 'detasad', company: 'DETASAD', place: 'Saudi Arabia', dates: 'Dec 2019 – Jan 2023',
      titles: { cloud: 'Linux Admin / Infrastructure & Datacenter Specialist', infra: 'Linux Admin / Infrastructure & Datacenter Specialist', manager: 'Linux Admin / Infrastructure & Datacenter Specialist' },
      facts: ['National Grid (Saudi Electricity) project: led day-to-day data center operations on Linux servers, storage, backups and hypervisors',
        'Monitoring, new deployments, upgrades, backup and recovery; administered Ivanti ITSM',
        'Linux (RHEL, Ubuntu, Solaris, HP-UX); Apache, MySQL, DNS, SSH, HAProxy',
        'Backup with EMC Avamar and RecoverPoint; virtualization with VMware ESXi 6.7, Huawei FusionCompute, Nutanix',
        'Monitoring with SolarWinds, Cacti, Nagios; PAM with CyberArk, Arcon, Thycotic'] },
    { key: 'gerrys', company: "Gerry's Visa", place: 'Pakistan', dates: 'Apr 2019 – Nov 2019', titles: { cloud: 'Team Lead IT Operations', infra: 'Team Lead IT Operations', manager: 'Team Lead IT Operations' },
      facts: ['Led an IT operations team of 8; designed and deployed IT infrastructure including the data center', "Deployed the contact center (VICIdial / FreePBX) with backup; helped build regional IT support teams"] },
    { key: 'mercurial', company: 'Mercurial Minds', place: 'Pakistan', dates: 'Apr 2018 – Oct 2018', titles: { cloud: 'IT Operations Engineer', infra: 'IT Operations Engineer', manager: 'IT Operations Engineer' },
      facts: ['Linux (Debian) infrastructure and Asterisk IVR; supported an enterprise IVR for Telenor and a call center of up to 1,050 seats'] },
    { key: 'touchstone', company: 'Touchstone Communications', place: 'USA (remote) / Pakistan', dates: 'Feb 2015 – Nov 2018', titles: { cloud: 'System Engineer', infra: 'System Engineer', manager: 'System Engineer' },
      facts: ['Installations, troubleshooting and upgrades for US clients; deployed open-source SIP VoIP PBXs'] },
    { key: 'headstart', company: 'Headstart School Islamabad', place: 'Pakistan', dates: 'Aug 2011 – Mar 2015', titles: { cloud: 'IT Officer', infra: 'IT Officer', manager: 'IT Officer' },
      facts: ['IT infrastructure, CCTV, PBX, biometric RFID security, WAN and procurement for up to 14 branches'] },
  ],
  certifications: ['PMP (Certified)', 'AWS Architect Professional (Certified)', 'Red Hat RHCSA v9 (Certified)', 'VMware VCP-DCV 2022 (Certified)', 'Azure Administrator AZ-104 (Certified, expired)', 'Red Hat RHCE (Training)', 'HCIE R&S (Training, written exam)', 'LinkedIn Learning: Azure for DevOps; Cloud-Native Infrastructure with Kubernetes'],
  education: ['BA, Gomal University', 'DAE (Electrical), PBTE Lahore'],
  languages: 'English, Urdu, Punjabi',
};

const input = $input.first().json || {};
if (input.query && input.query.a) return [{ json: { ...S, master: MASTER, mode: 'button', query: input.query } }];   // a Telegram button was tapped
const what = String(input['What do you want?'] || '');
const pasted = what.startsWith('Score');
const job = pasted ? {
  id: 'p' + Date.now().toString(36),
  title: String(input['Job title'] || 'Pasted job').trim(),
  company: String(input['Company'] || '').trim(),
  url: String(input['Job link'] || '').trim(),
  contact_email: String(input['Contact email (if any)'] || '').trim(),
  description: String(input['Job description'] || '').trim().slice(0, 12000),
  location: '', salary: '', source: 'Pasted', published: new Date().toISOString(), pasted: true,
} : null;
return [{ json: { ...S, master: MASTER, mode: pasted ? 'paste' : 'search', pastedJob: job, startedAt: new Date().toISOString() } }];
