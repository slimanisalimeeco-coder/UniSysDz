export type TemplateCategory =
  | 'Business'
  | 'Cards'
  | 'Flyers'
  | 'Letters'
  | 'Education'
  | 'Resumes and Cover Letters'
  | 'Holiday';

export interface OfficeTemplateDef {
  id: string;
  title: string;
  titleAr: string;
  category: TemplateCategory;
  featuredOnHome?: boolean;
  landscape?: boolean;
  docFileName: string;
  variant:
    | 'welcome'
    | 'single-spaced'
    | 'snapshot-calendar'
    | 'first-toc'
    | 'modern-resume'
    | 'modern-cover-letter'
    | 'blue-spheres-letter'
    | 'restaurant-brochure'
    | 'education-brochure'
    | 'vivid-event-brochure'
    | 'bubbles-calendar'
    | 'banner-calendar'
    | 'metro-report'
    | 'student-report'
    | 'apa-paper'
    | 'award-cert'
    | 'employee-month'
    | 'service-invoice'
    | 'thank-you-letter'
    | 'party-flyer';
}

export const SUGGESTED_TEMPLATE_SEARCHES: TemplateCategory[] = [
  'Business',
  'Cards',
  'Flyers',
  'Letters',
  'Education',
  'Resumes and Cover Letters',
  'Holiday',
];

export const OFFICE_TEMPLATES: OfficeTemplateDef[] = [
  {
    id: 'welcome',
    title: 'Welcome to Word',
    titleAr: 'مرحباً بك في المعالج',
    category: 'Education',
    featuredOnHome: true,
    docFileName: 'Welcome_to_DzOffice_Writer',
    variant: 'welcome',
  },
  {
    id: 'single-spaced',
    title: 'Single spaced (blank)',
    titleAr: 'تباعد مفرد (فارغ)',
    category: 'Business',
    featuredOnHome: true,
    docFileName: 'Single_Spaced_Document',
    variant: 'single-spaced',
  },
  {
    id: 'snapshot-calendar',
    title: 'Snapshot calendar',
    titleAr: 'تقويم لقطة الشهر',
    category: 'Holiday',
    featuredOnHome: true,
    docFileName: 'Snapshot_Calendar_2026',
    variant: 'snapshot-calendar',
  },
  {
    id: 'first-toc',
    title: 'Insert your first table of contents',
    titleAr: 'إدراج أول جدول محتويات',
    category: 'Education',
    featuredOnHome: true,
    docFileName: 'Table_of_Contents_Guide',
    variant: 'first-toc',
  },
  {
    id: 'modern-resume',
    title: 'Modern chronological resume',
    titleAr: 'سيرة ذاتية حديثة مرتبة زمنياً',
    category: 'Resumes and Cover Letters',
    docFileName: 'Modern_Chronological_Resume',
    variant: 'modern-resume',
  },
  {
    id: 'modern-cover-letter',
    title: 'Modern chronological cover letter',
    titleAr: 'رسالة تغطية حديثة',
    category: 'Resumes and Cover Letters',
    docFileName: 'Modern_Cover_Letter',
    variant: 'modern-cover-letter',
  },
  {
    id: 'blue-spheres-letter',
    title: 'Blue spheres cover letter',
    titleAr: 'رسالة تغطية بدوائر زرقاء',
    category: 'Resumes and Cover Letters',
    docFileName: 'Blue_Spheres_Cover_Letter',
    variant: 'blue-spheres-letter',
  },
  {
    id: 'restaurant-brochure',
    title: 'Restaurant brochure',
    titleAr: 'مطوية مطعم أنيقة',
    category: 'Flyers',
    landscape: true,
    docFileName: 'Restaurant_Brochure',
    variant: 'restaurant-brochure',
  },
  {
    id: 'education-brochure',
    title: 'Education brochure',
    titleAr: 'مطوية تعليمية',
    category: 'Education',
    docFileName: 'Education_Brochure',
    variant: 'education-brochure',
  },
  {
    id: 'vivid-event-brochure',
    title: 'Vivid shapes event brochure',
    titleAr: 'مطوية فعالية بأشكال زاهية',
    category: 'Flyers',
    landscape: true,
    docFileName: 'Vivid_Event_Brochure',
    variant: 'vivid-event-brochure',
  },
  {
    id: 'bubbles-calendar',
    title: 'Bubbles appointment calendar',
    titleAr: 'تقويم المواعيد الأسبوعي',
    category: 'Business',
    docFileName: 'Appointment_Calendar',
    variant: 'bubbles-calendar',
  },
  {
    id: 'banner-calendar',
    title: 'Banner calendar',
    titleAr: 'تقويم بشعار علوي',
    category: 'Holiday',
    landscape: true,
    docFileName: 'Banner_Calendar_2026',
    variant: 'banner-calendar',
  },
  {
    id: 'metro-report',
    title: 'Metro report',
    titleAr: 'تقرير مترو مؤسسي',
    category: 'Business',
    docFileName: 'Metro_Annual_Report',
    variant: 'metro-report',
  },
  {
    id: 'student-report',
    title: 'Student report with photo',
    titleAr: 'تقرير طالب أكاديمي',
    category: 'Education',
    docFileName: 'Student_Research_Report',
    variant: 'student-report',
  },
  {
    id: 'apa-paper',
    title: 'Professional APA Style paper',
    titleAr: 'ورقة بحثية بنمط APA',
    category: 'Education',
    docFileName: 'APA_Style_Paper',
    variant: 'apa-paper',
  },
  {
    id: 'award-cert',
    title: "World's best award certificate",
    titleAr: 'شهادة تقدير مميزة',
    category: 'Cards',
    landscape: true,
    docFileName: 'Award_Certificate',
    variant: 'award-cert',
  },
  {
    id: 'employee-month',
    title: 'Colorful employee of the month',
    titleAr: 'موظف الشهر المتميز',
    category: 'Cards',
    landscape: true,
    docFileName: 'Employee_of_the_Month',
    variant: 'employee-month',
  },
  {
    id: 'service-invoice',
    title: 'Service invoice (Green Gradient)',
    titleAr: 'فاتورة خدمات احترافية',
    category: 'Business',
    docFileName: 'Service_Invoice',
    variant: 'service-invoice',
  },
  {
    id: 'thank-you-letter',
    title: 'General professional thank you letter',
    titleAr: 'رسالة شكر مهنية',
    category: 'Letters',
    docFileName: 'Professional_Thank_You_Letter',
    variant: 'thank-you-letter',
  },
  {
    id: 'party-flyer',
    title: 'Party invitation flyer',
    titleAr: 'بطاقة دعوة احتفالية',
    category: 'Holiday',
    docFileName: 'Celebration_Invitation_Flyer',
    variant: 'party-flyer',
  },
];

