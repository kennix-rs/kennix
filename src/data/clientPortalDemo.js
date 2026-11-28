/**
 * Demo customers for the Client Portal preview. They are the same people, emails and journey IDs as
 * the Telesales and Sales portal demos (and the backend's seed_demo), so the preview tells the same
 * story: a requirement being confirmed, a meeting fixed, land identified, a site visit done, a
 * quotation shared, a booked project, and one journey that is no longer active.
 *
 * Only what a customer may see is here: their requirement, where the journey stands, their next
 * meeting or visit, the land KENNIX found and the shared quotation with the architect's attachment. Internal notes, the call
 * feedback thread, team owners, agents and asking prices are never sent to the Client Portal.
 */

const ist = (date, time = '10:00') => `${date}T${time}:00+05:30`;

/** Customer-facing progress, in order. A journey sits at one of these. */
export const PROGRESS_STEPS = [
  { key: 'enquiry', label: 'Enquiry received', detail: 'Our team will call you to understand what you want to build.' },
  { key: 'confirming', label: 'Requirement confirmed', detail: 'We are confirming your requirement and fixing a meeting with our Sales team.' },
  { key: 'meeting', label: 'Meeting with KENNIX', detail: 'A KENNIX Sales consultant meets you to understand the details.' },
  { key: 'site_visit', label: 'Site visit', detail: 'We visit the plot to check access, road width, soil and water.' },
  { key: 'quotation', label: 'Quotation', detail: 'Our architect prepares an estimate for your home.' },
  { key: 'booked', label: 'Booked', detail: 'Your token is received and the Architecture team takes over.' },
];

const emptyRequirement = {
  customerType: '', propertyType: '', description: '', budget: '', size: '', timeline: '', locations: [], landStatus: '',
};

