/* ─────────────────────────────────────────────────────────────────
   Customer Account Health Command Center | FlowPilot CRM
   script.js — All data, scoring, rendering, and interactivity
───────────────────────────────────────────────────────────────── */

'use strict';

// ── App State ──────────────────────────────────────────────────────
const state = {
  role: 'csm',
  filters: { segment: 'all', stage: 'all', tier: 'all', health: 'all' },
  selectedId: null
};

// ── Reference Date (simulated "today") ────────────────────────────
const TODAY = new Date('2026-05-30');

// ── Raw Account Data ───────────────────────────────────────────────
const ACCOUNTS = [
  {
    id: 1,
    name: 'PeopleFirst HR Partners',
    industry: 'Human Resources',
    segment: 'Mid-Market',
    stage: 'Renewal',
    tier: 'Tier 1',
    arr: 87000,
    renewalDate: '2026-07-15',
    csmOwner: 'Jordan Ellis',
    tamOwner: 'Marcus Chen',
    lastActivity: '2026-05-20',
    scores: {
      productAdoption: 62,
      stakeholderEngagement: 45,
      sentiment: 55,
      renewalRisk: 70,
      expansionPotential: 40,
      supportHealth: 60,
      techStability: 65,
      ticketSeverity: 75,
      resolutionTime: 55,
      implProgress: 80,
      licenseUtilization: 90
    },
    churnRisk: 'High',
    churnRiskDrivers: [
      'Champion vacancy creating a decision-making gap at renewal',
      'Adoption declined 18% — reduced perceived product value',
      '2 unresolved P2 tickets adding day-to-day friction',
      'Renewal in 46 days with no confirmed intent from new stakeholder'
    ],
    healthScoreDrivers: {
      csm: [
        { factor: 'Stakeholder Engagement', score: 45, impact: 'negative', note: 'Champion vacancy has left no active internal advocate in the account' },
        { factor: 'Renewal Risk', score: 30, impact: 'negative', note: 'High renewal risk with 46 days remaining and no confirmed renewal intent' },
        { factor: 'Sentiment', score: 55, impact: 'negative', note: 'Post-champion disengagement is suppressing confidence and responsiveness' },
        { factor: 'Product Adoption', score: 62, impact: 'negative', note: 'Adoption decline suggests reduced perceived platform value' }
      ],
      tam: [
        { factor: 'Ticket Severity', score: 25, impact: 'negative', note: 'Two unresolved P2 tickets are creating active workflow disruption' },
        { factor: 'Resolution Time', score: 55, impact: 'negative', note: 'Slow ticket resolution is compounding technical frustration' },
        { factor: 'License Utilization', score: 90, impact: 'positive', note: 'High utilization indicates broad team deployment despite friction' },
        { factor: 'Implementation Progress', score: 80, impact: 'positive', note: 'Core implementation complete; technical foundation is present' }
      ]
    },
    playbookReason: {
      csm: 'Champion departure has left a leadership gap — the Executive Re-Engagement Playbook is the priority to identify and activate a new internal sponsor before the 46-day renewal window closes.',
      tam: 'Unresolved P2 tickets with slow resolution times require immediate escalation to prevent further trust erosion before renewal.'
    },
    sentimentNote: 'Primary contact is disengaged following champion departure. Remaining team contacts are uncertain about renewal value.',
    openRisks: ['Champion departed — replacement not yet identified', 'Product adoption down 18% vs Q1', '2 unresolved P2 tickets (workflow sync failures)'],
    mainRiskSignal: 'Champion departure + renewal in 46 days',
    trend: 'Down',
    nextBestAction: {
      csm: 'Schedule executive business review with new internal sponsor',
      tam: 'Escalate open P2 tickets and review integration stability before renewal'
    },
    playbook: {
      csm: 'Executive Re-Engagement Playbook',
      tam: 'Technical Escalation & Stabilization Playbook'
    },
    timelineNotes: [
      { date: '2026-05-20', note: 'Primary champion Sarah Nolan resigned; new point of contact TBD' },
      { date: '2026-05-10', note: 'Product adoption rate dropped 18% vs Q1 benchmark' },
      { date: '2026-04-28', note: 'Two P2 support tickets opened — workflow sync failures reported' },
      { date: '2026-04-15', note: 'Expansion discussion paused due to internal budget freeze' },
      { date: '2026-03-22', note: 'QBR completed — low executive attendance, CSM flagged concern' }
    ],
    trendNotes: {
      '30': 'Adoption declining, champion gap creating decision-making uncertainty',
      '60': 'QBR completed but executive engagement dropped significantly',
      '90': 'Account was Yellow; slipped to Red after champion departure and ticket backlog'
    }
  },
  {
    id: 2,
    name: 'Brightside Property Group',
    industry: 'Real Estate & Property Management',
    segment: 'Enterprise',
    stage: 'Expansion',
    tier: 'Tier 1',
    arr: 145000,
    renewalDate: '2026-11-20',
    csmOwner: 'Priya Desai',
    tamOwner: 'Thomas Wright',
    lastActivity: '2026-05-28',
    scores: {
      productAdoption: 88,
      stakeholderEngagement: 90,
      sentiment: 85,
      renewalRisk: 15,
      expansionPotential: 80,
      supportHealth: 92,
      techStability: 92,
      ticketSeverity: 10,
      resolutionTime: 95,
      implProgress: 100,
      licenseUtilization: 78
    },
    churnRisk: 'Low',
    churnRiskDrivers: [
      'No significant churn drivers identified',
      'Executive sponsor actively engaged and vocal about value',
      'Expansion interest signals strong long-term intent'
    ],
    healthScoreDrivers: {
      csm: [
        { factor: 'Stakeholder Engagement', score: 90, impact: 'positive', note: 'Executive sponsor is highly active and driving internal advocacy' },
        { factor: 'Product Adoption', score: 88, impact: 'positive', note: 'Strong adoption across all regional teams ahead of benchmark' },
        { factor: 'Support Health', score: 92, impact: 'positive', note: 'Zero active support friction — clean, stable usage environment' },
        { factor: 'Renewal Risk', score: 85, impact: 'positive', note: 'Very low renewal risk; expansion signals further strengthen retention' }
      ],
      tam: [
        { factor: 'Technical Stability', score: 92, impact: 'positive', note: 'All integrations validated and running without incident' },
        { factor: 'Implementation Progress', score: 100, impact: 'positive', note: 'Fully complete implementation — all milestones achieved' },
        { factor: 'Resolution Time', score: 95, impact: 'positive', note: 'Support tickets resolved rapidly when raised' },
        { factor: 'License Utilization', score: 78, impact: 'positive', note: 'Strong utilization — approaching capacity, worth monitoring for expansion' }
      ]
    },
    playbookReason: {
      csm: 'Strong health and active expansion interest make this account ready for the Expansion Readiness Playbook — timing is right to formalize the proposal.',
      tam: 'Approaching license capacity with full implementation complete — Capacity Planning Playbook applies to support the expansion conversation.'
    },
    sentimentNote: 'Executive sponsor is highly engaged and vocal about platform value. Team reports strong satisfaction across all departments.',
    openRisks: ['Minor license headroom — approaching 78% utilization', 'Expansion conversation in early stage'],
    mainRiskSignal: 'No critical risks — strong expansion candidate',
    trend: 'Up',
    nextBestAction: {
      csm: 'Present expansion proposal for additional team licenses and workflow modules',
      tam: 'Review license utilization trend and prepare capacity forecast'
    },
    playbook: {
      csm: 'Expansion Readiness Playbook',
      tam: 'License Optimization & Capacity Planning Playbook'
    },
    timelineNotes: [
      { date: '2026-05-28', note: 'VP of Operations requested expansion conversation for Q3' },
      { date: '2026-05-14', note: 'Executive sponsor confirmed strong satisfaction at leadership roundtable' },
      { date: '2026-04-20', note: 'Completed onboarding for 3 new regional teams — adoption ahead of schedule' },
      { date: '2026-03-30', note: 'QBR — all green; customer shared FlowPilot case study interest' }
    ],
    trendNotes: {
      '30': 'Expansion signals emerging — VP actively interested in adding seats',
      '60': 'Full implementation complete; usage increasing month-over-month',
      '90': 'Consistently Green since implementation; executive relationship strong'
    }
  },
  {
    id: 3,
    name: 'NovaCare Health Services',
    industry: 'Healthcare & Patient Services',
    segment: 'Mid-Market',
    stage: 'Adoption',
    tier: 'Tier 2',
    arr: 120000,
    renewalDate: '2026-08-01',
    csmOwner: 'Jordan Ellis',
    tamOwner: 'Aisha Okafor',
    lastActivity: '2026-04-08',
    scores: {
      productAdoption: 70,
      stakeholderEngagement: 65,
      sentiment: 72,
      renewalRisk: 45,
      expansionPotential: 55,
      supportHealth: 68,
      techStability: 72,
      ticketSeverity: 45,
      resolutionTime: 68,
      implProgress: 75,
      licenseUtilization: 65
    },
    churnRisk: 'Medium',
    churnRiskDrivers: [
      'Adoption plateau — mid-tier users not achieving consistent value',
      'No confirmed renewal intent with 62 days remaining',
      'Stakeholder engagement inconsistent across departments'
    ],
    healthScoreDrivers: {
      csm: [
        { factor: 'Product Adoption', score: 70, impact: 'neutral', note: 'Adoption plateaued — mid-tier users are present but not deeply engaged' },
        { factor: 'Stakeholder Engagement', score: 65, impact: 'neutral', note: 'Engagement inconsistent across departments; no single champion driving usage' },
        { factor: 'Renewal Risk', score: 55, impact: 'neutral', note: 'Moderate risk with renewal in 62 days and no confirmed intent yet' },
        { factor: 'Sentiment', score: 72, impact: 'neutral', note: 'Mixed sentiment — satisfied with support but not realizing full platform value' }
      ],
      tam: [
        { factor: 'Technical Stability', score: 72, impact: 'neutral', note: 'Minor instability signals present but no critical issues' },
        { factor: 'License Utilization', score: 65, impact: 'neutral', note: 'Below optimal utilization — available capacity not being leveraged' },
        { factor: 'Ticket Severity', score: 55, impact: 'neutral', note: 'Ticket severity manageable; one P3 open but not escalating' }
      ]
    },
    playbookReason: {
      csm: 'Adoption plateau with a 62-day renewal window activates the Adoption Recovery Playbook — mid-tier user activation is the lever to confirm renewal intent.',
      tam: 'Stale engagement and moderate utilization gaps call for a Mid-Cycle Technical Health Review to unblock adoption barriers before renewal.'
    },
    sentimentNote: 'Customer is satisfied with support responsiveness but adoption is inconsistent across teams. Mid-tier users have not seen enough value yet.',
    openRisks: ['Adoption plateaued at 70% — mid-tier users not fully activated', 'Renewal in 62 days with moderate risk score', '1 open P3 ticket'],
    mainRiskSignal: 'Adoption plateau + renewal in 62 days',
    trend: 'Stable',
    nextBestAction: {
      csm: 'Launch targeted adoption campaign for mid-tier users; reconfirm renewal intent',
      tam: 'Investigate adoption blockers and confirm integration milestone completion'
    },
    playbook: {
      csm: 'Adoption Recovery Playbook',
      tam: 'Technical Health Review Playbook'
    },
    timelineNotes: [
      { date: '2026-05-15', note: 'Usage report shows 70% adoption — same as prior 2 months' },
      { date: '2026-05-01', note: 'P3 ticket opened for report export formatting issue' },
      { date: '2026-04-10', note: 'Mid-cycle check-in completed — team receptive but engagement inconsistent' },
      { date: '2026-03-18', note: 'Initial implementation complete; adoption training delivered' }
    ],
    trendNotes: {
      '30': 'Adoption flat — mid-tier users have not engaged with advanced workflows',
      '60': 'Implementation complete but rollout uneven across departments',
      '90': 'Strong start post-onboarding; momentum has leveled off'
    }
  },
  {
    id: 4,
    name: 'Summit Legal Associates',
    industry: 'Legal & Professional Services',
    segment: 'Enterprise',
    stage: 'Expansion',
    tier: 'Tier 1',
    arr: 210000,
    renewalDate: '2027-01-20',
    csmOwner: 'Priya Desai',
    tamOwner: 'Thomas Wright',
    lastActivity: '2026-05-27',
    scores: {
      productAdoption: 85,
      stakeholderEngagement: 88,
      sentiment: 90,
      renewalRisk: 10,
      expansionPotential: 92,
      supportHealth: 88,
      techStability: 90,
      ticketSeverity: 12,
      resolutionTime: 92,
      implProgress: 95,
      licenseUtilization: 82
    },
    churnRisk: 'Low',
    churnRiskDrivers: [
      'No churn drivers — account is healthy across all signals',
      'Early renewal discussion already initiated by customer',
      'Active expansion interest further strengthens retention outlook'
    ],
    healthScoreDrivers: {
      csm: [
        { factor: 'Sentiment', score: 90, impact: 'positive', note: 'Managing Partner describes FlowPilot as mission-critical to firm operations' },
        { factor: 'Expansion Potential', score: 92, impact: 'positive', note: 'Active interest in litigation workflow module drives growth signal' },
        { factor: 'Stakeholder Engagement', score: 88, impact: 'positive', note: 'Deep multi-stakeholder engagement across all practice areas' },
        { factor: 'Renewal Risk', score: 90, impact: 'positive', note: 'Customer initiated early renewal conversation — very low risk' }
      ],
      tam: [
        { factor: 'Technical Stability', score: 90, impact: 'positive', note: 'All integrations stable with no reported issues in 90 days' },
        { factor: 'Implementation Progress', score: 95, impact: 'positive', note: 'Full-firm deployment nearly complete — all milestones on track' },
        { factor: 'Resolution Time', score: 92, impact: 'positive', note: 'Consistently fast ticket resolution reinforces customer confidence' }
      ]
    },
    playbookReason: {
      csm: 'Flagship account with active expansion interest — the Expansion Readiness Playbook applies to formalize the litigation module opportunity and build the ROI case.',
      tam: 'Clean technical environment with near-complete implementation makes this account ready for the Enterprise Architecture Documentation Playbook.'
    },
    sentimentNote: 'Primary contact is engaged and reports strong value across all practice areas. Managing Partner described FlowPilot as mission-critical.',
    openRisks: ['No critical risks identified', 'Expansion pipeline should be formalized'],
    mainRiskSignal: 'No active risks — key expansion account',
    trend: 'Up',
    nextBestAction: {
      csm: 'Initiate formal expansion scoping for litigation workflow module',
      tam: 'Document integration architecture for expansion proposal'
    },
    playbook: {
      csm: 'Expansion Readiness Playbook',
      tam: 'Enterprise Architecture Documentation Playbook'
    },
    timelineNotes: [
      { date: '2026-05-27', note: 'Managing Partner requested demo of litigation workflow module' },
      { date: '2026-05-12', note: 'Full-firm adoption training completed — 95% staff activated' },
      { date: '2026-04-22', note: 'Customer submitted success story for FlowPilot community spotlight' },
      { date: '2026-03-15', note: 'Annual QBR — executive sponsor requested early renewal discussion' }
    ],
    trendNotes: {
      '30': 'Actively driving expansion — legal team requesting additional modules',
      '60': 'Adoption accelerating across all practice areas',
      '90': 'Flagship account — consistently top performer in portfolio'
    }
  },
  {
    id: 5,
    name: 'Clearwater Financial Advisors',
    industry: 'Financial Services & Wealth Management',
    segment: 'SMB',
    stage: 'Renewal',
    tier: 'Tier 3',
    arr: 68000,
    renewalDate: '2026-07-01',
    csmOwner: 'Rafael Nguyen',
    tamOwner: 'Aisha Okafor',
    lastActivity: '2026-05-05',
    scores: {
      productAdoption: 45,
      stakeholderEngagement: 55,
      sentiment: 40,
      renewalRisk: 85,
      expansionPotential: 20,
      supportHealth: 35,
      techStability: 35,
      ticketSeverity: 90,
      resolutionTime: 25,
      implProgress: 50,
      licenseUtilization: 40
    },
    churnRisk: 'High',
    churnRiskDrivers: [
      'CEO-level escalation — trust with account leadership severely damaged',
      'P1 tickets unresolved, causing active business disruption',
      'Implementation 50% complete after 8 months — value delivery gap',
      'Renewal in 31 days with no recovery plan in place',
      'Sentiment critically low — NPS 3/10 in last survey'
    ],
    healthScoreDrivers: {
      csm: [
        { factor: 'Renewal Risk', score: 15, impact: 'negative', note: 'Critical: renewal in 31 days with CEO escalation and no save plan' },
        { factor: 'Sentiment', score: 40, impact: 'negative', note: 'CEO escalation reflects deep organizational frustration — NPS 3/10' },
        { factor: 'Support Health', score: 35, impact: 'negative', note: 'Three unresolved P1 tickets are the single largest score suppressor' },
        { factor: 'Product Adoption', score: 45, impact: 'negative', note: 'Low adoption reflects incomplete implementation and value delivery gap' }
      ],
      tam: [
        { factor: 'Ticket Severity', score: 10, impact: 'negative', note: 'Active P1 critical tickets represent business-halting disruption' },
        { factor: 'Technical Stability', score: 35, impact: 'negative', note: 'Data sync failures indicate foundational integration instability' },
        { factor: 'Resolution Time', score: 25, impact: 'negative', note: 'P1 tickets unresolved for 5+ days — resolution pipeline has failed' },
        { factor: 'Implementation Progress', score: 50, impact: 'negative', note: '50% complete after 8 months — value delivery severely limited' }
      ]
    },
    playbookReason: {
      csm: 'CEO escalation with renewal in 31 days and Red health status requires immediate activation of the Customer Save Plan — all other work is secondary.',
      tam: 'Active P1 tickets with failed resolution timelines require Critical Incident Response — assign a dedicated technical resource within 24 hours.'
    },
    sentimentNote: 'Users are frustrated by manual workarounds caused by unresolved data sync failures. CEO escalated directly to CS leadership expressing serious concern.',
    openRisks: ['3 unresolved P1 tickets — data sync critical failure', 'Renewal in 31 days — high churn risk', 'Low sentiment: customer escalated to management', 'Implementation only 50% complete'],
    mainRiskSignal: 'P1 tickets unresolved + renewal in 31 days + customer escalation',
    trend: 'Down',
    nextBestAction: {
      csm: 'Initiate customer save plan — schedule executive call with VP of CS this week',
      tam: 'Immediately escalate P1 tickets; assign dedicated technical resource'
    },
    playbook: {
      csm: 'Customer Save Plan',
      tam: 'Critical Incident Response & Recovery Playbook'
    },
    timelineNotes: [
      { date: '2026-05-05', note: 'Customer CEO sent escalation email to CS leadership' },
      { date: '2026-04-28', note: 'P1 ticket opened for critical data sync failure — 5 days unresolved' },
      { date: '2026-04-20', note: 'Customer flagged implementation delays — only 50% complete at 8-month mark' },
      { date: '2026-04-10', note: 'Support health dropped sharply — 3 P2 tickets in 2 weeks' },
      { date: '2026-03-25', note: 'Sentiment survey returned score of 3/10 — lowest in portfolio' }
    ],
    trendNotes: {
      '30': 'Critical: P1 tickets unresolved, customer escalated — immediate action required',
      '60': 'Technical issues compounding; implementation stalled',
      '90': 'Account showed warning signs in February; not addressed proactively'
    }
  },
  {
    id: 6,
    name: 'TechBridge IT Solutions',
    industry: 'IT Services & Managed Services',
    segment: 'Mid-Market',
    stage: 'Adoption',
    tier: 'Tier 2',
    arr: 95000,
    renewalDate: '2026-09-15',
    csmOwner: 'Rafael Nguyen',
    tamOwner: 'Marcus Chen',
    lastActivity: '2026-04-12',
    scores: {
      productAdoption: 72,
      stakeholderEngagement: 68,
      sentiment: 70,
      renewalRisk: 40,
      expansionPotential: 55,
      supportHealth: 75,
      techStability: 65,
      ticketSeverity: 55,
      resolutionTime: 60,
      implProgress: 55,
      licenseUtilization: 72
    },
    churnRisk: 'Medium',
    churnRiskDrivers: [
      'Implementation 6 weeks behind schedule — value delivery delayed',
      'No confirmed internal champion to drive adoption forward',
      'Stakeholder engagement below benchmark for this lifecycle stage'
    ],
    healthScoreDrivers: {
      csm: [
        { factor: 'Product Adoption', score: 72, impact: 'neutral', note: 'Adoption above minimum but not growing — no power user champion identified' },
        { factor: 'Stakeholder Engagement', score: 68, impact: 'neutral', note: 'Manager-level engagement present but below what is needed to accelerate adoption' },
        { factor: 'Renewal Risk', score: 60, impact: 'neutral', note: 'Moderate renewal risk — implementation delays may affect renewal confidence' },
        { factor: 'Sentiment', score: 70, impact: 'neutral', note: 'Cautiously positive but patience is thinning on the implementation timeline' }
      ],
      tam: [
        { factor: 'Implementation Progress', score: 55, impact: 'negative', note: '6-week delay is the primary TAM risk — reduces time to value' },
        { factor: 'Technical Stability', score: 65, impact: 'neutral', note: 'Integration instability tied to incomplete configuration in delayed milestones' },
        { factor: 'Ticket Severity', score: 45, impact: 'neutral', note: 'Two P3 tickets indicate friction but not critical breakdowns' }
      ]
    },
    playbookReason: {
      csm: 'Implementation delay combined with below-benchmark engagement activates the Adoption Recovery Playbook — identify a champion and reset delivery expectations.',
      tam: 'Six-week implementation delay requires the Implementation Recovery Playbook — establish a revised milestone plan and confirm owner accountability.'
    },
    sentimentNote: 'Team sentiment is cautiously positive but patience is wearing thin due to the implementation delay. Manager-level contacts remain cooperative.',
    openRisks: ['Implementation at 55% — behind original timeline by 6 weeks', 'Stakeholder engagement below benchmark', '2 open P3 tickets'],
    mainRiskSignal: 'Implementation delay + stakeholder engagement gap',
    trend: 'Stable',
    nextBestAction: {
      csm: 'Reconfirm customer goals and identify internal adoption champion',
      tam: 'Review implementation milestones and confirm revised delivery timeline'
    },
    playbook: {
      csm: 'Adoption Recovery Playbook',
      tam: 'Implementation Recovery Playbook'
    },
    timelineNotes: [
      { date: '2026-05-18', note: 'Implementation milestone check — still at 55%, revised timeline requested' },
      { date: '2026-05-02', note: 'Stakeholder pulse check — manager-level engagement inconsistent' },
      { date: '2026-04-14', note: '2 P3 tickets opened for API integration configuration issues' },
      { date: '2026-03-28', note: 'Original Q1 implementation deadline missed — attributed to internal resource constraints' }
    ],
    trendNotes: {
      '30': 'Stable but not progressing — implementation stall risk increasing',
      '60': 'Consistent Yellow; engagement workable but not strengthening',
      '90': 'Launched Q4 last year with strong initial momentum that has since plateaued'
    }
  },
  {
    id: 7,
    name: 'Maple Street Consulting',
    industry: 'Management Consulting',
    segment: 'SMB',
    stage: 'Adoption',
    tier: 'Tier 2',
    arr: 175000,
    renewalDate: '2026-12-10',
    csmOwner: 'Jordan Ellis',
    tamOwner: 'Thomas Wright',
    lastActivity: '2026-05-26',
    scores: {
      productAdoption: 85,
      stakeholderEngagement: 82,
      sentiment: 83,
      renewalRisk: 18,
      expansionPotential: 72,
      supportHealth: 88,
      techStability: 88,
      ticketSeverity: 15,
      resolutionTime: 90,
      implProgress: 92,
      licenseUtilization: 85
    },
    churnRisk: 'Low',
    churnRiskDrivers: [
      'No churn drivers — account is performing well across all dimensions',
      'Strong internal advocacy from Account Director',
      'Consistent adoption growth month-over-month'
    ],
    healthScoreDrivers: {
      csm: [
        { factor: 'Product Adoption', score: 85, impact: 'positive', note: 'Adoption up 8% this quarter — internal champion actively promoting usage' },
        { factor: 'Sentiment', score: 83, impact: 'positive', note: 'Positive sentiment following Q1 workflow cleanup — team confidence is growing' },
        { factor: 'Support Health', score: 88, impact: 'positive', note: 'Clean support environment with minimal open tickets and fast resolution' },
        { factor: 'Stakeholder Engagement', score: 82, impact: 'positive', note: 'Account Director is an active platform advocate across the firm' }
      ],
      tam: [
        { factor: 'Implementation Progress', score: 92, impact: 'positive', note: 'All integrations validated — no open technical gaps remaining' },
        { factor: 'Technical Stability', score: 88, impact: 'positive', note: 'Consistent stability since full deployment with zero critical incidents' },
        { factor: 'License Utilization', score: 85, impact: 'positive', note: 'Strong utilization reflects healthy platform dependency' }
      ]
    },
    playbookReason: {
      csm: 'Healthy growth trajectory with an active internal champion makes this account ready for the Healthy Account Growth Playbook — a QBR will reinforce value and surface expansion.',
      tam: 'Full implementation with consistent stability qualifies for the Technical Success Documentation Playbook — document the win to support expansion and renewal conversations.'
    },
    sentimentNote: 'Team sentiment improved after onboarding workflow cleanup in Q1. Account Director has been a strong internal advocate for the platform.',
    openRisks: ['No critical risks — account performing well', 'Consider formalizing expansion intent'],
    mainRiskSignal: 'No significant risks — healthy and growing',
    trend: 'Up',
    nextBestAction: {
      csm: 'Schedule QBR to review year-to-date value and introduce expansion roadmap',
      tam: 'Validate integration stability and document technical success metrics'
    },
    playbook: {
      csm: 'Healthy Account Growth Playbook',
      tam: 'Technical Success Documentation Playbook'
    },
    timelineNotes: [
      { date: '2026-05-26', note: 'Account Director requested additional training seats for new hire cohort' },
      { date: '2026-05-10', note: 'Usage report shows 85% adoption — up 8% from prior quarter' },
      { date: '2026-04-18', note: 'Mid-cycle check-in — customer team highly satisfied, sharing internal best practices' },
      { date: '2026-03-20', note: 'Implementation fully complete — all integrations validated and stable' }
    ],
    trendNotes: {
      '30': 'Adoption growing, stakeholder engagement strong — good expansion timing',
      '60': 'Month-over-month improvement across all adoption metrics',
      '90': 'Has been consistently Green since full implementation in Q1'
    }
  },
  {
    id: 8,
    name: 'Elevate Marketing Group',
    industry: 'Marketing & Creative Services',
    segment: 'SMB',
    stage: 'Renewal',
    tier: 'Tier 3',
    arr: 54000,
    renewalDate: '2026-08-20',
    csmOwner: 'Rafael Nguyen',
    tamOwner: 'Aisha Okafor',
    lastActivity: '2026-05-12',
    scores: {
      productAdoption: 68,
      stakeholderEngagement: 72,
      sentiment: 65,
      renewalRisk: 55,
      expansionPotential: 60,
      supportHealth: 50,
      techStability: 70,
      ticketSeverity: 60,
      resolutionTime: 62,
      implProgress: 78,
      licenseUtilization: 80
    },
    churnRisk: 'Medium',
    churnRiskDrivers: [
      'Executive sponsor disengaged — no response to renewal outreach',
      'Support delays eroding satisfaction with 81 days to renewal',
      'NPS dropped this quarter — sentiment trending negative',
      'No confirmed internal champion to maintain momentum'
    ],
    healthScoreDrivers: {
      csm: [
        { factor: 'Support Health', score: 50, impact: 'negative', note: '3 open tickets in 30 days eroding satisfaction heading into the renewal window' },
        { factor: 'Renewal Risk', score: 45, impact: 'negative', note: 'Executive sponsor gone quiet; renewal intent not confirmed with 81 days remaining' },
        { factor: 'Sentiment', score: 65, impact: 'neutral', note: 'Sentiment declining — NPS dropped this quarter due to support response delays' },
        { factor: 'Product Adoption', score: 68, impact: 'neutral', note: 'Adoption stable but not growing — not building momentum into renewal' }
      ],
      tam: [
        { factor: 'Ticket Severity', score: 40, impact: 'neutral', note: 'P3 ticket trend increasing — averaging 6-day resolution time' },
        { factor: 'Resolution Time', score: 62, impact: 'neutral', note: 'Slow resolution time is the primary driver of customer dissatisfaction' },
        { factor: 'License Utilization', score: 80, impact: 'positive', note: 'Strong utilization signals platform dependency — retention lever in renewal talk' }
      ]
    },
    playbookReason: {
      csm: 'Support issues combined with executive disengagement and a near-term renewal activate the Renewal Readiness Playbook — re-engagement and support resolution are the critical path.',
      tam: 'Ticket resolution times driving customer frustration require the Support Resolution & Technical Health Review Playbook before the 81-day renewal window closes.'
    },
    sentimentNote: 'Executive sponsor has gone quiet since Q1 renewal discussion. Day-to-day users cite slow support response as a growing frustration.',
    openRisks: ['Support health declining — 3 open tickets in last 30 days', 'Renewal in 81 days with Yellow status', 'Sentiment below benchmark — NPS dropped this quarter'],
    mainRiskSignal: 'Support health decline + renewal in 81 days',
    trend: 'Down',
    nextBestAction: {
      csm: 'Conduct proactive renewal risk conversation; address support concerns',
      tam: 'Investigate support ticket trend and resolve open items before renewal window'
    },
    playbook: {
      csm: 'Renewal Readiness Playbook',
      tam: 'Technical Health Review Playbook'
    },
    timelineNotes: [
      { date: '2026-05-12', note: 'NPS follow-up completed — customer cited slow support response as key concern' },
      { date: '2026-05-01', note: '3 new support tickets opened in April — P3 resolution averaging 6 days' },
      { date: '2026-04-22', note: 'Renewal conversation initiated — customer non-committal' },
      { date: '2026-04-05', note: 'Mid-cycle review — adoption stable but sentiment trending downward' }
    ],
    trendNotes: {
      '30': 'Sentiment declining due to support delays — renewal conversation at risk',
      '60': 'Was stable Yellow; slipping toward risk zone as support issues compound',
      '90': 'Started the year Green; Q2 support issues have reduced confidence'
    }
  },
  {
    id: 9,
    name: 'Lakewood Wellness Center',
    industry: 'Healthcare & Wellness Services',
    segment: 'SMB',
    stage: 'Onboarding',
    tier: 'Tier 2',
    arr: 42000,
    renewalDate: '2027-03-15',
    csmOwner: 'Rafael Nguyen',
    tamOwner: 'Aisha Okafor',
    lastActivity: '2026-05-22',
    scores: {
      productAdoption: 38,
      stakeholderEngagement: 72,
      sentiment: 74,
      renewalRisk: 20,
      expansionPotential: 45,
      supportHealth: 68,
      techStability: 72,
      ticketSeverity: 25,
      resolutionTime: 78,
      implProgress: 58,
      licenseUtilization: 35
    },
    churnRisk: 'Low',
    churnRiskDrivers: [
      'Account is in early onboarding — no established churn signals yet',
      'Sponsor is actively engaged and initial setup is progressing on schedule',
      'Renewal is 9+ months away — no near-term retention pressure'
    ],
    healthScoreDrivers: {
      csm: [
        { factor: 'Product Adoption', score: 38, impact: 'negative', note: 'Adoption at early onboarding levels — user activation and training campaigns are the current priority' },
        { factor: 'Stakeholder Engagement', score: 72, impact: 'neutral', note: 'Sponsor engagement is strong; mid-tier user activation is the next milestone to address' },
        { factor: 'Sentiment', score: 74, impact: 'neutral', note: 'Initial sentiment is cautiously positive — honeymoon period with no major friction points yet' },
        { factor: 'Renewal Risk (inverse)', score: 80, impact: 'positive', note: 'Renewal is over 9 months away — no financial urgency at this stage of the account lifecycle' }
      ],
      tam: [
        { factor: 'Implementation Progress', score: 58, impact: 'negative', note: 'At 58%, implementation requires active milestone tracking to maintain the delivery schedule' },
        { factor: 'License Utilization', score: 35, impact: 'negative', note: 'Low utilization is expected at onboarding stage — should grow significantly as deployment expands' },
        { factor: 'Technical Stability', score: 72, impact: 'neutral', note: 'Stable technical environment with some configuration tasks still in progress' },
        { factor: 'Resolution Time', score: 78, impact: 'positive', note: 'Support response has been prompt during onboarding setup — no unresolved issues' }
      ]
    },
    playbookReason: {
      csm: 'Product adoption at early onboarding levels (38) — the Adoption Recovery Playbook focuses on driving first activation moments and establishing internal champions before the account reaches the Adoption stage.',
      tam: 'Implementation progress at 58% requires active milestone management — the Implementation Recovery Playbook ensures delivery stays on schedule and unblocks any technical dependencies.'
    },
    sentimentNote: 'New customer in early onboarding. Sponsor is engaged and initial impressions are positive. Full sentiment assessment will be more meaningful at the 30-day adoption milestone.',
    openRisks: [
      'Implementation at 58% — first-value milestone not yet reached',
      'Product adoption at early onboarding levels — user activation needed before stage transition'
    ],
    mainRiskSignal: 'Implementation at 58% — onboarding on track but first-value activation pending',
    trend: 'Up',
    nextBestAction: {
      csm: 'Schedule 30-day adoption milestone review to assess first-value realization',
      tam: 'Review implementation milestones and confirm technical delivery is on schedule'
    },
    playbook: {
      csm: 'Adoption Recovery',
      tam: 'Implementation Recovery'
    },
    timelineNotes: [
      { date: '2026-05-22', note: 'Deployment kickoff completed — CSM intro call done, IT team onboarded to portal' },
      { date: '2026-05-08', note: 'Contract signed — 12-month implementation plan agreed with operations lead' },
      { date: '2026-04-30', note: 'Technical scoping completed — integration architecture signed off by customer IT team' },
      { date: '2026-04-15', note: 'Sales handoff completed — CSM and TAM assigned, success plan drafted' }
    ],
    trendNotes: {
      '30': 'Active deployment in progress — integration work underway, adoption not yet started',
      '60': 'Onboarding kickoff completed — success plan agreed, technical scoping signed off',
      '90': 'Pre-kickoff — sales handoff and initial scoping completed'
    }
  }
];

