import {
  Award,
  BatteryCharging,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Factory,
  Gauge,
  Headphones,
  Home,
  Landmark,
  Leaf,
  Lightbulb,
  MapPinned,
  PanelTop,
  PlugZap,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Timer,
  Wrench
} from 'lucide-react';

export const navItems = [
  ['Why Us', '#why-us'],
  ['Calculator', '#calculator'],
  ['Services', '#services'],
  ['Projects', '#portfolio'],
  ['FAQ', '#faq']
];

export const stats = [
  { value: 42, suffix: 'MW+', label: 'Solar capacity delivered' },
  { value: 820, suffix: '+', label: 'Homes and businesses powered' },
  { value: 31, suffix: '%', label: 'Average bill reduction' },
  { value: 25, suffix: ' yr', label: 'Performance assurance' }
];

export const features = [
  { icon: ShieldCheck, title: 'Certified Engineers', text: 'Experienced electrical and structural teams for precision rooftop, ground-mount, and EPC execution.' },
  { icon: ClipboardCheck, title: 'MNRE Compliant', text: 'Documentation, subsidy-readiness, approvals, and standards aligned for Indian solar projects.' },
  { icon: Sparkles, title: 'Premium Equipment', text: 'Tier-1 panels, bankable inverters, durable structures, branded protection, and smart monitoring.' },
  { icon: Timer, title: 'Fast Installation', text: 'Tight project governance, planned procurement, and clean handover with minimal business disruption.' },
  { icon: Award, title: '25-Year Performance', text: 'Performance-led design with warranties and predictable generation over the system lifecycle.' },
  { icon: Headphones, title: 'Lifetime Support', text: 'Annual maintenance, remote alerts, troubleshooting, and expansion advisory as needs grow.' }
];

export const services = [
  { icon: Home, title: 'Residential Solar', text: 'Elegant rooftop systems for villas, apartments, and high-consumption homes.' },
  { icon: Building2, title: 'Commercial Solar', text: 'ROI-focused rooftop plants for offices, hospitals, hotels, schools, and retail.' },
  { icon: Factory, title: 'Industrial Solar', text: 'High-capacity EPC for factories, warehouses, cold storage, and manufacturing units.' },
  { icon: Gauge, title: 'Solar Water Pumps', text: 'Reliable agriculture and institutional pumping systems with efficient controls.' },
  { icon: Lightbulb, title: 'Solar Street Lights', text: 'Smart, durable outdoor lighting for campuses, townships, and public infrastructure.' },
  { icon: Landmark, title: 'EPC Projects', text: 'End-to-end survey, design, approvals, procurement, installation, and commissioning.' },
  { icon: Wrench, title: 'Maintenance', text: 'Cleaning, thermal checks, performance audits, repair, and warranty coordination.' }
];

export const products = [
  { icon: PanelTop, title: 'Solar Panels', text: 'Mono PERC and TOPCon modules with high efficiency and long-term degradation control.' },
  { icon: PlugZap, title: 'Solar Inverters', text: 'On-grid, hybrid, and string inverter architectures matched to load profiles.' },
  { icon: BatteryCharging, title: 'Battery Storage', text: 'Backup and energy independence with modular lithium battery systems.' },
  { icon: Cpu, title: 'Monitoring Systems', text: 'Production analytics, alerts, remote visibility, and performance dashboards.' },
  { icon: ShieldCheck, title: 'DCDB & ACDB', text: 'Protection systems built with correct breakers, surge protection, and safety labeling.' },
  { icon: MapPinned, title: 'Mounting Structures', text: 'Wind-safe GI and aluminum structures designed for each roof and terrain.' }
];

export const processSteps = ['Survey', 'Design', 'Approval', 'Installation', 'Testing', 'Support'];

export const projects = [
  { title: 'Corporate Rooftop Plant', type: 'Commercial', capacity: '480 kW', location: 'Pune', impact: 'Rs 4.8L monthly savings' },
  { title: 'Premium Villa Net Metering', type: 'Residential', capacity: '12 kW', location: 'Bengaluru', impact: '92% bill offset' },
  { title: 'Manufacturing Unit EPC', type: 'Industrial', capacity: '1.2 MW', location: 'Ahmedabad', impact: '1,540 tons CO2 avoided' },
  { title: 'Municipal Street Lighting', type: 'Government', capacity: '640 lights', location: 'Jaipur', impact: 'Zero-grid night lighting' }
];

export const testimonials = [
  { name: 'Rohit Mehta', role: 'Director, MetalWorks India', text: 'The site survey, ROI planning, and installation quality felt like a premium infrastructure project, not a vendor job.', rating: 5 },
  { name: 'Ananya Rao', role: 'Homeowner', text: 'They made solar simple, elegant, and financially obvious. Our monitoring app became a daily habit.', rating: 5 },
  { name: 'Prakash Nair', role: 'Facilities Head', text: 'The handover documentation and support response are exactly what enterprise customers need.', rating: 5 }
];

export const faqs = [
  ['How much roof area do I need?', 'A typical 1 kW rooftop solar system needs around 80-100 sq. ft. of shadow-free space. We confirm exact feasibility during the survey.'],
  ['What is the usual payback period?', 'Most commercial systems recover investment in 3-5 years, while residential systems vary by tariff, subsidy eligibility, and monthly usage.'],
  ['Do you handle net metering and approvals?', 'Yes. We prepare technical documents, coordinate application steps, and support approval workflows wherever applicable.'],
  ['Which brands do you use?', 'We recommend bankable panel, inverter, structure, cable, and protection brands based on project size, warranty, and site conditions.'],
  ['Is maintenance required?', 'Yes, but it is light. Periodic cleaning, safety checks, and performance monitoring help protect generation and warranty outcomes.']
];