export const demoCustomers = [
  {
    name: 'Rahul Sharma',
    email: 'rahul.sharma@gmail.com',
    city: 'Mohali',
    journeys: [
      {
        journeyId: 'KX-2026-000241',
        createdAt: '2026-10-18T04:10:00.000Z',
        progress: 'confirming',
        requirement: {
          customerType: 'Individual', propertyType: 'Individual House (1 Floor / Villa)', description: '3 BHK independent family residence',
          budget: 'Below ₹1 Cr', size: '1,000–1,500 sq ft', timeline: 'Immediate', locations: [{ name: 'Mohali', pincode: '160055' }], landStatus: 'Own Land',
        },
      },
      {
        journeyId: 'KX-2026-000261',
        createdAt: '2026-10-20T10:10:00.000Z',
        progress: 'enquiry',
        requirement: emptyRequirement,
      },
    ],
  },
  {
    name: 'Pooja Malhotra',
    email: 'pooja.malhotra.257@example.com',
    city: 'Kharar',
    journeys: [
      {
        journeyId: 'KX-2026-000257',
        createdAt: '2026-11-03T06:10:00.000Z',
        progress: 'meeting',
        requirement: {
          customerType: 'Individual', propertyType: 'Individual House (1 Floor / Villa)', description: '2 BHK accessible retirement residence',
          budget: '₹3–4 Cr', size: '3,000–3,500 sq ft', timeline: 'Immediate', locations: [{ name: 'Kharar', pincode: '140301' }], landStatus: 'Need to Source Land',
        },
        meeting: { at: ist('2026-11-16', '10:30'), done: false },
        land: { status: 'Land identified', option: { title: 'Kharar residential plot', location: 'Sunny Enclave, Kharar', area: '2,300 sq ft' } },
      },
    ],
  },
  {
    name: 'Sandeep Gill',
    email: 'sandeep.gill.245@example.com',
    city: 'Panchkula',
    journeys: [
      {
        journeyId: 'KX-2026-000245',
        createdAt: '2026-10-22T08:10:00.000Z',
        progress: 'site_visit',
        requirement: {
          customerType: 'Individual', propertyType: 'Duplex Villa', description: '2 BHK accessible retirement residence',
          budget: '₹3–4 Cr', size: '3,000–3,500 sq ft', timeline: 'Immediate', locations: [{ name: 'Panchkula', pincode: '134109' }], landStatus: 'Own Land',
        },
        meeting: { at: ist('2026-11-11', '12:00'), done: true },
        siteVisit: { at: ist('2026-11-13', '11:00'), done: true },
      },
    ],
  },
  {
    name: 'Ritu Bansal',
    email: 'ritu.bansal@example.com',
    city: 'Zirakpur',
    journeys: [
      {
        journeyId: 'KX-2026-000205',
        createdAt: '2026-10-09T11:30:00.000Z',
        progress: 'quotation',
        requirement: {
          customerType: 'Individual', propertyType: 'Independent House', description: 'Family home on own plot in Dhakoli',
          budget: '₹1.5–2 Cr', size: '2,000–2,500 sq ft', timeline: '1–3 months', locations: [{ name: 'Zirakpur', pincode: '140603' }], landStatus: 'Own Land',
        },
        meeting: { at: ist('2026-10-15', '11:30'), done: true },
        siteVisit: { at: ist('2026-10-20', '11:00'), done: true },
        quotation: { number: 'QT-000205', amount: 18500000, sharedAt: ist('2026-10-29', '16:00'), fileName: 'QT-000205.pdf' },
      },
    ],
  },
  {
    name: 'Gurleen Kaur',
    email: 'gurleen.kaur@example.com',
    city: 'Mohali',
    journeys: [
      {
        journeyId: 'KX-2026-000196',
        createdAt: '2026-10-03T10:30:00.000Z',
        progress: 'booked',
        requirement: {
          customerType: 'Individual', propertyType: 'Independent House', description: 'Independent home on own plot in Sector 70',
          budget: '₹2–3 Cr', size: '2,500–3,000 sq ft', timeline: 'Immediate', locations: [{ name: 'Mohali', pincode: '160062' }], landStatus: 'Own Land',
        },
        meeting: { at: ist('2026-10-08', '11:00'), done: true },
        siteVisit: { at: ist('2026-10-11', '11:00'), done: true },
        quotation: { number: 'QT-000196', amount: 24500000, sharedAt: ist('2026-10-16', '15:00'), fileName: 'QT-000196.pdf' },
        project: {
          reference: 'KX-PR-2026-000196',
          name: 'Kaur Residence, Sector 70',
          stage: 'Design',
          percentComplete: 8,
          targetPossession: 'March 2028',
          milestones: [
            { title: 'Handover call with your architect', date: '22 Oct 2026', status: 'completed' },
            { title: 'Soil test and plot survey', date: '5 Nov 2026', status: 'completed' },
            { title: 'Floor plans and elevation design', date: 'In progress', status: 'in_progress' },
            { title: 'Building plan approval', date: 'Jan 2027', status: 'upcoming' },
            { title: 'Foundation and plinth', date: 'Mar 2027', status: 'upcoming' },
          ],
          documents: [{ name: 'Soil_Test_Report.pdf' }, { name: 'Plot_Survey_Drawing.pdf' }],
        },
      },
    ],
  },
  {
    name: 'Anita Rawat',
    email: 'anita.rawat@example.com',
    city: 'Zirakpur',
    journeys: [
      {
        journeyId: 'KX-2026-000233',
        createdAt: '2026-10-20T04:30:00.000Z',
        progress: 'confirming',
        inactive: true,
        requirement: {
          customerType: 'Individual', propertyType: 'Individual House (1 Floor / Villa)', description: '2 BHK accessible retirement residence',
          budget: '₹1–1.5 Cr', size: '1,500–2,000 sq ft', timeline: '1–3 months', locations: [{ name: 'Zirakpur', pincode: '140603' }], landStatus: 'Own Land',
        },
      },
    ],
  },
];