export interface RecentWorkspaceDoc {
  id: string;
  title: string;
  location: string;
  modifiedLabel: string;
  timestamp: number;
  pinned?: boolean;
  isCurrentWorkspace?: boolean;
}

export const STORAGE_KEY_RECENT_DOCS = 'dzoffice_recent_docs_v1';
export const STORAGE_KEY_PERSONAL_TEMPLATES = 'dzoffice_personal_templates_v1';

export const DEFAULT_RECENT_DOCS: RecentWorkspaceDoc[] = [
  {
    id: 'rec-rapport',
    title: 'RAPPORT DE SUIVI PÉDAGOGIQUE2.docx',
    location: 'Desktop',
    modifiedLabel: '6h ago',
    timestamp: Date.now() - 6 * 3600 * 1000,
    pinned: true,
  },
  {
    id: 'rec-rust-spec',
    title: 'UniSysDz_Kernel_Architecture.docx',
    location: 'D: » AI » rust-userland » docs',
    modifiedLabel: '10h ago',
    timestamp: Date.now() - 10 * 3600 * 1000,
    pinned: false,
  },
  {
    id: 'rec-cours',
    title: 'cours à reproduire odt.odt',
    location: 'D: » formation TIC et pratiques pédagogiques Edition 2026-2027 » Atelier 1',
    modifiedLabel: '13h ago',
    timestamp: Date.now() - 13 * 3600 * 1000,
    pinned: false,
  },
  {
    id: 'rec-opale',
    title: 'Table de correspondance OPALE.doc',
    location: 'Downloads',
    modifiedLabel: '13h ago',
    timestamp: Date.now() - 13.5 * 3600 * 1000,
    pinned: true,
  },
  {
    id: 'rec-mail',
    title: 'New Microsoft Word Document.docx',
    location: 'D: » AI » prompt » mail',
    modifiedLabel: 'Yesterday at 16:12',
    timestamp: Date.now() - 28 * 3600 * 1000,
    pinned: false,
  },
];