// ── Scoring Engine ────────────────────────────────────────────────
function computeCSMScore(s) {
  return Math.round(
    s.productAdoption       * 0.25 +
    s.stakeholderEngagement * 0.20 +
    s.sentiment             * 0.15 +
    (100 - s.renewalRisk)   * 0.20 +
    s.expansionPotential    * 0.10 +
    s.supportHealth         * 0.10
  );
}

function computeTAMScore(s) {
  return Math.round(
    s.techStability          * 0.25 +
    (100 - s.ticketSeverity) * 0.20 +
    s.resolutionTime         * 0.15 +
    s.implProgress           * 0.15 +
    s.licenseUtilization     * 0.15 +
    s.productAdoption        * 0.10
  );
}

function getHealthScore(account, role) {
  return role === 'csm'
    ? computeCSMScore(account.scores)
    : computeTAMScore(account.scores);
}

function getHealthStatus(score) {
  if (score >= 80) return 'Green';
  if (score >= 60) return 'Yellow';
  return 'Red';
}

function getStatusColor(status) {
  return status === 'Green' ? 'var(--green)' : status === 'Yellow' ? 'var(--yellow)' : 'var(--red)';
}

function getDaysUntilRenewal(dateStr) {
  const d = new Date(dateStr);
  return Math.ceil((d - TODAY) / 86400000);
}

