export type Course = {
  id: string;
  title: string;
  slug: string;
  image: string; // new field
};

export const courses: Course[] = [
  {
    id: 'rhel-vmware',
    title: 'RHEL/Windows + VMware + Horizon VDI',
    slug: 'rhel-windows-vmware-horizon-vdi',
    image: '/courses/rhel-vmware.jpg',
  },
  {
    id: 'linux-citrix',
    title: 'Linux/Windows + Citrix + VDI',
    slug: 'linux-windows-citrix-vdi',
    image: '/courses/linux-citrix.jpg',
  },
  {
    id: 'az104-avd',
    title: 'Azure Administration (AZ-104) + Azure Virtual Desktops (AVD)',
    slug: 'azure-az104-avd',
    image: '/courses/az104-avd.jpg',
  },
  {
    id: 'sap-fico',
    title: 'SAP - FICO with S/4HANA',
    slug: 'sap-fico-s4hana',
    image: '/courses/sap-fico.jpg',
  },
  {
    id: 'sap-abap',
    title: 'SAP - ABAP with S/4HANA',
    slug: 'sap-abap-s4hana',
    image: '/courses/sap-abap.jpg',
  },
  {
    id: 'sap-mm',
    title: 'SAP - MM with S/4HANA',
    slug: 'sap-mm-s4hana',
    image: '/courses/sap-mm.jpg',
  },
  {
    id: 'sap-sd',
    title: 'SAP - SD with S/4HANA',
    slug: 'sap-sd-s4hana',
    image: '/courses/sap-sd.jpg',
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    slug: 'cyber-security',
    image: '/courses/cyber-security.jpg',
  },
  {
    id: 'data-ai',
    title: 'Data Science + AI',
    slug: 'data-science-ai',
    image: '/courses/data-ai.jpg',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud (AWS/Azure/Google) + DevOps',
    slug: 'cloud-aws-azure-google-devops',
    image: '/courses/cloud-devops.jpg',
  },
  {
    id: 'azure-security',
    title: 'Azure Cloud Security',
    slug: 'azure-cloud-security',
    image: '/courses/azure-security.jpg',
  },
  {
    id: 'netapp',
    title: 'NETAPP',
    slug: 'netapp',
    image: '/courses/netapp.jpg',
  },
  {
    id: 'veeam',
    title: 'VEEAM',
    slug: 'veeam',
    image: '/courses/veeam.jpg',
  },
  {
    id: 'powerbi-apps',
    title: 'Power BI / Power Apps',
    slug: 'power-bi-power-apps',
    image: '/courses/powerbi-apps.jpg',
  },
  {
    id: 'servicenow',
    title: 'Service Now',
    slug: 'service-now',
    image: '/courses/servicenow.jpg',
  },
];