function appendHeading(el: HTMLElement, text: string, color = '#2b579a', size = '22px') {
  const h = document.createElement('h1');
  h.style.fontSize = size;
  h.style.fontWeight = '700';
  h.style.color = color;
  h.style.marginBottom = '10px';
  h.textContent = text;
  el.appendChild(h);
}

function appendSubheading(el: HTMLElement, text: string, color = '#1e293b') {
  const h2 = document.createElement('h2');
  h2.style.fontSize = '15px';
  h2.style.fontWeight = '700';
  h2.style.color = color;
  h2.style.marginTop = '12px';
  h2.style.marginBottom = '4px';
  h2.textContent = text;
  el.appendChild(h2);
}

function appendParagraph(el: HTMLElement, text: string, style?: Partial<CSSStyleDeclaration>) {
  const p = document.createElement('p');
  p.style.fontSize = '12.5px';
  p.style.marginBottom = '8px';
  p.style.lineHeight = '1.55';
  if (style) Object.assign(p.style, style);
  p.textContent = text;
  el.appendChild(p);
}

function appendSimpleTable(el: HTMLElement, headers: string[], rows: string[][], accent = '#2b579a') {
  const table = document.createElement('table');
  table.style.width = '100%';
  table.style.borderCollapse = 'collapse';
  table.style.margin = '10px 0';
  const thead = document.createElement('tr');
  headers.forEach((hd) => {
    const th = document.createElement('th');
    th.style.background = accent;
    th.style.color = '#ffffff';
    th.style.padding = '6px 8px';
    th.style.fontSize = '11.5px';
    th.style.textAlign = 'left';
    th.style.border = '1px solid #cbd5e1';
    th.textContent = hd;
    thead.appendChild(th);
  });
  table.appendChild(thead);
  rows.forEach((r) => {
    const tr = document.createElement('tr');
    r.forEach((cell) => {
      const td = document.createElement('td');
      td.style.padding = '6px 8px';
      td.style.fontSize = '11.5px';
      td.style.border = '1px solid #cbd5e1';
      td.textContent = cell;
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });
  el.appendChild(table);
}

export function populateTemplateIntoElement(templateId: string, el: HTMLElement, isAr: boolean) {
  el.textContent = '';

  switch (templateId) {
    case 'welcome': {
      appendHeading(el, isAr ? 'مرحباً بك في DzOffice Writer' : 'Take a Tour · Welcome to DzOffice Writer', '#1e4e8c', '24px');
      appendParagraph(el, isAr ? 'دليل البدء السريع لتحرير المستندات الاحترافية على نظام UniSysDz.' : 'Get productive quickly with styles, page rulers, layout presets, and citation tools.');
      appendSubheading(el, '1. Explore Ribbon Tabs & Page Rulers', '#2b579a');
      appendParagraph(el, 'Use Home for fonts and paragraph dialog controls, Layout for margins and columns, and Review for comments and proofing.');
      appendSubheading(el, '2. Apply Design Themes & Exports', '#2b579a');
      appendParagraph(el, 'Switch document themes under Design or export clean HTML, Markdown, and print-ready PDF copies from File.');
      break;
    }
    case 'single-spaced': {
      appendParagraph(el, isAr ? 'مستند بتباعد أسطر مفرد — ابدأ الكتابة هنا...' : 'Single-spaced clean document — start typing here...', {
        lineHeight: '1.15',
        marginBottom: '2px',
      });
      break;
    }
    case 'snapshot-calendar':
    case 'banner-calendar': {
      appendHeading(el, 'January 2026', '#3f6212', '24px');
      appendParagraph(el, isAr ? 'التقويم الشهري — أحداث ومواعيد المشروع' : 'Monthly Planning Schedule · UniSysDz Workspace', { color: '#475569' });
      appendSimpleTable(
        el,
        ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        [
          ['', '', '', '', '1', '2', '3'],
          ['4', '5', '6', '7', '8', '9', '10'],
          ['11', '12', '13', '14', '15', '16', '17'],
          ['18', '19', '20', '21', '22', '23', '24'],
          ['25', '26', '27', '28', '29', '30', '31'],
        ],
        '#4d7c0f'
      );
      break;
    }
    case 'first-toc': {
      appendHeading(el, 'Insert your first Table of Contents', '#1e4e8c', '22px');
      appendParagraph(el, 'Apply Heading 1 and Heading 2 styles to sections below, then click References → Table of Contents to refresh.');
      appendSubheading(el, 'Table of Contents', '#1e4e8c');
      appendParagraph(el, '1. Executive Summary ......................................................... Page 1');
      appendParagraph(el, '2. System Architecture & Methods ....................................... Page 2');
      appendParagraph(el, '3. Evaluation & Conclusion ................................................. Page 3');
      break;
    }
    case 'modern-resume': {
      appendHeading(el, 'ZURAIDE ELORRIAGA', '#b45309', '22px');
      appendParagraph(el, 'Algiers, DZ · +213 555 0133 · contact@unisysdz.local · portfolio.example', { color: '#78350f' });
      appendSubheading(el, 'EXPERIENCE', '#b45309');
      appendParagraph(el, 'Senior Systems Engineer · UniSysDz Lab (2023 – Present) — Designed modular Rust desktop applications and office document workflows.');
      appendParagraph(el, 'Software Developer · Maghreb Cloud Systems (2020 – 2023) — Delivered accessible web and native client interfaces.');
      appendSubheading(el, 'EDUCATION', '#b45309');
      appendParagraph(el, 'M.Sc. in Computer Science — University of Science and Technology');
      appendSubheading(el, 'SKILLS', '#b45309');
      appendParagraph(el, 'Rust · TypeScript · React · Technical Documentation · UI Architecture');
      break;
    }
    case 'modern-cover-letter':
    case 'blue-spheres-letter':
    case 'thank-you-letter': {
      const accent = templateId === 'modern-cover-letter' ? '#b45309' : '#2b579a';
      appendHeading(el, templateId === 'thank-you-letter' ? 'Professional Thank You Letter' : 'Cover Letter · [Full Name]', accent, '20px');
      appendParagraph(el, `Date: ${new Date().toLocaleDateString()} · Hiring Manager, Engineering Department`);
      appendParagraph(el, 'Dear Hiring Manager,');
      appendParagraph(
        el,
        templateId === 'thank-you-letter'
          ? 'Thank you very much for taking the time to meet with me today. Our discussion about upcoming architecture milestones reinforced my enthusiasm for contributing to your team.'
          : 'I am pleased to submit my application for the Software Architecture role. With deep experience across systems software, clean UI tooling, and technical writing, I would be honored to help advance your roadmap.'
      );
      appendParagraph(el, 'Sincerely,\n[Your Name]');
      break;
    }
    case 'restaurant-brochure': {
      appendHeading(el, 'RESTAURANT · SEASONAL MENU & STORY', '#991b1b', '20px');
      appendParagraph(el, 'Fresh Mediterranean & North African cuisine crafted daily from local harvests.');
      appendSimpleTable(
        el,
        ['Course', 'Signature Dish', 'Notes'],
        [
          ['Starter', 'Harissa Roasted Peppers', 'Olive oil & warm flatbread'],
          ['Main', 'Tagine of Braised Lamb', 'Preserved lemon & saffron'],
          ['Dessert', 'Orange Blossom Pastilla', 'Toasted almonds & honey'],
        ],
        '#1f2937'
      );
      break;
    }
    case 'education-brochure':
    case 'vivid-event-brochure': {
      appendHeading(el, templateId === 'education-brochure' ? 'Early Learning & Tech Academy' : 'EVENT SERIES 2026', '#1e3a8a', '22px');
      appendParagraph(el, 'Program overview, workshop schedule, and registration details.');
      appendSubheading(el, 'Key Highlights', '#1e3a8a');
      appendParagraph(el, '• Hands-on workshops led by domain mentors\n• Open community labs & project showcases\n• Certificates of completion for all attendees');
      break;
    }
    case 'bubbles-calendar': {
      appendHeading(el, 'WEEK OF [DATE] · Appointment Calendar', '#0369a1', '20px');
      appendSimpleTable(
        el,
        ['Time', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        [
          ['09:00', 'Architecture Sync', 'Client Review', 'Design Critique', 'Sprint Planning', 'Demo Prep'],
          ['11:00', 'Documentation', 'Code Audit', 'Lab Testing', 'Deep Work', 'Team Demo'],
          ['14:00', 'Follow-up Calls', 'QA Triage', 'Workshop', 'Release Check', 'Retrospective'],
        ],
        '#0369a1'
      );
      break;
    }
    case 'metro-report':
    case 'student-report': {
      appendHeading(el, templateId === 'metro-report' ? '[REPORT TITLE] · 2026' : 'Student Research Report', '#0f766e', '24px');
      appendParagraph(el, 'Author: Slimani Salim · UniSysDz Documentation Studio · Date: ' + new Date().toLocaleDateString(), { color: '#475569' });
      appendSubheading(el, 'Executive Overview', '#0f766e');
      appendParagraph(el, 'Summarize project goals, measurable outcomes, and strategic recommendations clearly using concise paragraphs and supporting tables.');
      break;
    }
    case 'apa-paper': {
      appendParagraph(el, 'RUNNING HEAD: PAPER TITLE', { fontSize: '10px', color: '#64748b' });
      appendHeading(el, 'Paper Title: Up to 12 Words on One or Two Lines', '#0f172a', '20px');
      appendParagraph(el, 'Author First M. Last · Institutional Affiliation · Course Number and Name · Instructor · Date', { textAlign: 'center' });
      appendSubheading(el, 'Abstract', '#0f172a');
      appendParagraph(el, 'Provide a concise 150–250 word summary of your research questions, methods, key results, and implications.');
      break;
    }
    case 'award-cert':
    case 'employee-month': {
      appendHeading(el, templateId === 'award-cert' ? 'CERTIFICATE OF ACHIEVEMENT' : 'EMPLOYEE OF THE MONTH', '#e11d48', '24px');
      appendParagraph(el, 'This certificate is proudly presented to', { textAlign: 'center', color: '#475569' });
      appendHeading(el, 'Recipient Full Name', '#1e293b', '22px');
      appendParagraph(el, `In recognition of outstanding dedication, excellence, and teamwork · ${new Date().toLocaleDateString()}`, { textAlign: 'center' });
      break;
    }
    case 'service-invoice': {
      appendHeading(el, 'SERVICE INVOICE · #INV-2026-01', '#0d9488', '22px');
      appendParagraph(el, 'Billed To: Client Organization · Payment Terms: Net 15 Days');
      appendSimpleTable(
        el,
        ['QTY', 'DESCRIPTION', 'UNIT PRICE', 'LINE TOTAL'],
        [
          ['10', 'Systems Engineering & Consultation', '$120.00', '$1,200.00'],
          ['5', 'UI Specification & Prototyping', '$95.00', '$475.00'],
          ['—', 'Total Due', '—', '$1,675.00'],
        ],
        '#0d9488'
      );
      break;
    }
    case 'party-flyer': {
      appendHeading(el, 'PARTY INVITATION', '#4338ca', '26px');
      appendParagraph(el, 'Saturday, 21 August · 18:00 · Community Garden Pavilion', { textAlign: 'center', fontWeight: '600' });
      appendParagraph(el, "You're invited to celebrate with music, refreshments, and great company! RSVP to host@example.local.", { textAlign: 'center' });
      break;
    }
    default: {
      appendHeading(el, 'New Formatted Document', '#2b579a', '22px');
      appendParagraph(el, 'Start editing your content here.');
    }
  }
}