function formatCurrency(n) {
  return '$' + n.toLocaleString('en-US');
}

function getSentimentLabel(score) {
  if (score >= 90) return { label: 'Very Positive', color: 'var(--green-light)' };
  if (score >= 75) return { label: 'Positive',      color: 'var(--green)' };
  if (score >= 60) return { label: 'Neutral',        color: 'var(--gray-400)' };
  return               { label: 'Negative',          color: 'var(--red-light)' };
}

const TIER_LABELS = {
  'Tier 1': 'Tier 1 — Strategic',
  'Tier 2': 'Tier 2 — Growth',
  'Tier 3': 'Tier 3 — Scaled'
};

function tierLabel(tier) {
  return TIER_LABELS[tier] || tier;
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function truncate(str, len) {
  return str.length > len ? str.slice(0, len).trimEnd() + '…' : str;
}

function formatRenewalDays(days) {
  if (days < 0) return 'Overdue';
  if (days === 0) return 'Today';
  if (days <= 30) return `${days}d — Critical`;
  if (days <= 90) return `${days}d — Watch`;
  return `${days}d`;
}

// ── Playbook Engine ───────────────────────────────────────────────
const PLAYBOOK_META = {
  csm: {
    'Customer Save Plan':      { priority: 'High',   owner: 'CSM + TAM', actions: ['Schedule an urgent executive call with CS leadership this week', 'Build a customer save brief documenting all unresolved risks and recovery steps', 'Propose a remediation timeline with clear accountability before renewal closes'] },
    'Executive Re-Engagement': { priority: 'High',   owner: 'CSM',       actions: ['Map new internal stakeholders who can sponsor the account forward', 'Send personalised outreach to re-establish executive-level contact', 'Schedule an EBR or strategic review to realign on customer goals and value'] },
    'Renewal Readiness':       { priority: 'Medium', owner: 'CSM',       actions: ['Confirm renewal intent with the primary stakeholder', 'Prepare a value realization summary with ROI and product milestones', 'Resolve any open concerns before the formal renewal conversation'] },
    'Adoption Recovery':       { priority: 'Medium', owner: 'CSM',       actions: ['Run a targeted activation campaign for under-engaged user segments', 'Schedule a workflow review to identify and remove adoption blockers', 'Identify a power user or internal champion to drive team engagement'] },
    'Expansion Readiness':     { priority: 'Low',    owner: 'CSM',       actions: ['Prepare an expansion proposal with a clear value and ROI narrative', 'Schedule a strategic review to introduce expansion options', 'Map license utilization trends to size the expansion opportunity'] }
  },
  tam: {
    'Escalation Management':      { priority: 'High',   owner: 'TAM + CSM', actions: ['Assign a dedicated technical resource and escalate all open tickets immediately', 'Schedule a daily standup with the customer technical team until issues are resolved', 'Provide customer-facing resolution updates at least every 24 hours'] },
    'Technical Risk Review':      { priority: 'High',   owner: 'TAM',       actions: ['Conduct a full integration and infrastructure stability audit', 'Identify root cause of instability signals and build a remediation plan', 'Schedule a technical health review call with the customer technical team'] },
    'Implementation Recovery':    { priority: 'Medium', owner: 'TAM',       actions: ['Review original milestones and document what is behind schedule', 'Establish a revised delivery timeline with clear owner accountability', 'Unblock any outstanding technical dependencies causing the delay'] },
    'Technical Health Review':    { priority: 'Medium', owner: 'TAM',       actions: ['Run a full health check across all integrations and ticket history', 'Review ticket severity trends and identify recurring issue patterns', 'Confirm all active integrations are stable and document current state'] },
    'License Utilization Review': { priority: 'Low',    owner: 'TAM + CSM', actions: ['Review current license utilization against contract limits', 'Forecast utilization trend over the next 90 days', 'Share findings with CSM to inform expansion or right-sizing conversation'] }
  }
};

function computeCSMPlaybook(account) {
  const s = account.scores;
  const { status, renewalDays, churnRisk } = account;
  if (churnRisk === 'High' && status === 'Red')                                          return 'Customer Save Plan';
  if (s.stakeholderEngagement < 55)                                                      return 'Executive Re-Engagement';
  if (renewalDays >= 0 && renewalDays <= 90 && (status === 'Yellow' || status === 'Red')) return 'Renewal Readiness';
  if (s.productAdoption < 75)                                                            return 'Adoption Recovery';
  if (status === 'Green' && s.expansionPotential >= 70)                                  return 'Expansion Readiness';
  return 'Renewal Readiness';
}

function computeTAMPlaybook(account) {
  const s = account.scores;
  const tamScore = computeTAMScore(s);
  if (s.ticketSeverity >= 75)                             return 'Escalation Management';
  if (s.techStability < 50)                               return 'Technical Risk Review';
  if (s.implProgress < 65)                                return 'Implementation Recovery';
  if (s.ticketSeverity >= 55 || s.techStability < 70)    return 'Technical Health Review';
  if (s.licenseUtilization < 55)                          return 'License Utilization Review';
  if (tamScore >= 80)                                     return 'License Utilization Review';
  return 'Technical Health Review';
}

function getComputedPlaybook(account, role) {
  return role === 'csm' ? computeCSMPlaybook(account) : computeTAMPlaybook(account);
}

function getPlaybookWhy(name, account, role) {
  const s = account.scores;
  const map = {
    csm: {
      'Customer Save Plan':      `Churn risk is High and health is Red — this account is at immediate churn risk with renewal in ${account.renewalDays} days and no recovery plan in place.`,
      'Executive Re-Engagement': `Stakeholder engagement score of ${s.stakeholderEngagement} is below threshold — no active executive sponsor is driving this account forward.`,
      'Renewal Readiness':       `Renewal is in ${account.renewalDays} days with ${account.status} health — confirming intent and demonstrating value are the critical path right now.`,
      'Adoption Recovery':       `Product adoption score of ${s.productAdoption} is below the benchmark needed to support a confident renewal or expansion conversation.`,
      'Expansion Readiness':     `Account health is Green with expansion potential of ${s.expansionPotential} — this account is ready for a strategic growth conversation.`
    },
    tam: {
      'Escalation Management':      `Ticket severity score of ${s.ticketSeverity} signals active critical issues requiring immediate technical ownership and customer communication.`,
      'Technical Risk Review':      `Technical stability score of ${s.techStability} is critically low — foundational integration health needs urgent attention.`,
      'Implementation Recovery':    `Implementation progress is at ${s.implProgress} — behind the expected milestone for this lifecycle stage.`,
      'Technical Health Review':    `Technical signals show moderate risk across ticket severity and stability — proactive review is recommended before issues escalate.`,
      'License Utilization Review': s.licenseUtilization < 55
        ? `License utilization of ${s.licenseUtilization} is below expected usage — potential adoption or deployment gaps to investigate.`
        : `License utilization of ${s.licenseUtilization} is strong — proactive capacity planning recommended ahead of the next renewal cycle.`
    }
  };
  return map[role]?.[name] ?? 'Based on current account health signals and active risk drivers.';
}

// ── Enriched Account (adds computed fields) ───────────────────────
// ── Lifecycle Context ─────────────────────────────────────────────
function getLifecycleContext(account) {
  const { stage, scores, renewalDays, churnRisk } = account;
  const s = scores;
  switch (stage) {
    case 'Onboarding':
      return {
        focus: 'Implementation & First Value',
        interpretation: `Onboarding accounts are evaluated primarily on implementation speed and early adoption signals. Implementation progress (${s.implProgress}) and technical stability (${s.techStability}) are the leading indicators. Stakeholder engagement at this stage (${s.stakeholderEngagement}) determines whether the account will reach adoption benchmarks on schedule.`,
        watchSignals: ['Implementation Progress', 'Technical Stability', 'Stakeholder Engagement', 'Time to First Value']
      };
    case 'Adoption':
      return {
        focus: 'Usage Depth & Value Realization',
        interpretation: `Adoption accounts are measured by how broadly and deeply the product is being used. Adoption score of ${s.productAdoption} ${s.productAdoption >= 75 ? 'is on track' : 'is below benchmark — activation intervention recommended'}. Stakeholder engagement (${s.stakeholderEngagement}) and sentiment (${s.sentiment}) indicate whether users see enough value to sustain and grow usage into renewal.`,
        watchSignals: ['Product Adoption', 'Stakeholder Engagement', 'Sentiment', 'License Utilization']
      };
    case 'Renewal':
      return {
        focus: 'Value Confirmation & Retention',
        interpretation: `Renewal accounts require active retention management. With ${renewalDays <= 0 ? 'renewal overdue' : `renewal in ${renewalDays} days`} and churn risk at ${churnRisk}, value realization evidence and stakeholder alignment are critical. Health score and sentiment at this stage directly predict renewal outcome. Any unresolved risks or disengaged sponsors must be addressed before the renewal window closes.`,
        watchSignals: ['Renewal Risk', 'Churn Risk', 'Sentiment', 'Stakeholder Engagement', 'Open Risks']
      };
    case 'Expansion':
      return {
        focus: 'Growth & Strategic Partnership',
        interpretation: `Expansion accounts have proven baseline value and are evaluated on depth of adoption, executive engagement, and readiness to grow. Expansion potential score of ${s.expansionPotential} ${s.expansionPotential >= 70 ? 'indicates strong growth readiness' : 'suggests barriers to expansion exist'}. License utilization (${s.licenseUtilization}) and stakeholder engagement (${s.stakeholderEngagement}) are the primary signals for sizing and timing expansion proposals.`,
        watchSignals: ['Expansion Potential', 'License Utilization', 'Stakeholder Engagement', 'Product Adoption']
      };
    default:
      return { focus: 'General Health', interpretation: 'No lifecycle context available.', watchSignals: [] };
  }
}

// ── Data Confidence ───────────────────────────────────────────────
function computeDataConfidence(account, staleDays) {
  const s = account.scores;
  if (staleDays > 60)
    return { level: 'Low', color: 'var(--red-light)', reason: `Last touchpoint is ${staleDays} days ago — account signals may be significantly outdated` };
  if (s.stakeholderEngagement < 40)
    return { level: 'Low', color: 'var(--red-light)', reason: 'Critically low stakeholder engagement limits the reliability of adoption and sentiment data' };
  if (staleDays > 30 && account.tier === 'Tier 1')
    return { level: 'Medium', color: 'var(--yellow-light)', reason: `Tier 1 account with ${staleDays}-day-old touchpoint — some signals may not reflect current state` };
  if (staleDays > 45)
    return { level: 'Medium', color: 'var(--yellow-light)', reason: `Last touchpoint is ${staleDays} days ago — recent signals may not be fully captured` };
  if (s.productAdoption < 50 && s.stakeholderEngagement < 55)
    return { level: 'Medium', color: 'var(--yellow-light)', reason: 'Low adoption and engagement scores reduce the completeness of available data' };
  return { level: 'High', color: 'var(--green-light)', reason: 'Recent touchpoints and active engagement support data reliability' };
}

// ── Stale Engagement Thresholds ───────────────────────────────────
const STALE_THRESHOLDS = { 'Tier 1': 30, 'Tier 2': 45, 'Tier 3': 60 };

function getDaysSinceActivity(dateStr) {
  return Math.floor((TODAY - new Date(dateStr + 'T00:00:00')) / 86400000);
}

function isStaleEngagement(account) {
  const days = getDaysSinceActivity(account.lastActivity);
  const threshold = STALE_THRESHOLDS[account.tier] || 45;
  return { stale: days > threshold, days, threshold };
}

function getChurnRiskColor(level) {
  return level === 'High' ? 'var(--red-light)' : level === 'Medium' ? 'var(--yellow-light)' : 'var(--green-light)';
}

function computeChurnAlert(account, activeScore, status, renewalDays) {
  if (account.churnRisk === 'High') return true;
  if (status === 'Red') return true;
  if (renewalDays >= 0 && renewalDays <= 90 && (status === 'Yellow' || status === 'Red')) return true;
  return false;
}

function enrich(account) {
  const csmScore    = computeCSMScore(account.scores);
  const tamScore    = computeTAMScore(account.scores);
  const activeScore = state.role === 'csm' ? csmScore : tamScore;
  const status      = getHealthStatus(activeScore);
  const days        = getDaysUntilRenewal(account.renewalDate);
  const churnAlert      = computeChurnAlert(account, activeScore, status, days);
  const enriched        = { ...account, csmScore, tamScore, activeScore, status, renewalDays: days, churnAlert };
  enriched.computedPlaybook = getComputedPlaybook(enriched, state.role);
  return enriched;
}

// ── Filtered Accounts ─────────────────────────────────────────────
function getFiltered() {
  return ACCOUNTS
    .map(enrich)
    .filter(a => {
      const f = state.filters;
      if (f.segment !== 'all' && a.segment !== f.segment) return false;
      if (f.stage   !== 'all' && a.stage   !== f.stage)   return false;
      if (f.tier    !== 'all' && a.tier    !== f.tier)     return false;
      if (f.health  !== 'all' && a.status  !== f.health)  return false;
      return true;
    });
}

// ── KPI Calculations ──────────────────────────────────────────────
function calcKPIs(accounts) {
  const atRisk       = accounts.filter(a => a.status !== 'Green');
  const atRiskARR    = atRisk.reduce((s, a) => s + a.arr, 0);
  const renewals90   = accounts.filter(a => a.renewalDays >= 0 && a.renewalDays <= 90);
  const highChurn    = accounts.filter(a => a.churnRisk === 'High');
  const critical     = accounts.filter(a => a.status === 'Red');
  const avg          = accounts.length
    ? Math.round(accounts.reduce((s, a) => s + a.activeScore, 0) / accounts.length)
    : 0;
  return { avg, atRiskCount: atRisk.length, atRiskARR, renewals90Count: renewals90.length, highChurnCount: highChurn.length, criticalCount: critical.length };
}

// ── Render: KPI Row ───────────────────────────────────────────────
function renderKPIs(accounts) {
  const kpis = calcKPIs(accounts);
  const avgColor = kpis.avg >= 80 ? 'var(--green)' : kpis.avg >= 60 ? 'var(--yellow)' : 'var(--red)';
  const label = state.role === 'csm' ? 'CSM' : 'TAM';

  const cards = [
    {
      label: `Avg ${label} Health Score`,
      value: kpis.avg,
      sub: `Across ${accounts.length} accounts`,
      icon: '◎',
      accent: avgColor
    },
    {
      label: 'At-Risk Accounts',
      value: kpis.atRiskCount,
      sub: 'Yellow or Red status',
      icon: '⚠',
      accent: kpis.atRiskCount > 0 ? 'var(--yellow)' : 'var(--green)'
    },
    {
      label: 'At-Risk ARR',
      value: formatCurrency(kpis.atRiskARR),
      sub: 'Revenue in Yellow or Red',
      icon: '$',
      accent: kpis.atRiskARR > 200000 ? 'var(--red)' : 'var(--yellow)',
      small: true
    },
    {
      label: 'Renewals in 90 Days',
      value: kpis.renewals90Count,
      sub: 'Require active attention',
      icon: '⟳',
      accent: kpis.renewals90Count > 2 ? 'var(--yellow)' : 'var(--blue-400)'
    },
    {
      label: 'Open Critical Risks',
      value: kpis.criticalCount,
      sub: 'Red status accounts',
      icon: '!',
      accent: kpis.criticalCount > 0 ? 'var(--red)' : 'var(--green)'
    },
    {
      label: 'High Churn Risk',
      value: kpis.highChurnCount,
      sub: 'Accounts flagged for churn',
      icon: '↯',
      accent: kpis.highChurnCount > 0 ? 'var(--red)' : 'var(--green)'
    }
  ];

  document.getElementById('kpi-row').innerHTML = cards.map(c => `
    <div class="kpi-card" style="--accent:${c.accent}">
      <div class="kpi-label">${c.label}</div>
      <div class="kpi-value" style="font-size:${c.small ? '20px' : '28px'}; color:${c.accent}">${c.value}</div>
      <div class="kpi-sub">${c.sub}</div>
      <div class="kpi-icon">${c.icon}</div>
    </div>
  `).join('');
}

// ── Render: Alerts ────────────────────────────────────────────────
function renderAlerts(accounts) {
  const alerts = [];
  const red = accounts.filter(a => a.status === 'Red');
  const highChurn = accounts.filter(a => a.churnRisk === 'High' && !red.find(r => r.id === a.id));
  const downTrend = accounts.filter(a =>
    a.trend === 'Down' && !red.find(r => r.id === a.id) && !highChurn.find(h => h.id === a.id)
  );
  const yellowRenew90 = accounts.filter(a =>
    a.renewalDays >= 0 && a.renewalDays <= 90 && a.status === 'Yellow' &&
    !highChurn.find(h => h.id === a.id) && !downTrend.find(d => d.id === a.id)
  );

  red.forEach(a => {
    const churnTag = a.churnRisk === 'High' ? ' · High churn risk.' : '';
    alerts.push({ type: 'error', msg: `⚠ ${a.name} — Health score ${a.activeScore} (Red).${churnTag} Immediate action required.` });
  });
  highChurn.forEach(a => {
    alerts.push({ type: 'error', msg: `↯ ${a.name} — High churn risk flagged. Renewal in ${a.renewalDays} days.` });
  });
  downTrend.forEach(a => {
    const renewalNote = a.renewalDays >= 0 && a.renewalDays <= 90 ? ` Renewal in ${a.renewalDays} days.` : '';
    alerts.push({ type: 'warn', msg: `↓ ${a.name} — Declining health trend.${renewalNote}` });
  });
  yellowRenew90.forEach(a => {
    alerts.push({ type: 'warn', msg: `⟳ ${a.name} — Yellow status with renewal in ${a.renewalDays} days. Confirm intent.` });
  });
  // Stale engagement alerts
  accounts.forEach(a => {
    const { stale, days, threshold } = isStaleEngagement(a);
    if (stale && !alerts.find(al => al.msg.includes(a.name))) {
      alerts.push({ type: 'warn', msg: `⏱ ${a.name} — No recorded activity in ${days} days (${a.tier} threshold: ${threshold}d). Re-engagement needed.` });
    }
  });

  // Low sentiment alerts (CSM view — primary signal; TAM view — flag technical frustration)
  const lowSentiment = accounts.filter(a => a.scores.sentiment < 60 && !red.find(r => r.id === a.id));
  lowSentiment.forEach(a => {
    const context = state.role === 'tam'
      ? `Low customer sentiment (${a.scores.sentiment}) — may reflect technical frustration.`
      : `Low customer sentiment (${a.scores.sentiment}) — customer relationship at risk.`;
    alerts.push({ type: 'warn', msg: `😟 ${a.name} — ${context}` });
  });

  if (state.role === 'tam') {
    const highSeverity = accounts.filter(a => a.scores.ticketSeverity >= 75);
    highSeverity.forEach(a => {
      if (!alerts.find(al => al.msg.includes(a.name))) {
        alerts.push({ type: 'warn', msg: `🔧 ${a.name} — High ticket severity score (${a.scores.ticketSeverity}). TAM review needed.` });
      }
    });
  }

  const container = document.getElementById('alerts-container');
  const visible = alerts.slice(0, 5);
  const overflow = alerts.length - visible.length;
  container.innerHTML = visible.map(al => `
    <div class="alert-item ${al.type === 'warn' ? 'warn' : ''}">
      <span class="alert-icon">${al.type === 'error' ? '⛔' : '⚡'}</span>
      ${al.msg}
    </div>
  `).join('') + (overflow > 0 ? `<div class="alert-overflow">+${overflow} more alert${overflow > 1 ? 's' : ''} — review all accounts</div>` : '');
}

// ── Render: Account Table ─────────────────────────────────────────
function renderTable(accounts) {
  const container = document.getElementById('table-container');

  if (!accounts.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">◎</div>
        <div class="empty-state-text">No accounts match the current filters.</div>
      </div>`;
    document.getElementById('results-count').textContent = '0 accounts';
    return;
  }

  document.getElementById('results-count').textContent = `${accounts.length} account${accounts.length !== 1 ? 's' : ''}`;

  const roleLabel = state.role === 'csm' ? 'CSM' : 'TAM';

  const rows = accounts.map(a => {
    const statusClass  = a.status.toLowerCase();
    const trendSymbol  = a.trend === 'Up' ? '↑' : a.trend === 'Down' ? '↓' : '→';
    const trendClass   = a.trend === 'Up' ? 'trend-up' : a.trend === 'Down' ? 'trend-down' : 'trend-stable';
    const barColor     = getStatusColor(a.status);
    const action       = a.nextBestAction[state.role];
    const selected     = state.selectedId === a.id ? 'selected' : '';
    const pbName       = a.computedPlaybook;
    const pbMeta       = PLAYBOOK_META[state.role]?.[pbName];
    const pbPriority   = pbMeta?.priority?.toLowerCase() ?? 'medium';

    return `
      <tr data-id="${a.id}" class="${selected}">
        <td class="col-sticky col-account">
          <div class="acct-name">${a.name}</div>
          <div class="acct-sub">${a.industry}</div>
        </td>
        <td class="col-health">
          <div class="health-bar-wrap">
            <div class="health-bar-track">
              <div class="health-bar-fill" style="width:${a.activeScore}%;background:${barColor}"></div>
            </div>
            <div class="health-score-num" style="color:${barColor}">${a.activeScore}</div>
          </div>
        </td>
        <td><span class="badge badge-${statusClass}">${a.status}</span></td>
        <td><span class="${trendClass}" title="Trend: ${a.trend}">${trendSymbol}</span></td>
        <td>
          <span class="badge badge-${a.churnRisk === 'High' ? 'red' : a.churnRisk === 'Medium' ? 'yellow' : 'green'}">
            ${a.churnRisk === 'High' ? '↯ ' : ''}${a.churnRisk}
          </span>
        </td>
        <td>
          <span class="playbook-chip pb-${pbPriority}" title="${pbName}">${pbName}</span>
        </td>
        <td><span class="action-text" title="${action}">${truncate(action, 38)}</span></td>
        <td>
          <div class="risk-main-text" title="${a.openRisks.join(' · ')}">${truncate(a.openRisks[0], 32)}</div>
          <div class="risk-count-sub">${a.openRisks.length} open</div>
        </td>
        <td class="text-muted" style="font-size:12px;white-space:nowrap">${formatDate(a.lastActivity)}</td>
        <td><span class="badge badge-gray">${a.segment}</span></td>
        <td><span class="badge badge-blue">${a.stage}</span></td>
        <td><span class="badge badge-gray">${tierLabel(a.tier)}</span></td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <div class="table-scroll-hint">↔ Scroll to view all columns</div>
    <table class="account-table">
      <thead>
        <tr>
          <th class="col-sticky col-account">Account</th>
          <th class="col-health">${roleLabel} Score</th>
          <th>Status</th>
          <th>Trend</th>
          <th>Churn Risk</th>
          <th>Playbook</th>
          <th>Next Best Action</th>
          <th>Open Risks</th>
          <th>Last Activity</th>
          <th>Segment</th>
          <th>Stage</th>
          <th>Tier</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;

  // Row click
  container.querySelectorAll('tbody tr').forEach(row => {
    row.addEventListener('click', () => {
      const id = parseInt(row.dataset.id, 10);
      selectAccount(id === state.selectedId ? null : id);
    });
  });

  // Scroll fade — hide right gradient when at end of scroll
  const updateFade = () => {
    const atEnd = container.scrollLeft + container.clientWidth >= container.scrollWidth - 6;
    container.classList.toggle('at-end', atEnd);
  };
  container.addEventListener('scroll', updateFade);
  updateFade();
}

// ── Render: Risk Heatmap ──────────────────────────────────────────
function renderHeatmap(accounts) {
  const statuses  = ['Red', 'Yellow', 'Green'];
  const buckets   = [
    { label: '< 30 Days', key: 'urgent',    test: d => d >= 0 && d < 30 },
    { label: '31–90 Days', key: 'watch',    test: d => d >= 30 && d <= 90 },
    { label: '> 90 Days',  key: 'healthy',  test: d => d > 90 }
  ];

  let html = `
    <div class="heatmap-title">Account Risk Heatmap</div>
    <div class="heatmap-desc">Accounts plotted by health status and renewal proximity</div>
    <div class="heatmap-grid">
      <div></div>
      ${buckets.map(b => `<div class="heatmap-col-header">${b.label}</div>`).join('')}
  `;

  statuses.forEach(status => {
    const statusClass = status.toLowerCase();
    html += `<div class="heatmap-row-header"><span class="badge badge-${statusClass}">${status}</span></div>`;

    buckets.forEach(bucket => {
      const cell = accounts.filter(a => a.status === status && bucket.test(a.renewalDays));
      const isHot = status === 'Red' && bucket.key !== 'healthy';
      const isWarm = status === 'Yellow' && bucket.key === 'urgent';
      const cellClass = isHot ? 'heatmap-cell heat-critical' : isWarm ? 'heatmap-cell heat-warn' : 'heatmap-cell';

      html += `<div class="${cellClass}">`;
      if (cell.length) {
        cell.forEach(a => {
          html += `<span class="heatmap-account ${statusClass}" data-id="${a.id}" title="${a.name} — ${a.activeScore} — Renewal in ${a.renewalDays}d">${abbrevName(a.name)}</span>`;
        });
      }
      html += `</div>`;
    });
  });

  html += `</div>`;
  document.getElementById('heatmap-container').innerHTML = html;

  document.querySelectorAll('.heatmap-account').forEach(el => {
    el.addEventListener('click', () => selectAccount(parseInt(el.dataset.id, 10)));
  });
}

function abbrevName(name) {
  const parts = name.split(' ');
  if (parts.length <= 2) return name;
  return parts.slice(0, 2).join(' ');
}

// ── Account Selection ─────────────────────────────────────────────
function selectAccount(id) {
  state.selectedId = id;
  const contentArea = document.getElementById('content-area');
  const panel = document.getElementById('detail-panel');

  // Remove existing overlay
  document.getElementById('detail-overlay')?.remove();

  if (id === null) {
    panel.classList.add('hidden');
    contentArea.classList.remove('panel-open');
    renderTable(getFiltered());
    return;
  }

  const account = ACCOUNTS.map(enrich).find(a => a.id === id);
  if (!account) return;

  contentArea.classList.add('panel-open');
  panel.classList.remove('hidden');
  renderDetail(account, panel);
  renderTable(getFiltered()); // re-render to update selected highlight

  // Overlay for mobile
  if (window.innerWidth <= 1024) {
    const overlay = document.createElement('div');
    overlay.id = 'detail-overlay';
    overlay.className = 'detail-overlay';
    overlay.addEventListener('click', () => selectAccount(null));
    document.getElementById('app').appendChild(overlay);
  }
}

// ── Render: Detail Panel ──────────────────────────────────────────
function renderDetail(a, panel) {
  const s = a.scores;
  const role = state.role;
  const renewalColor = a.renewalDays <= 30 ? 'var(--red-light)' : a.renewalDays <= 90 ? 'var(--yellow-light)' : 'var(--gray-300)';
  const staleDays  = getDaysSinceActivity(a.lastActivity);
  const confidence = computeDataConfidence(a, staleDays);
  const lifecycle  = getLifecycleContext(a);
  const staleInfo  = isStaleEngagement(a);

  // CSM score breakdown
  const csmBreakdown = [
    { label: 'Product Adoption',        value: s.productAdoption,       weight: '25%', inverse: false },
    { label: 'Stakeholder Engagement',  value: s.stakeholderEngagement,  weight: '20%', inverse: false },
    { label: 'Sentiment',               value: s.sentiment,              weight: '15%', inverse: false },
    { label: 'Renewal Risk (inverse)',  value: 100 - s.renewalRisk,      weight: '20%', inverse: false },
    { label: 'Expansion Potential',     value: s.expansionPotential,     weight: '10%', inverse: false },
    { label: 'Support Health',          value: s.supportHealth,          weight: '10%', inverse: false }
  ];

  // TAM score breakdown
  const tamBreakdown = [
    { label: 'Technical Stability',      value: s.techStability,          weight: '25%', inverse: false },
    { label: 'Ticket Severity (inverse)', value: 100 - s.ticketSeverity,   weight: '20%', inverse: false },
    { label: 'Resolution Time',           value: s.resolutionTime,         weight: '15%', inverse: false },
    { label: 'Implementation Progress',  value: s.implProgress,           weight: '15%', inverse: false },
    { label: 'License Utilization',      value: s.licenseUtilization,     weight: '15%', inverse: false },
    { label: 'Product Adoption',         value: s.productAdoption,        weight: '10%', inverse: false }
  ];

  const breakdown = role === 'csm' ? csmBreakdown : tamBreakdown;

  const scoreColor = (v) =>
    v >= 80 ? 'var(--green)' : v >= 60 ? 'var(--yellow)' : 'var(--red)';

  const scoreBarHTML = (items) => items.map(item => `
    <div class="score-bar-item">
      <div class="score-bar-label">
        <span class="score-bar-label-name">${item.label}</span>
        <span>
          <span class="score-bar-weight" style="margin-right:8px">${item.weight}</span>
          <span class="score-bar-value" style="color:${scoreColor(item.value)}">${item.value}</span>
        </span>
      </div>
      <div class="score-bar-track">
        <div class="score-bar-fill" style="width:${item.value}%; background:${scoreColor(item.value)}"></div>
      </div>
    </div>
  `).join('');

  const riskHTML = a.openRisks.map(r => `<div class="risk-item">${r}</div>`).join('');

  const timelineHTML = a.timelineNotes.map(n => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-date">${n.date}</div>
        <div class="timeline-note">${n.note}</div>
      </div>
    </div>
  `).join('');

  const summaryText = generateSummaryText(a);

  // Build playbook HTML once — referenced early in panel for visibility
  const playbookHTML = (() => {
    const pb     = a.computedPlaybook;
    const meta   = PLAYBOOK_META[role]?.[pb] ?? { priority: 'Medium', owner: 'CSM', actions: [] };
    const why    = getPlaybookWhy(pb, a, role);
    const priCls = meta.priority.toLowerCase();
    return `
    <div class="detail-section">
      <div class="section-title">Recommended Playbook</div>
      <div class="playbook-full">
        <div class="playbook-full-header">
          <div class="playbook-full-name">${pb}</div>
          <div class="playbook-full-badges">
            <span class="pb-priority-badge pb-${priCls}">${meta.priority} Priority</span>
            <span class="pb-owner-badge">Owner: ${meta.owner}</span>
          </div>
        </div>
        <div class="playbook-why">${why}</div>
        <div class="playbook-actions-label">Recommended Actions</div>
        <ol class="playbook-actions-list">
          ${meta.actions.map(act => `<li>${act}</li>`).join('')}
        </ol>
      </div>
      <div class="action-box" style="margin-top:8px">
        <div class="action-label">✓ Next Best Action</div>
        <div class="action-text-box">${a.nextBestAction[role]}</div>
      </div>
    </div>`;
  })();

  panel.innerHTML = `
    <div class="detail-header">
      <div class="detail-header-top">
        <div>
          <div class="detail-account-name">${a.name}</div>
          <div class="detail-industry">${a.industry}</div>
        </div>
        <button class="detail-close" id="detail-close" title="Close panel">✕</button>
      </div>
      <div class="detail-meta">
        <div class="detail-meta-item"><span>Segment</span>${a.segment}</div>
        <div class="detail-meta-item"><span>Stage</span>${a.stage}</div>
        <div class="detail-meta-item"><span>Tier</span>${tierLabel(a.tier)}</div>
        <div class="detail-meta-item" title="${confidence.reason}"><span>Data Confidence</span><span style="color:${confidence.color};font-weight:700">${confidence.level}</span></div>
        <div class="detail-meta-item"><span>Trend</span>
          <span style="color:${a.trend==='Up'?'var(--green)':a.trend==='Down'?'var(--red)':'var(--gray-400)'}">
            ${a.trend==='Up'?'↑ Up':a.trend==='Down'?'↓ Down':'→ Stable'}
          </span>
        </div>
      </div>
    </div>

    <div class="detail-actions">
      <button class="btn-primary" id="copy-btn">⎘ Copy Summary</button>
      <button class="btn-secondary" id="close-btn-2">✕ Close Panel</button>
    </div>

    <div class="detail-body">

      ${confidence.level !== 'High' ? `
      <div class="confidence-banner confidence-${confidence.level.toLowerCase()}">
        <span class="confidence-banner-icon">${confidence.level === 'Low' ? '⚠' : 'ⓘ'}</span>
        <div class="confidence-banner-text">
          <span class="confidence-banner-level">Data Confidence: ${confidence.level}</span>
          <span class="confidence-banner-reason"> — ${confidence.reason}.</span>
          ${confidence.level === 'Low' ? '<span class="confidence-human-note"> Human review recommended before acting on these signals.</span>' : ''}
        </div>
      </div>` : ''}

      <!-- Score Summary -->
      <div class="detail-section">
        <div class="section-title">Health Score Summary</div>
        <div class="score-summary">
          <div class="score-card ${role==='csm'?'active':''}">
            <div class="score-card-label">CSM Score</div>
            <div class="score-card-value" style="color:${scoreColor(a.csmScore)}">${a.csmScore}</div>
            <div class="score-card-sub">${getHealthStatus(a.csmScore)}</div>
          </div>
          <div class="score-card ${role==='tam'?'active':''}">
            <div class="score-card-label">TAM Score</div>
            <div class="score-card-value" style="color:${scoreColor(a.tamScore)}">${a.tamScore}</div>
            <div class="score-card-sub">${getHealthStatus(a.tamScore)}</div>
          </div>
          <div class="score-card" style="border-color:${scoreColor(a.activeScore)}; background:rgba(0,0,0,.2)">
            <div class="score-card-label">Active View</div>
            <div class="score-card-value" style="color:${scoreColor(a.activeScore)}">${a.activeScore}</div>
            <div class="score-card-sub badge badge-${a.status.toLowerCase()}" style="margin-top:4px">${a.status}</div>
          </div>
        </div>
      </div>

      <!-- Account Overview -->
      <div class="detail-section">
        <div class="section-title">Account Overview</div>
        <div class="arr-row">
          <div class="arr-card">
            <div class="arr-label">Annual ARR</div>
            <div class="arr-value">${formatCurrency(a.arr)}</div>
          </div>
          <div class="arr-card">
            <div class="arr-label">Renewal Date</div>
            <div class="renewal-value">${formatDate(a.renewalDate)}</div>
            <div class="renewal-days" style="color:${renewalColor}">${formatRenewalDays(a.renewalDays)}</div>
          </div>
        </div>
        <div class="owner-row" style="margin-top:8px">
          <div class="owner-card">
            <div class="owner-label">CSM Owner</div>
            <div class="owner-name">${a.csmOwner}</div>
          </div>
          <div class="owner-card">
            <div class="owner-label">TAM Owner</div>
            <div class="owner-name">${a.tamOwner}</div>
          </div>
        </div>
      </div>

      ${playbookHTML}

      <!-- Lifecycle Context -->
      <div class="detail-section">
        <div class="section-title">Lifecycle Context — ${a.stage}</div>
        <div class="lifecycle-card">
          <div class="lifecycle-focus">
            <span class="lifecycle-focus-label">Stage Focus</span>
            <span class="lifecycle-focus-value">${lifecycle.focus}</span>
          </div>
          <div class="lifecycle-interpretation">${lifecycle.interpretation}</div>
          <div class="lifecycle-watch">
            <span class="lifecycle-watch-label">Watch Signals:</span>
            ${lifecycle.watchSignals.map(sig => `<span class="lifecycle-signal-chip">${sig}</span>`).join('')}
          </div>
        </div>
      </div>

      <!-- Score Breakdown -->
      <div class="detail-section">
        <div class="section-title">${role.toUpperCase()} Score Breakdown</div>
        ${scoreBarHTML(breakdown)}
      </div>

      <!-- Health Score Drivers -->
      <div class="detail-section">
        <div class="section-title">Health Score Drivers</div>
        <div class="drivers-list">
          ${(a.healthScoreDrivers[role] || []).map(d => `
            <div class="driver-item driver-${d.impact}">
              <div class="driver-header">
                <span class="driver-factor">${d.factor}</span>
                <span class="driver-score" style="color:${scoreColor(d.score)}">${d.score}</span>
                <span class="driver-impact-badge impact-${d.impact}">${d.impact === 'positive' ? '▲ Positive' : d.impact === 'negative' ? '▼ Negative' : '● Neutral'}</span>
              </div>
              <div class="driver-note">${d.note}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Sentiment -->
      <div class="detail-section">
        <div class="section-title">Customer Sentiment</div>
        <div class="sentiment-row">
          <div class="sentiment-score-block">
            <div class="sentiment-score" style="color:${getSentimentLabel(s.sentiment).color}">${s.sentiment}</div>
            <div class="sentiment-label" style="color:${getSentimentLabel(s.sentiment).color}">${getSentimentLabel(s.sentiment).label}</div>
            <div class="sentiment-weight">${state.role === 'csm' ? '15% of CSM score' : 'Advisory signal in TAM view'}</div>
          ${s.sentiment < 60
            ? `<div class="sentiment-risk-tag tag-red">⚠ Negative — contributing to churn risk</div>`
            : s.sentiment < 75
            ? `<div class="sentiment-risk-tag tag-yellow">↓ Neutral — monitor for further decline</div>`
            : ''}
          </div>
          <div class="sentiment-note">${a.sentimentNote}</div>
        </div>
      </div>

      <!-- Usage & Adoption Card + Support Trend Card -->
      <div class="detail-section">
        <div class="section-title">Signal Spotlight</div>
        <div class="spotlight-row">

          <div class="spotlight-card">
            <div class="spotlight-card-title">Usage &amp; Adoption</div>
            ${[
              { label: 'Product Adoption',    value: s.productAdoption },
              { label: 'License Utilization', value: s.licenseUtilization },
              { label: 'Impl. Progress',      value: s.implProgress }
            ].map(m => `
              <div class="spotlight-metric">
                <div class="spotlight-metric-label">
                  <span>${m.label}</span>
                  <span class="spotlight-metric-val" style="color:${scoreColor(m.value)}">${m.value}</span>
                </div>
                <div class="spotlight-bar-track">
                  <div class="spotlight-bar-fill" style="width:${m.value}%;background:${scoreColor(m.value)}"></div>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="spotlight-card">
            <div class="spotlight-card-title">Support Trend</div>
            ${[
              { label: 'Support Health',   value: s.supportHealth,              note: '' },
              { label: 'Tech Stability',   value: s.techStability,              note: '' },
              { label: 'Ticket Risk',      value: 100 - s.ticketSeverity,       note: '(inverse of severity)' }
            ].map(m => `
              <div class="spotlight-metric">
                <div class="spotlight-metric-label">
                  <span>${m.label}${m.note ? `<span class="spotlight-note"> ${m.note}</span>` : ''}</span>
                  <span class="spotlight-metric-val" style="color:${scoreColor(m.value)}">${m.value}</span>
                </div>
                <div class="spotlight-bar-track">
                  <div class="spotlight-bar-fill" style="width:${m.value}%;background:${scoreColor(m.value)}"></div>
                </div>
              </div>
            `).join('')}
          </div>

        </div>
      </div>

      <!-- Relationship & Financial Signals -->
      <div class="detail-section">
        <div class="section-title">Signal Overview</div>
        <div class="signal-cards">
          <div class="signal-card">
            <div class="signal-card-title">Relationship</div>
            <div class="signal-stat">
              <span class="signal-stat-name">Stakeholder Eng.</span>
              <span class="signal-stat-val" style="color:${scoreColor(s.stakeholderEngagement)}">${s.stakeholderEngagement}</span>
            </div>
            <div class="signal-stat">
              <span class="signal-stat-name">Sentiment</span>
              <span class="signal-stat-val" style="color:${getSentimentLabel(s.sentiment).color}">${s.sentiment}</span>
            </div>
            <div class="signal-stat">
              <span class="signal-stat-name">Expansion Score</span>
              <span class="signal-stat-val" style="color:${scoreColor(s.expansionPotential)}">${s.expansionPotential}</span>
            </div>
          </div>
          <div class="signal-card">
            <div class="signal-card-title">Financial &amp; Renewal</div>
            <div class="signal-stat">
              <span class="signal-stat-name">Renewal Risk</span>
              <span class="signal-stat-val" style="color:${s.renewalRisk>=70?'var(--red-light)':s.renewalRisk>=40?'var(--yellow-light)':'var(--green-light)'}">${s.renewalRisk}</span>
            </div>
            <div class="signal-stat">
              <span class="signal-stat-name">Resolution Time</span>
              <span class="signal-stat-val" style="color:${scoreColor(s.resolutionTime)}">${s.resolutionTime}</span>
            </div>
            <div class="signal-stat">
              <span class="signal-stat-name">Days to Renewal</span>
              <span class="signal-stat-val" style="color:${renewalColor}">${a.renewalDays}d</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Open Risks -->
      <div class="detail-section">
        <div class="section-title">Open Risks (${a.openRisks.length})</div>
        <div class="risk-list">${riskHTML}</div>
      </div>

      <!-- Churn Risk -->
      <div class="detail-section">
        <div class="section-title">Churn Risk Assessment</div>
        <div class="churn-risk-header">
          <div class="churn-risk-badge-block">
            <div class="churn-risk-label-text">Churn Risk Level</div>
            <span class="churn-risk-pill badge badge-${a.churnRisk === 'High' ? 'red' : a.churnRisk === 'Medium' ? 'yellow' : 'green'}">
              ${a.churnRisk === 'High' ? '↯ ' : ''}${a.churnRisk}
            </span>
            <div class="churn-renewal-context" style="color:${a.renewalDays <= 30 ? 'var(--red-light)' : a.renewalDays <= 90 ? 'var(--yellow-light)' : 'var(--gray-400)'}">
              Renewal in ${a.renewalDays}d
            </div>
            <div class="churn-alert-flag ${a.churnAlert ? 'active' : ''}">
              ${a.churnAlert ? '⚠ Churn Alert Active' : '✓ No Active Alert'}
            </div>
          </div>
          <div class="churn-drivers-list">
            <div class="churn-drivers-title">Risk Drivers</div>
            ${a.churnRiskDrivers.map(d => `<div class="churn-driver-item">${d}</div>`).join('')}
          </div>
        </div>
        ${staleInfo.stale ? `
        <div class="stale-engagement-note">
          <span class="stale-note-icon">⏱</span>
          <span>No recorded activity in <strong>${staleInfo.days} days</strong> (${a.tier} threshold: ${staleInfo.threshold}d) — stale engagement is an active risk signal. Account data may not reflect the current relationship state.</span>
        </div>` : ''}
        ${state.role === 'tam' ? `<div class="churn-tam-note">Churn risk shown as business context. TAM score is based on technical health signals.</div>` : ''}
      </div>

      <!-- 30/60/90 Trend Notes -->
      <div class="detail-section">
        <div class="section-title">30 / 60 / 90-Day Trend</div>
        <div class="trend-notes">
          <div class="trend-note-card">
            <div class="trend-note-period">Last 30 Days</div>
            <div class="trend-note-text">${a.trendNotes['30']}</div>
          </div>
          <div class="trend-note-card">
            <div class="trend-note-period">Last 60 Days</div>
            <div class="trend-note-text">${a.trendNotes['60']}</div>
          </div>
          <div class="trend-note-card">
            <div class="trend-note-period">Last 90 Days</div>
            <div class="trend-note-text">${a.trendNotes['90']}</div>
          </div>
        </div>
      </div>

      <!-- Timeline -->
      <div class="detail-section">
        <div class="section-title">Activity Timeline</div>
        <div class="timeline">${timelineHTML}</div>
      </div>

    </div>
  `;

  // Close button handlers
  panel.querySelector('#detail-close').addEventListener('click', () => selectAccount(null));
  panel.querySelector('#close-btn-2').addEventListener('click', () => selectAccount(null));
  panel.querySelector('#copy-btn').addEventListener('click', () => copyAccountSummary(a, summaryText));
}

// ── Copy to Clipboard ─────────────────────────────────────────────
function generateSummaryText(a) {
  const role = state.role;
  const score = role === 'csm' ? a.csmScore : a.tamScore;
  const label = role.toUpperCase();
  const lines = [
    `ACCOUNT HEALTH SUMMARY — FlowPilot CRM`,
    `Generated: ${TODAY.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} | View: ${label}`,
    ``,
    `Account: ${a.name}`,
    `Industry: ${a.industry}`,
    `Segment: ${a.segment} | Stage: ${a.stage} | Tier: ${a.tier}`,
    `ARR: ${formatCurrency(a.arr)} | Renewal: ${formatDate(a.renewalDate)} (${a.renewalDays} days)`,
    `CSM: ${a.csmOwner} | TAM: ${a.tamOwner}`,
    ``,
    `HEALTH SCORES`,
    `CSM Score: ${a.csmScore} (${getHealthStatus(a.csmScore)})`,
    `TAM Score: ${a.tamScore} (${getHealthStatus(a.tamScore)})`,
    `Active View (${label}): ${score} — ${getHealthStatus(score)}`,
    `Trend: ${a.trend}`,
    ``,
    `CUSTOMER SENTIMENT`,
    `Score: ${a.scores.sentiment} — ${getSentimentLabel(a.scores.sentiment).label}`,
    a.sentimentNote,
    ``,
    `KEY RISK SIGNAL`,
    a.mainRiskSignal,
    ``,
    `OPEN RISKS`,
    ...a.openRisks.map(r => `• ${r}`),
    ``,
    `RECOMMENDED PLAYBOOK`,
    a.computedPlaybook,
    ``,
    `NEXT BEST ACTION`,
    a.nextBestAction[role],
    ``,
    `RECENT NOTES`,
    ...a.timelineNotes.slice(0, 3).map(n => `[${n.date}] ${n.note}`)
  ];
  return lines.join('\n');
}

function copyAccountSummary(a, text) {
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('copy-btn');
    if (btn) {
      const orig = btn.textContent;
      btn.textContent = '✓ Copied!';
      btn.style.background = 'var(--green)';
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.background = '';
      }, 2000);
    }
  }).catch(() => {
    alert('Summary:\n\n' + text);
  });
}

// ── Full Render Cycle ─────────────────────────────────────────────
function renderAll() {
  const accounts = getFiltered();
  renderKPIs(accounts);
  renderAlerts(accounts);
  renderTable(accounts);
  renderHeatmap(accounts);

  // Re-render detail if an account is selected
  if (state.selectedId !== null) {
    const account = ACCOUNTS.map(enrich).find(a => a.id === state.selectedId);
    if (account) {
      const panel = document.getElementById('detail-panel');
      renderDetail(account, panel);
      panel.querySelector('#detail-close')?.addEventListener('click', () => selectAccount(null));
      panel.querySelector('#close-btn-2')?.addEventListener('click', () => selectAccount(null));
      panel.querySelector('#copy-btn')?.addEventListener('click', () => {
        copyAccountSummary(account, generateSummaryText(account));
      });
    }
  }
}

// ── Wire Up Event Listeners ───────────────────────────────────────
function init() {
  // Last updated time
  document.getElementById('last-updated-time').textContent =
    TODAY.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });

  // Role toggle
  document.getElementById('role-toggle').addEventListener('click', e => {
    const btn = e.target.closest('.role-btn');
    if (!btn) return;
    const newRole = btn.dataset.role;
    if (newRole === state.role) return;
    state.role = newRole;
    document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderAll();
  });

  // Filters
  ['filter-segment', 'filter-stage', 'filter-tier', 'filter-health'].forEach(id => {
    document.getElementById(id).addEventListener('change', e => {
      const key = id.replace('filter-', '');
      state.filters[key] = e.target.value;
      updateFilterState();
      if (state.selectedId !== null) selectAccount(null);
      renderAll();
    });
  });

  // Reset filters
  document.getElementById('reset-filters').addEventListener('click', () => {
    state.filters = { segment: 'all', stage: 'all', tier: 'all', health: 'all' };
    ['filter-segment', 'filter-stage', 'filter-tier', 'filter-health'].forEach(id => {
      document.getElementById(id).value = 'all';
    });
    updateFilterState();
    selectAccount(null);
    renderAll();
  });

  // Initial render
  updateFilterState();
  renderAll();
}

function updateFilterState() {
  ['filter-segment', 'filter-stage', 'filter-tier', 'filter-health'].forEach(id => {
    const el    = document.getElementById(id);
    const group = el?.closest('.filter-group');
    const active = el?.value !== 'all';
    el?.classList.toggle('filter-is-active', active);
    group?.classList.toggle('filter-group-active', active);
  });
}

document.addEventListener('DOMContentLoaded', init);
