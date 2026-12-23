(function () {
  'use strict';

  /* ==========================================================================
     4-STEP INTERACTIVE DAILY VERIFICATION WORKFLOW DATA
     (Grounded 100% in Jamil Industry, J&T Express, and Empire of Caveine)
     ========================================================================== */
  var WORKFLOW_STEPS = [
    {
      stepBadge: 'STEP 01 OF 04',
      title: '01 Intake & Duplicate Check',
      tools: ['MS Excel', 'MS Word'],
      trigger:
        'New garment orders arrive across shift chats (some forwarded twice or missing custom name strings), while incoming 24/7 tickets and staff off-day notices open the shift.',
      toolDetail:
        'MS Excel intake sheet for order ID and phone cross-checks, paired with standardized MS Word confirmation templates and written multi-jobdesk task lists.',
      gate:
        'I hold nameless custom orders until buyer spelling is confirmed in writing, strip chat-flagged duplicates before blank garments are pulled, and pair peer cover for off-day staff.',
      result:
        'Zero double stock pulls across the 6-person garment team and 100% assigned shift task queues before floor work starts.'
    },
    {
      stepBadge: 'STEP 02 OF 04',
      title: '02 Physical Stock / Bag Match',
      tools: ['MS Excel', 'Waybill Manifest'],
      trigger:
        'Raw garment batches enter floor preparation, or morning and afternoon courier parcel bags stage at the drop point under a daily dispatch cutoff clock.',
      toolDetail:
        'MS Excel batch quantity sheet on the production floor and printed courier Waybill Manifest sheets at the express parcel drop point.',
      gate:
        'I check raw garment material readiness directly with the 6-person warehouse and production team, and count physical parcel bags item by item against printed waybill manifests.',
      result:
        'Sorting misroutes caught prior to wave departure; 20-50 daily parcels dispatched on schedule across 21 months.'
    },
    {
      stepBadge: 'STEP 03 OF 04',
      title: '03 Label & Waybill Audit',
      tools: ['CorelDraw Names-Only', 'Waybill Manifest', 'MS Word'],
      trigger:
        'Packaged garment batches are ready for custom heat-press name labels, or field Sprinter routes hit unknown street addresses and multi-day vacant houses ("no people inside for days").',
      toolDetail:
        'CorelDraw strictly for typing customer names onto CDR-SEC-A and CDR-SEC-B label files, drop-point retur logs, and MS Word status reply templates.',
      gate:
        'I coordinate name printing right after packaging prep, log formal courier-unknown address retur at the drop point, and run recipient phone/WhatsApp follow-up across vacant-house clusters.',
      result:
        'Zero custom name misprints on the garment floor and separated, traceable retur causes with zero unaccounted waybills.'
    },
    {
      stepBadge: 'STEP 04 OF 04',
      title: '04 Shift-Close Handoff',
      tools: ['MS Excel', 'MS Word'],
      trigger:
        'Evening garment production finishes, multi-attempt hold parcels return to the drop point, or 24/7 staff rotate across Day, Evening, and Night windows.',
      toolDetail:
        'MS Excel formula-driven shift-close reconciliation (SUMIFS, COUNTIFS, IF) and 16-staff peer coverage matrix, plus MS Word SWOT (3-14 pp.) and conflict logs.',
      gate:
        'I match released MS Excel order counts to physical rack/bin totals, reconcile delivered + follow-up + held parcels to the manifest, and handle Golongan IV-VI Major-Impact cases directly.',
      result:
        '50-100 daily orders closed with 0 stock discrepancies and 16 staff across 4 jobdesks supervised for 2.5+ years with 0 major escalations.'
    }
  ];

  /* ==========================================================================
     1:1 SYNCED FALLBACK SNAPSHOT (Matches read-only data/ops-data.json & .xlsx)
     ========================================================================== */
  var FALLBACK_DATA = {
    meta: {
      owner: 'Luthfi Fauzan',
      track: 'Operations Portfolio V3.0',
      location: 'Bandung, West Java, Indonesia (Open to Relocation: Bekasi/Cikarang, Karawang, Tangerang, Jabodetabek & Remote)',
      practiceBadge: 'Practice / Sanitized Dataset',
      sanitizedBadge: 'Sanitized Structure · Names Redacted',
      footnote: 'Representative operational dataset built to demonstrate MS Excel and operational reporting workflow.'
    },
    bottlenecks: [
      {
        id: 'jamil-gate',
        sector: 'Garment Floor & Stock Match',
        context: 'Jamil Industry · 50-100 Daily Orders · 6-Person Team',
        before: {
          stateLabel: 'Uncontrolled Floor Intake',
          headline: 'Chat duplicates, nameless custom garments, and mistimed name-print handoffs stall packing',
          symptoms: [
            'Buyers submit custom garment orders without specifying the name text to print, leaving packed pieces stuck between tables.',
            'Repeated buyer chat messages create duplicate rows before floor staff check raw blank garment counts.',
            'Custom name printing gets requested before packaging or material prep is actually ready, causing end-of-shift stock mismatches.'
          ],
          deltaTag: 'RISK: DUPLICATE PRODUCTION & END-OF-SHIFT STOCK DRIFT'
        },
        after: {
          stateLabel: 'With Shift Verification Gate',
          headline: 'MS Excel pre-shift intake check + direct floor material & custom name-print handoff',
          actions: [
            'I hold nameless custom orders at intake, remove chat-flagged duplicates in MS Excel, and send standardized MS Word confirmation templates.',
            'I check material readiness directly with the 6-person floor team and coordinate custom name printing right after packaging or batch prep.',
            'I type verified customer names onto CDR-SEC-A and CDR-SEC-B label files in CorelDraw and match MS Excel totals against physical stock at shift close.'
          ],
          deltaTag: 'VERIFIED RESULT: 50-100 DAILY ORDERS · 0 ORDER DISCREPANCIES'
        }
      },
      {
        id: 'jnt-gate',
        sector: 'Express Parcel Dispatch & Retur',
        context: 'J&T Express · 20-50 Daily Parcels · 21 Months',
        before: {
          stateLabel: 'Uncontrolled Dispatch & Field Route',
          headline: 'Unverified bag counts miss dispatch cutoffs while unknown-address and vacant-house parcels pile up',
          symptoms: [
            'Mismatch between printed waybill manifests and physical parcel bags threatens daily drop-point dispatch cutoffs.',
            'Couriers return from routes with parcels whose street or RT/RW address remains unknown without clean retur documentation.',
            'Sprinters hit clusters of multiple parcels with unknown addresses plus vacant houses where nobody is home for days.'
          ],
          deltaTag: 'RISK: MISSED DISPATCH CUTOFFS & UNLOGGED RETUR BACKLOG'
        },
        after: {
          stateLabel: 'With Shift Verification Gate',
          headline: 'Pre-cutoff manifest-to-parcel count + separated retur logging & multi-day recipient follow-up',
          actions: [
            'I reconcile printed waybill manifests against physical parcel counts before leaving the drop-point so waves meet daily dispatch cutoffs.',
            'In drop-point admin support, I write up and log retur cleanly whenever a delivery address remains unknown to the courier.',
            'On Sprinter routes, I run persistent recipient call/chat follow-up across multi-day vacant-house clusters and reconcile every handback parcel at shift close.'
          ],
          deltaTag: 'VERIFIED RESULT: 20-50 PARCELS/DAY · 21 MOS ON-SCHEDULE DISPATCH'
        }
      },
      {
        id: 'caveine-gate',
        sector: '24/7 Shift Supervision & Triage',
        context: 'Empire of Caveine · 40,000+ Members · 16 Staff',
        before: {
          stateLabel: 'Uncontrolled 24/7 Shift Roster',
          headline: 'Silent staff off days and unrouted incident spikes leave 24/7 queues uncovered',
          symptoms: [
            'Subordinate staff take off days or go inactive without reassigned task lists, creating blind spots across 24/7 channels.',
            'Routine minor disputes and high-risk raids compete in the same queue without impact triage.',
            'Rule-challengers test policy edge cases when sanctions are not anchored to written rulebook articles.'
          ],
          deltaTag: 'RISK: UNCOVERED SHIFT GAPS & ESCALATED DISPUTES'
        },
        after: {
          stateLabel: 'With Shift Verification Gate',
          headline: 'Written multi-jobdesk task lists, cooperative peer cover, and Major vs. Minor Impact routing',
          actions: [
            'I write clear task lists across multiple jobdesks in MS Excel, track staff off days and inactivity, and pair peers to cover open shifts.',
            'I separate incidents by impact: I handle Major-Impact cases directly and route Minor-Impact work to on-shift staff and peer covers.',
            'I maintain, amend, and enforce all 81 pages of the leadership-authored rulebook (Golongan I-VI) with MS Word SWOT and conflict records.'
          ],
          deltaTag: 'VERIFIED RESULT: 16 STAFF · 2.5+ YEARS · 0 MAJOR ESCALATIONS'
        }
      }
    ],
    stockReconciliation: {
      kpis: {
        totalShifts: 14,
        totalRawIntake: 1077,
        totalVerifiedOrders: 1027,
        totalPhysicalCount: 1027,
        duplicatesCaught: 28,
        namelessCustomHeld: 22,
        returnRequestsLogged: 14,
        netVariance: 0
      },
      daily: [
        { shiftNo: 'S-01', date: '2025-06-16', label: 'Jun 16', secAQty: 36, secBQty: 26, rawIntake: 64, duplicatesRemoved: 1, namelessHeld: 1, returnRequests: 1, verifiedExcelQty: 62, physicalCount: 62, variance: 0 },
        { shiftNo: 'S-02', date: '2025-06-17', label: 'Jun 17', secAQty: 41, secBQty: 30, rawIntake: 75, duplicatesRemoved: 3, namelessHeld: 1, returnRequests: 1, verifiedExcelQty: 71, physicalCount: 71, variance: 0 },
        { shiftNo: 'S-03', date: '2025-06-18', label: 'Jun 18', secAQty: 33, secBQty: 21, rawIntake: 56, duplicatesRemoved: 1, namelessHeld: 1, returnRequests: 0, verifiedExcelQty: 54, physicalCount: 54, variance: 0 },
        { shiftNo: 'S-04', date: '2025-06-19', label: 'Jun 19', secAQty: 47, secBQty: 35, rawIntake: 88, duplicatesRemoved: 3, namelessHeld: 3, returnRequests: 1, verifiedExcelQty: 82, physicalCount: 82, variance: 0 },
        { shiftNo: 'S-05', date: '2025-06-20', label: 'Jun 20', secAQty: 41, secBQty: 28, rawIntake: 71, duplicatesRemoved: 1, namelessHeld: 1, returnRequests: 1, verifiedExcelQty: 69, physicalCount: 69, variance: 0 },
        { shiftNo: 'S-06', date: '2025-06-21', label: 'Jun 21', secAQty: 52, secBQty: 37, rawIntake: 95, duplicatesRemoved: 4, namelessHeld: 2, returnRequests: 2, verifiedExcelQty: 89, physicalCount: 89, variance: 0 },
        { shiftNo: 'S-07', date: '2025-06-23', label: 'Jun 23', secAQty: 34, secBQty: 24, rawIntake: 60, duplicatesRemoved: 1, namelessHeld: 1, returnRequests: 0, verifiedExcelQty: 58, physicalCount: 58, variance: 0 },
        { shiftNo: 'S-08', date: '2025-06-24', label: 'Jun 24', secAQty: 44, secBQty: 32, rawIntake: 80, duplicatesRemoved: 2, namelessHeld: 2, returnRequests: 2, verifiedExcelQty: 76, physicalCount: 76, variance: 0 },
        { shiftNo: 'S-09', date: '2025-06-25', label: 'Jun 25', secAQty: 39, secBQty: 26, rawIntake: 68, duplicatesRemoved: 1, namelessHeld: 2, returnRequests: 0, verifiedExcelQty: 65, physicalCount: 65, variance: 0 },
        { shiftNo: 'S-10', date: '2025-06-26', label: 'Jun 26', secAQty: 50, secBQty: 35, rawIntake: 89, duplicatesRemoved: 3, namelessHeld: 1, returnRequests: 2, verifiedExcelQty: 85, physicalCount: 85, variance: 0 },
        { shiftNo: 'S-11', date: '2025-06-27', label: 'Jun 27', secAQty: 44, secBQty: 31, rawIntake: 77, duplicatesRemoved: 1, namelessHeld: 1, returnRequests: 0, verifiedExcelQty: 75, physicalCount: 75, variance: 0 },
        { shiftNo: 'S-12', date: '2025-06-28', label: 'Jun 28', secAQty: 54, secBQty: 37, rawIntake: 98, duplicatesRemoved: 4, namelessHeld: 3, returnRequests: 2, verifiedExcelQty: 91, physicalCount: 91, variance: 0 },
        { shiftNo: 'S-13', date: '2025-06-30', label: 'Jun 30', secAQty: 47, secBQty: 33, rawIntake: 83, duplicatesRemoved: 2, namelessHeld: 1, returnRequests: 1, verifiedExcelQty: 80, physicalCount: 80, variance: 0 },
        { shiftNo: 'S-14', date: '2025-07-01', label: 'Jul 01', secAQty: 41, secBQty: 29, rawIntake: 73, duplicatesRemoved: 1, namelessHeld: 2, returnRequests: 1, verifiedExcelQty: 70, physicalCount: 70, variance: 0 }
      ]
    },
    dispatchRetur: {
      kpis: {
        totalDays: 14,
        totalManifestParcels: 521,
        totalPhysicalBagCount: 521,
        manifestVariance: 0,
        deliveredDirect: 428,
        resolvedViaFollowUp: 68,
        unknownAddressRetur: 13,
        vacantHouseRetur: 12,
        onTimeWaves: '27 / 28',
        onTimeCutoffPct: 96.4,
        deliverySuccessPct: 95.2
      },
      daily: [
        { dayNo: 'DAY-01', date: '2024-02-19', label: 'Feb 19', manifestCount: 32, physicalBagCount: 32, deliveredDirect: 27, resolvedViaFollowUp: 4, unknownAddressCourier: 1, vacantHouseMultiDay: 0, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 96.9 },
        { dayNo: 'DAY-02', date: '2024-02-20', label: 'Feb 20', manifestCount: 38, physicalBagCount: 38, deliveredDirect: 31, resolvedViaFollowUp: 5, unknownAddressCourier: 1, vacantHouseMultiDay: 1, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 94.7 },
        { dayNo: 'DAY-03', date: '2024-02-21', label: 'Feb 21', manifestCount: 27, physicalBagCount: 27, deliveredDirect: 23, resolvedViaFollowUp: 3, unknownAddressCourier: 0, vacantHouseMultiDay: 1, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 96.3 },
        { dayNo: 'DAY-04', date: '2024-02-22', label: 'Feb 22', manifestCount: 43, physicalBagCount: 43, deliveredDirect: 34, resolvedViaFollowUp: 6, unknownAddressCourier: 1, vacantHouseMultiDay: 2, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 93.0 },
        { dayNo: 'DAY-05', date: '2024-02-23', label: 'Feb 23', manifestCount: 35, physicalBagCount: 35, deliveredDirect: 30, resolvedViaFollowUp: 4, unknownAddressCourier: 1, vacantHouseMultiDay: 0, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 97.1 },
        { dayNo: 'DAY-06', date: '2024-02-24', label: 'Feb 24', manifestCount: 48, physicalBagCount: 48, deliveredDirect: 37, resolvedViaFollowUp: 7, unknownAddressCourier: 2, vacantHouseMultiDay: 2, onTimeWaves: 1, onTimeCutoffPct: 50.0, deliverySuccessPct: 91.7 },
        { dayNo: 'DAY-07', date: '2024-02-26', label: 'Feb 26', manifestCount: 30, physicalBagCount: 30, deliveredDirect: 26, resolvedViaFollowUp: 4, unknownAddressCourier: 0, vacantHouseMultiDay: 0, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 100.0 },
        { dayNo: 'DAY-08', date: '2024-02-27', label: 'Feb 27', manifestCount: 40, physicalBagCount: 40, deliveredDirect: 33, resolvedViaFollowUp: 5, unknownAddressCourier: 1, vacantHouseMultiDay: 1, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 95.0 },
        { dayNo: 'DAY-09', date: '2024-02-28', label: 'Feb 28', manifestCount: 35, physicalBagCount: 35, deliveredDirect: 29, resolvedViaFollowUp: 5, unknownAddressCourier: 1, vacantHouseMultiDay: 0, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 97.1 },
        { dayNo: 'DAY-10', date: '2024-02-29', label: 'Feb 29', manifestCount: 45, physicalBagCount: 45, deliveredDirect: 36, resolvedViaFollowUp: 6, unknownAddressCourier: 1, vacantHouseMultiDay: 2, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 93.3 },
        { dayNo: 'DAY-11', date: '2024-03-01', label: 'Mar 01', manifestCount: 32, physicalBagCount: 32, deliveredDirect: 27, resolvedViaFollowUp: 4, unknownAddressCourier: 0, vacantHouseMultiDay: 1, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 96.9 },
        { dayNo: 'DAY-12', date: '2024-03-02', label: 'Mar 02', manifestCount: 48, physicalBagCount: 48, deliveredDirect: 38, resolvedViaFollowUp: 7, unknownAddressCourier: 2, vacantHouseMultiDay: 1, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 93.8 },
        { dayNo: 'DAY-13', date: '2024-03-04', label: 'Mar 04', manifestCount: 28, physicalBagCount: 28, deliveredDirect: 24, resolvedViaFollowUp: 3, unknownAddressCourier: 1, vacantHouseMultiDay: 0, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 96.4 },
        { dayNo: 'DAY-14', date: '2024-03-05', label: 'Mar 05', manifestCount: 40, physicalBagCount: 40, deliveredDirect: 33, resolvedViaFollowUp: 5, unknownAddressCourier: 1, vacantHouseMultiDay: 1, onTimeWaves: 2, onTimeCutoffPct: 100.0, deliverySuccessPct: 95.0 }
      ]
    },
    staffShiftBoard: {
      kpis: {
        totalStaff: 16,
        activeStaff: 11,
        offDayStaff: 3,
        inactiveFlagged: 2,
        peerCoveredSlots: 5,
        effectiveCoveragePct: 100.0,
        majorIncidentsHeadAdmin: 5,
        minorIncidentsStaffPeer: 11,
        slaMetPct: 100.0,
        majorEscalations: 0
      },
      roster: [
        { staffId: 'STF-01', jobdesk: 'Live Gate & Raid Watch', shiftWindow: '00:00 - 08:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 0, note: 'Night gate patrol & join-spike filter' },
        { staffId: 'STF-02', jobdesk: 'Live Gate & Raid Watch', shiftWindow: '08:00 - 16:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 1, note: 'Daytime spam filter + peer cover for STF-03' },
        { staffId: 'STF-03', jobdesk: 'Live Gate & Raid Watch', shiftWindow: '16:00 - 24:00 WIB', status: 'Off Day', coveredBy: 'STF-02', minorIncidentsHandled: 0, note: 'Scheduled rest day; task list covered by STF-02' },
        { staffId: 'STF-04', jobdesk: 'Live Gate & Raid Watch', shiftWindow: '16:00 - 24:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 1, note: 'Peak evening raid & link-flood watch' },
        { staffId: 'STF-05', jobdesk: 'Ticket & Dispute Desk', shiftWindow: '00:00 - 08:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 1, note: 'Overnight member ticket intake & Golongan I-II log' },
        { staffId: 'STF-06', jobdesk: 'Ticket & Dispute Desk', shiftWindow: '08:00 - 16:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 2, note: 'Daytime appeal triage + peer cover for STF-08' },
        { staffId: 'STF-07', jobdesk: 'Ticket & Dispute Desk', shiftWindow: '16:00 - 24:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 0, note: 'Evening dispute thread verification' },
        { staffId: 'STF-08', jobdesk: 'Ticket & Dispute Desk', shiftWindow: '08:00 - 16:00 WIB', status: 'Inactive', coveredBy: 'STF-06', minorIncidentsHandled: 0, note: '48h inactivity flagged; queue reassigned to STF-06' },
        { staffId: 'STF-09', jobdesk: 'Event & Channel Ops', shiftWindow: '08:00 - 16:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 1, note: 'Daily room permissions & scheduled event checklist' },
        { staffId: 'STF-10', jobdesk: 'Event & Channel Ops', shiftWindow: '16:00 - 24:00 WIB', status: 'Off Day', coveredBy: 'STF-11', minorIncidentsHandled: 0, note: 'Planned off day; evening room checks covered by STF-11' },
        { staffId: 'STF-11', jobdesk: 'Event & Channel Ops', shiftWindow: '16:00 - 24:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 2, note: 'Prime-time event queue + peer cover for STF-10' },
        { staffId: 'STF-12', jobdesk: 'Event & Channel Ops', shiftWindow: '00:00 - 08:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 1, note: 'Late-night voice/text room cleanup checklist' },
        { staffId: 'STF-13', jobdesk: 'Trial Staff & Audit Support', shiftWindow: '08:00 - 16:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 1, note: 'MS Excel backlog check & trial staff task pairing' },
        { staffId: 'STF-14', jobdesk: 'Trial Staff & Audit Support', shiftWindow: '16:00 - 24:00 WIB', status: 'Active', coveredBy: 'Direct On-Shift', minorIncidentsHandled: 1, note: 'Rulebook citation logging + peer cover for STF-16' },
        { staffId: 'STF-15', jobdesk: 'Trial Staff & Audit Support', shiftWindow: '08:00 - 16:00 WIB', status: 'Off Day', coveredBy: 'STF-13', minorIncidentsHandled: 0, note: 'Scheduled off day; audit log covered by STF-13' },
        { staffId: 'STF-16', jobdesk: 'Trial Staff & Audit Support', shiftWindow: '16:00 - 24:00 WIB', status: 'Inactive', coveredBy: 'STF-14', minorIncidentsHandled: 0, note: 'Study-week inactivity noted; tasks covered by STF-14' }
      ],
      jobdeskRollup: [
        { jobdesk: 'Live Gate & Raid Watch', totalStaff: 4, active: 3, offDay: 1, inactive: 0, peerCovered: 1, coveragePct: 100.0 },
        { jobdesk: 'Ticket & Dispute Desk', totalStaff: 4, active: 3, offDay: 0, inactive: 1, peerCovered: 1, coveragePct: 100.0 },
        { jobdesk: 'Event & Channel Ops', totalStaff: 4, active: 3, offDay: 1, inactive: 0, peerCovered: 1, coveragePct: 100.0 },
        { jobdesk: 'Trial Staff & Audit Support', totalStaff: 4, active: 2, offDay: 1, inactive: 1, peerCovered: 2, coveragePct: 100.0 }
      ],
      incidents: [
        { incidentId: 'INC-2601', dateShift: '2026-11-02 · Night', jobdesk: 'Live Gate & Raid Watch', tier: 'Golongan V', summary: 'Coordinated 45-account join flood at 01:20 WIB', impact: 'Major Impact', handler: 'HEAD-ADMIN', routing: 'Major Impact \u2192 Head Admin', targetSlaMin: 15, actualMin: 7 },
        { incidentId: 'INC-2602', dateShift: '2026-11-02 · Day', jobdesk: 'Ticket & Dispute Desk', tier: 'Golongan I', summary: 'Duplicate slow-mode warning inquiry in ticket queue', impact: 'Minor Impact', handler: 'STF-06', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 18 },
        { incidentId: 'INC-2603', dateShift: '2026-11-03 · Evening', jobdesk: 'Event & Channel Ops', tier: 'Golongan II', summary: 'Off-topic media batch posted inside event lobby', impact: 'Minor Impact', handler: 'STF-11', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 14 },
        { incidentId: 'INC-2604', dateShift: '2026-11-04 · Evening', jobdesk: 'Ticket & Dispute Desk', tier: 'Golongan IV', summary: 'Repeat rule-challenger group testing sanction loophole', impact: 'Major Impact', handler: 'HEAD-ADMIN', routing: 'Major Impact \u2192 Head Admin', targetSlaMin: 15, actualMin: 11 },
        { incidentId: 'INC-2605', dateShift: '2026-11-05 · Day', jobdesk: 'Trial Staff & Audit Support', tier: 'Golongan I', summary: 'Trial moderator citation format correction in MS Excel', impact: 'Minor Impact', handler: 'STF-13', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 22 },
        { incidentId: 'INC-2606', dateShift: '2026-11-06 · Evening', jobdesk: 'Live Gate & Raid Watch', tier: 'Golongan III', summary: 'Impersonation nickname caught at entry gate', impact: 'Minor Impact', handler: 'STF-04', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 16 },
        { incidentId: 'INC-2607', dateShift: '2026-11-07 · Day', jobdesk: 'Ticket & Dispute Desk', tier: 'Golongan II', summary: 'Queue handoff during STF-08 inactivity window (peer cover)', impact: 'Minor Impact', handler: 'STF-06', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 24 },
        { incidentId: 'INC-2608', dateShift: '2026-11-08 · Night', jobdesk: 'Live Gate & Raid Watch', tier: 'Golongan VI', summary: 'Phishing link wave blocked & logged under Kitab Hukum', impact: 'Major Impact', handler: 'HEAD-ADMIN', routing: 'Major Impact \u2192 Head Admin', targetSlaMin: 15, actualMin: 6 },
        { incidentId: 'INC-2609', dateShift: '2026-11-09 · Evening', jobdesk: 'Event & Channel Ops', tier: 'Golongan II', summary: 'Event room permission mismatch fixed during STF-10 off day', impact: 'Minor Impact', handler: 'STF-11', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 19 },
        { incidentId: 'INC-2610', dateShift: '2026-11-10 · Day', jobdesk: 'Event & Channel Ops', tier: 'Golongan I', summary: 'Scheduled announcement pin timing adjustment', impact: 'Minor Impact', handler: 'STF-09', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 12 },
        { incidentId: 'INC-2611', dateShift: '2026-11-11 · Evening', jobdesk: 'Ticket & Dispute Desk', tier: 'Golongan V', summary: 'Cross-staff sanction appeal requiring MS Word conflict note', impact: 'Major Impact', handler: 'HEAD-ADMIN', routing: 'Major Impact \u2192 Head Admin', targetSlaMin: 15, actualMin: 13 },
        { incidentId: 'INC-2612', dateShift: '2026-11-12 · Night', jobdesk: 'Ticket & Dispute Desk', tier: 'Golongan II', summary: 'Member cooldown timer check & standard template reply', impact: 'Minor Impact', handler: 'STF-05', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 21 },
        { incidentId: 'INC-2613', dateShift: '2026-11-13 · Evening', jobdesk: 'Trial Staff & Audit Support', tier: 'Golongan III', summary: 'Peer-covered backlog check while STF-16 inactive', impact: 'Minor Impact', handler: 'STF-14', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 27 },
        { incidentId: 'INC-2614', dateShift: '2026-11-14 · Evening', jobdesk: 'Live Gate & Raid Watch', tier: 'Golongan II', summary: 'Peer-covered evening gate check during STF-03 off day', impact: 'Minor Impact', handler: 'STF-02', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 15 },
        { incidentId: 'INC-2615', dateShift: '2026-11-15 · Night', jobdesk: 'Event & Channel Ops', tier: 'Golongan I', summary: 'Late-night room archive reset after community Q&A', impact: 'Minor Impact', handler: 'STF-12', routing: 'Minor Impact \u2192 Staff + Peer Cover', targetSlaMin: 45, actualMin: 17 },
        { incidentId: 'INC-2616', dateShift: '2026-11-16 · Evening', jobdesk: 'Live Gate & Raid Watch', tier: 'Golongan VI', summary: 'Multi-channel disruption attempt contained with zero escalation', impact: 'Major Impact', handler: 'HEAD-ADMIN', routing: 'Major Impact \u2192 Head Admin', targetSlaMin: 15, actualMin: 9 }
      ]
    }
  };

  var state = {
    data: FALLBACK_DATA,
    workflowStep: 0,
    gateMode: 'after',
    rosterStatusFilter: 'ALL',
    rosterJobdeskFilter: 'ALL',
    incidentImpactFilter: 'ALL',
    activeTab: 'stock',
    charts: {}
  };

  function cleanDisplayArrows(str) {
    return String(str)
      .replace(/\s*->\s*/g, ' \u2192 ')
      .replace(/\s*<-\s*/g, ' \u2190 ');
  }

  function escapeHtml(str) {
    return cleanDisplayArrows(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function chartPalette() {
    if (isDark()) {
      return {
        text: '#94A3B8',
        grid: 'rgba(148, 163, 184, 0.16)',
        tooltipBg: '#131C2E',
        tooltipBorder: '#334155',
        tooltipTitle: '#F8FAFC',
        tooltipBody: '#CBD5E1',
        tooltipFooter: '#38BDF8',
        amber: '#F59E0B',
        amberSoft: 'rgba(245, 158, 11, 0.82)',
        cyan: '#38BDF8',
        cyanSoft: 'rgba(56, 189, 248, 0.80)',
        emerald: '#10B981',
        emeraldSoft: 'rgba(16, 185, 129, 0.82)',
        alert: '#F87171',
        alertSoft: 'rgba(248, 113, 113, 0.82)'
      };
    }
    return {
      text: '#475569',
      grid: 'rgba(148, 163, 184, 0.28)',
      tooltipBg: '#FFFFFF',
      tooltipBorder: '#CBD5E1',
      tooltipTitle: '#0F172A',
      tooltipBody: '#475569',
      tooltipFooter: '#0369A1',
      amber: '#D97706',
      amberSoft: 'rgba(217, 119, 6, 0.82)',
      cyan: '#0284C7',
      cyanSoft: 'rgba(2, 132, 199, 0.80)',
      emerald: '#059669',
      emeraldSoft: 'rgba(5, 150, 105, 0.82)',
      alert: '#DC2626',
      alertSoft: 'rgba(220, 38, 38, 0.80)'
    };
  }

  /* --------------------------------------------------------------------------
     1. TOP PORTFOLIO SWITCHER & THEME TOGGLE (ops_portfolio_theme)
     -------------------------------------------------------------------------- */
  function initTopBar() {
    var switcherBtn = document.getElementById('switcherBtn');
    var switcherMenu = document.getElementById('switcherMenu');
    var switcherWrap = document.getElementById('portfolioSwitcher');

    if (switcherBtn && switcherMenu) {
      switcherBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = switcherMenu.classList.toggle('is-open');
        switcherBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      document.addEventListener('click', function (e) {
        if (switcherWrap && !switcherWrap.contains(e.target)) {
          switcherMenu.classList.remove('is-open');
          switcherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          switcherMenu.classList.remove('is-open');
          switcherBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    var themeBtn = document.getElementById('themeToggle');
    var themeIcon = document.getElementById('themeIcon');
    var themeLabel = document.getElementById('themeLabel');

    function syncThemeButton() {
      if (!themeBtn) return;
      if (isDark()) {
        themeIcon.innerHTML = '&#9728;';
        themeLabel.textContent = 'Light Blueprint';
      } else {
        themeIcon.innerHTML = '&#9790;';
        themeLabel.textContent = 'Dark Console';
      }
    }

    syncThemeButton();

    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var next = isDark() ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem('ops_portfolio_theme', next);
        } catch (err) {}
        syncThemeButton();
        renderAllCharts();
      });
    }
  }

  /* --------------------------------------------------------------------------
     2. STICKY TOP NAV SCROLLSPY
     -------------------------------------------------------------------------- */
  function initScrollSpy() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.topnav-link'));
    var tracked = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
    if (!navLinks.length || !tracked.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var targetId = entry.target.getAttribute('data-nav');
            navLinks.forEach(function (lnk) {
              lnk.classList.toggle('is-active', lnk.getAttribute('data-section') === targetId);
            });
          }
        });
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.02 }
    );

    tracked.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  /* --------------------------------------------------------------------------
     3. INTERACTIVE 4-STEP DAILY VERIFICATION WORKFLOW DIAGRAM
     -------------------------------------------------------------------------- */
  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function fillWorkflowDetail(info, stepIndex) {
    var panel = document.getElementById('wfDetailPanel');
    var badgeEl = document.getElementById('wfDetailStepBadge');
    var titleEl = document.getElementById('wfDetailTitle');
    var pillsEl = document.getElementById('wfDetailToolPills');
    var trigEl = document.getElementById('wfColTrigger');
    var toolEl = document.getElementById('wfColTool');
    var gateEl = document.getElementById('wfColGate');
    var resEl = document.getElementById('wfColResult');

    if (panel) panel.setAttribute('aria-labelledby', 'wf-tab-' + stepIndex);
    if (badgeEl) badgeEl.textContent = info.stepBadge;
    if (titleEl) titleEl.textContent = info.title;
    if (pillsEl) {
      pillsEl.innerHTML = info.tools
        .map(function (t) {
          return '<span class="tool-chip">' + escapeHtml(t) + '</span>';
        })
        .join('');
    }
    if (trigEl) trigEl.textContent = info.trigger;
    if (toolEl) toolEl.textContent = info.toolDetail;
    if (gateEl) gateEl.textContent = info.gate;
    if (resEl) resEl.textContent = info.result;
  }

  /* Smooth height transition plus staggered fade when the detail card content changes */
  function swapWorkflowDetail(info, stepIndex) {
    var panel = document.getElementById('wfDetailPanel');
    if (!panel || prefersReducedMotion()) {
      fillWorkflowDetail(info, stepIndex);
      return;
    }
    var fromH = panel.getBoundingClientRect().height;
    panel.style.transition = 'none';
    panel.style.height = 'auto';
    fillWorkflowDetail(info, stepIndex);
    var toH = panel.getBoundingClientRect().height;
    panel.style.height = fromH + 'px';
    void panel.offsetHeight;
    panel.style.transition = '';
    panel.style.height = toH + 'px';
    panel.classList.remove('is-swapping');
    void panel.offsetWidth;
    panel.classList.add('is-swapping');
    window.clearTimeout(panel._wfTimer);
    panel._wfTimer = window.setTimeout(function () {
      panel.style.height = '';
      panel.classList.remove('is-swapping');
    }, 400);
  }

  function setWorkflowStep(idx, initial) {
    var stepIndex = Math.max(0, Math.min(WORKFLOW_STEPS.length - 1, idx));
    var changed = stepIndex !== state.workflowStep;
    state.workflowStep = stepIndex;
    var info = WORKFLOW_STEPS[stepIndex];

    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-wf-step]'));
    btns.forEach(function (btn, i) {
      var active = i === stepIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });

    // Connectors: solid when passed, animated dashes flowing out of the current step
    for (var s = 1; s <= 3; s++) {
      var seg = document.getElementById('wfSeg' + s);
      var arr = document.getElementById('wfArr' + s);
      var passed = stepIndex >= s;
      var flowing = s === stepIndex + 1;
      if (seg) {
        seg.classList.toggle('is-lit', passed);
        seg.classList.toggle('is-flow', flowing);
      }
      if (arr) arr.classList.toggle('is-lit', passed || flowing);
    }

    for (var n = 0; n < 4; n++) {
      var dot = document.getElementById('wfDot' + n);
      var txt = document.getElementById('wfTxt' + n);
      var halo = document.getElementById('wfHalo' + n);
      if (dot) {
        dot.classList.toggle('is-current', n === stepIndex);
        dot.classList.toggle('is-passed', n < stepIndex);
      }
      if (txt) {
        txt.classList.toggle('is-current', n === stepIndex);
        txt.classList.toggle('is-passed', n < stepIndex);
      }
      if (halo) halo.classList.toggle('is-current', n === stepIndex);
    }

    if (initial || !changed) {
      fillWorkflowDetail(info, stepIndex);
    } else {
      swapWorkflowDetail(info, stepIndex);
    }
  }

  function initWorkflowDiagram() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-wf-step]'));
    if (!btns.length) return;

    function go(next) {
      btns[next].focus();
      setWorkflowStep(next);
    }

    btns.forEach(function (btn) {
      var idx = parseInt(btn.getAttribute('data-wf-step'), 10) || 0;
      btn.addEventListener('click', function () {
        setWorkflowStep(idx);
      });
      btn.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'mouse') {
          setWorkflowStep(idx);
        }
      });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          go((idx + 1) % btns.length);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          go((idx - 1 + btns.length) % btns.length);
        } else if (e.key === 'Home') {
          e.preventDefault();
          go(0);
        } else if (e.key === 'End') {
          e.preventDefault();
          go(btns.length - 1);
        }
      });
    });

    state.workflowStep = -1;
    setWorkflowStep(0, true);
  }

  /* --------------------------------------------------------------------------
     4. BEFORE VS. AFTER OPERATIONAL BOTTLENECK GATE
     -------------------------------------------------------------------------- */
  function renderBottlenecks() {
    var grid = document.getElementById('bottleneckGrid');
    if (!grid || !state.data || !state.data.bottlenecks) return;

    var isBefore = state.gateMode === 'before';
    grid.innerHTML = state.data.bottlenecks
      .map(function (item) {
        var view = isBefore ? item.before : item.after;
        var points = isBefore ? view.symptoms : view.actions;
        var badgeCls = isBefore ? 'badge-alert' : 'badge-emerald';
        var cardCls = isBefore ? 'bn-card mode-before' : 'bn-card';
        var listHtml = points
          .map(function (pt) {
            return '<li>' + escapeHtml(pt) + '</li>';
          })
          .join('');
        return (
          '<article class="' + cardCls + '">' +
            '<div>' +
              '<div style="display:flex; justify-content:space-between; gap:8px; align-items:center; flex-wrap:wrap; margin-bottom:8px;">' +
                '<span class="badge badge-cyan">' + escapeHtml(item.sector) + '</span>' +
                '<span class="badge ' + badgeCls + '">' + escapeHtml(view.stateLabel) + '</span>' +
              '</div>' +
              '<div class="bn-meta">' + escapeHtml(item.context) + '</div>' +
              '<h3 class="bn-headline" style="margin:10px 0 12px 0;">' + escapeHtml(view.headline) + '</h3>' +
              '<ul class="bn-list">' + listHtml + '</ul>' +
            '</div>' +
            '<div class="bn-delta">' + escapeHtml(view.deltaTag) + '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function initBottleneckToggle() {
    var btnBefore = document.getElementById('btnGateBefore');
    var btnAfter = document.getElementById('btnGateAfter');
    if (!btnBefore || !btnAfter) return;

    function setMode(mode) {
      state.gateMode = mode;
      var beforeActive = mode === 'before';
      btnBefore.classList.toggle('is-active', beforeActive);
      btnBefore.setAttribute('aria-pressed', beforeActive ? 'true' : 'false');
      btnAfter.classList.toggle('is-active', !beforeActive);
      btnAfter.setAttribute('aria-pressed', !beforeActive ? 'true' : 'false');
      renderBottlenecks();
    }

    btnBefore.addEventListener('click', function () { setMode('before'); });
    btnAfter.addEventListener('click', function () { setMode('after'); });
    renderBottlenecks();
  }

  /* --------------------------------------------------------------------------
     5. 16-STAFF DEPARTURE BOARD ROSTER & FILTERS
     -------------------------------------------------------------------------- */
  function renderRosterBoard() {
    var grid = document.getElementById('rosterGrid');
    if (!grid || !state.data || !state.data.staffShiftBoard) return;

    var roster = state.data.staffShiftBoard.roster.filter(function (r) {
      var statusOk =
        state.rosterStatusFilter === 'ALL' ||
        (state.rosterStatusFilter === 'Active' && r.status === 'Active') ||
        (state.rosterStatusFilter === 'COVERED' && r.status !== 'Active');
      var jobOk =
        state.rosterJobdeskFilter === 'ALL' || r.jobdesk === state.rosterJobdeskFilter;
      return statusOk && jobOk;
    });

    if (!roster.length) {
      grid.innerHTML =
        '<div style="grid-column:1/-1; padding:16px; font-family:var(--font-mono); color:var(--ink-secondary);">No staff slots match this filter pair.</div>';
      return;
    }

    grid.innerHTML = roster
      .map(function (r) {
        var stClass =
          r.status === 'Active'
            ? 'status-active'
            : r.status === 'Off Day'
            ? 'status-off'
            : 'status-inactive';
        var pillClass =
          r.status === 'Active'
            ? 'badge-emerald'
            : r.status === 'Off Day'
            ? 'badge-amber'
            : 'badge-alert';
        var coverLine =
          r.status === 'Active'
            ? 'ON SHIFT &middot; Minor Queue: ' + r.minorIncidentsHandled
            : 'PEER COVERED BY ' + escapeHtml(r.coveredBy);
        return (
          '<div class="flap-card ' + stClass + '">' +
            '<div class="flap-top">' +
              '<span class="flap-id">' + escapeHtml(r.staffId) + '</span>' +
              '<span class="badge ' + pillClass + '">' + escapeHtml(r.status) + '</span>' +
            '</div>' +
            '<div class="flap-job">' + escapeHtml(r.jobdesk) + '</div>' +
            '<div class="flap-win">' + escapeHtml(r.shiftWindow) + '</div>' +
            '<div class="flap-note">' + escapeHtml(r.note || '') + '</div>' +
            '<div class="flap-cover">' + coverLine + '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function initRosterFilters() {
    var statusBtns = Array.prototype.slice.call(document.querySelectorAll('[data-roster-filter]'));
    var jobBtns = Array.prototype.slice.call(document.querySelectorAll('[data-jobdesk-filter]'));

    statusBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.rosterStatusFilter = btn.getAttribute('data-roster-filter');
        statusBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        renderRosterBoard();
      });
    });

    jobBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.rosterJobdeskFilter = btn.getAttribute('data-jobdesk-filter');
        jobBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        renderRosterBoard();
      });
    });

    renderRosterBoard();
  }

  /* --------------------------------------------------------------------------
     6. TELEMETRY CONSOLE TABLES & INCIDENT FILTER
     -------------------------------------------------------------------------- */
  function renderConsoleTables() {
    var stockBody = document.getElementById('tableStockBody');
    if (stockBody && state.data.stockReconciliation) {
      var sKpi = state.data.stockReconciliation.kpis;
      var elVer = document.getElementById('kpiStockVerified');
      var elPhy = document.getElementById('kpiStockPhysical');
      var elFlg = document.getElementById('kpiStockFlags');
      if (elVer) elVer.textContent = sKpi.totalVerifiedOrders.toLocaleString() + ' pcs';
      if (elPhy) elPhy.textContent = sKpi.totalPhysicalCount.toLocaleString() + ' pcs';
      if (elFlg) {
        var flags = sKpi.duplicatesCaught + sKpi.namelessCustomHeld + sKpi.returnRequestsLogged;
        elFlg.textContent =
          flags + ' caught (' + sKpi.duplicatesCaught + ' dup / ' + sKpi.namelessCustomHeld + ' hold / ' + sKpi.returnRequestsLogged + ' ret)';
      }

      stockBody.innerHTML = state.data.stockReconciliation.daily
        .map(function (d) {
          return (
            '<tr>' +
              '<td class="mono"><strong>' + escapeHtml(d.shiftNo) + '</strong></td>' +
              '<td class="mono">' + escapeHtml(d.date) + '</td>' +
              '<td class="mono">' + d.secAQty + '</td>' +
              '<td class="mono">' + d.secBQty + '</td>' +
              '<td class="mono">' + d.duplicatesRemoved + '</td>' +
              '<td class="mono">' + d.namelessHeld + '</td>' +
              '<td class="mono">' + d.returnRequests + '</td>' +
              '<td class="mono"><strong>' + d.verifiedExcelQty + '</strong></td>' +
              '<td class="mono"><strong>' + d.physicalCount + '</strong></td>' +
              '<td><span class="badge badge-emerald">0 VAR</span></td>' +
            '</tr>'
          );
        })
        .join('');
    }

    var dispBody = document.getElementById('tableDispatchBody');
    if (dispBody && state.data.dispatchRetur) {
      var dKpi = state.data.dispatchRetur.kpis;
      var elTot = document.getElementById('kpiDispTotal');
      var elCut = document.getElementById('kpiDispCutoff');
      var elFup = document.getElementById('kpiDispFollow');
      var elRet = document.getElementById('kpiDispRetur');
      if (elTot) elTot.textContent = dKpi.totalManifestParcels + ' parcels';
      if (elCut) elCut.textContent = dKpi.onTimeCutoffPct.toFixed(1) + '% (' + dKpi.onTimeWaves + ')';
      if (elFup) elFup.textContent = dKpi.resolvedViaFollowUp + ' delivered';
      if (elRet) elRet.textContent = dKpi.unknownAddressRetur + ' Unknown / ' + dKpi.vacantHouseRetur + ' Vacant';

      dispBody.innerHTML = state.data.dispatchRetur.daily
        .map(function (d) {
          var cutBadge = d.onTimeCutoffPct === 100 ? 'badge-emerald' : 'badge-amber';
          return (
            '<tr>' +
              '<td class="mono"><strong>' + escapeHtml(d.dayNo) + '</strong></td>' +
              '<td class="mono">' + escapeHtml(d.date) + '</td>' +
              '<td class="mono">' + d.manifestCount + '</td>' +
              '<td class="mono">' + d.physicalBagCount + '</td>' +
              '<td class="mono">' + d.deliveredDirect + '</td>' +
              '<td class="mono">' + d.resolvedViaFollowUp + '</td>' +
              '<td class="mono">' + d.unknownAddressCourier + '</td>' +
              '<td class="mono">' + d.vacantHouseMultiDay + '</td>' +
              '<td><span class="badge ' + cutBadge + '">' + d.onTimeCutoffPct.toFixed(0) + '%</span></td>' +
            '</tr>'
          );
        })
        .join('');
    }

    renderIncidentTable();
  }

  function renderIncidentTable() {
    var incBody = document.getElementById('tableIncidentBody');
    if (!incBody || !state.data.staffShiftBoard) return;

    var rows = state.data.staffShiftBoard.incidents.filter(function (inc) {
      return state.incidentImpactFilter === 'ALL' || inc.impact === state.incidentImpactFilter;
    });

    incBody.innerHTML = rows
      .map(function (inc) {
        var routeCls = inc.impact === 'Major Impact' ? 'badge-amber' : 'badge-cyan';
        return (
          '<tr>' +
            '<td class="mono"><strong>' + escapeHtml(inc.incidentId) + '</strong></td>' +
            '<td class="mono">' + escapeHtml(inc.dateShift) + '</td>' +
            '<td>' + escapeHtml(inc.jobdesk) + '</td>' +
            '<td class="mono">' + escapeHtml(inc.tier) + '</td>' +
            '<td>' + escapeHtml(inc.summary) + '</td>' +
            '<td><span class="badge ' + routeCls + '">' + escapeHtml(inc.routing) + '</span></td>' +
            '<td class="mono"><strong>' + escapeHtml(inc.handler) + '</strong></td>' +
            '<td class="mono"><span class="badge badge-emerald">' + inc.actualMin + 'm / ' + inc.targetSlaMin + 'm</span></td>' +
          '</tr>'
        );
      })
      .join('');
  }

  function initConsoleTabsAndFilters() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.console-tab'));
    var panes = {
      stock: document.getElementById('pane-stock'),
      dispatch: document.getElementById('pane-dispatch'),
      shift: document.getElementById('pane-shift')
    };

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-tab');
        state.activeTab = key;
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        Object.keys(panes).forEach(function (k) {
          if (panes[k]) panes[k].classList.toggle('is-active', k === key);
        });
        renderAllCharts();
      });
    });

    var incBtns = Array.prototype.slice.call(document.querySelectorAll('[data-inc-filter]'));
    incBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.incidentImpactFilter = btn.getAttribute('data-inc-filter');
        incBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        renderIncidentTable();
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. CHART.JS TELEMETRY WITH MORTALITY-INSPIRED COMPARISON TOOLTIPS
     -------------------------------------------------------------------------- */
  function baseTooltipConfig(pal, extraCallbacks) {
    return {
      backgroundColor: pal.tooltipBg,
      borderColor: pal.tooltipBorder,
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
      caretSize: 6,
      titleColor: pal.tooltipTitle,
      bodyColor: pal.tooltipBody,
      footerColor: pal.tooltipFooter,
      titleFont: { family: 'JetBrains Mono', size: 11.5, weight: '700' },
      bodyFont: { family: 'JetBrains Mono', size: 11 },
      footerFont: { family: 'JetBrains Mono', size: 10.5, weight: '600' },
      titleMarginBottom: 7,
      bodySpacing: 5,
      footerMarginTop: 9,
      boxPadding: 5,
      usePointStyle: true,
      boxWidth: 8,
      boxHeight: 8,
      callbacks: extraCallbacks || {}
    };
  }

  function destroyChart(key) {
    if (state.charts[key]) {
      state.charts[key].destroy();
      state.charts[key] = null;
    }
  }

  function renderAllCharts() {
    if (typeof window.Chart === 'undefined') return;
    var pal = chartPalette();
    window.Chart.defaults.font.family = "'JetBrains Mono', ui-monospace, monospace";
    window.Chart.defaults.color = pal.text;
    window.Chart.defaults.animation = prefersReducedMotion() ? false : { duration: 420 };

    // Chart 1A: 14-Shift Stock Reconciliation
    var ctxStock = document.getElementById('chartStockMain');
    if (ctxStock && state.data.stockReconciliation) {
      destroyChart('stockMain');
      var sDaily = state.data.stockReconciliation.daily;
      state.charts.stockMain = new window.Chart(ctxStock, {
        type: 'bar',
        data: {
          labels: sDaily.map(function (d) { return d.label; }),
          datasets: [
            {
              label: 'CDR-SEC-A Qty',
              data: sDaily.map(function (d) { return d.secAQty; }),
              backgroundColor: pal.cyanSoft,
              stack: 'orders',
              borderRadius: 2
            },
            {
              label: 'CDR-SEC-B Qty',
              data: sDaily.map(function (d) { return d.secBQty; }),
              backgroundColor: pal.amberSoft,
              stack: 'orders',
              borderRadius: 2
            },
            {
              type: 'line',
              label: 'Physical Stock Count',
              data: sDaily.map(function (d) { return d.physicalCount; }),
              borderColor: pal.emerald,
              backgroundColor: pal.emerald,
              borderWidth: 2.3,
              pointRadius: 3.2,
              pointHoverRadius: 5,
              tension: 0.18
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { labels: { color: pal.text, font: { family: 'JetBrains Mono', size: 11 } } },
            tooltip: baseTooltipConfig(pal, {
              title: function (items) {
                var row = sDaily[items[0].dataIndex];
                return row.shiftNo + ' · ' + row.date;
              },
              footer: function (items) {
                var row = sDaily[items[0].dataIndex];
                var flags = row.duplicatesRemoved + row.namelessHeld + row.returnRequests;
                return 'Excel ' + row.verifiedExcelQty + ' == Physical ' + row.physicalCount + ' (0 Var | ' + flags + ' flags caught)';
              }
            })
          },
          scales: {
            x: { stacked: true, ticks: { color: pal.text, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: pal.grid } },
            y: { stacked: true, beginAtZero: true, ticks: { color: pal.text, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: pal.grid } }
          }
        }
      });
    }

    // Chart 1B: Pre-Close Exceptions Caught
    var ctxExc = document.getElementById('chartStockExceptions');
    if (ctxExc && state.data.stockReconciliation) {
      destroyChart('stockExc');
      var sk = state.data.stockReconciliation.kpis;
      var totalEx = sk.duplicatesCaught + sk.namelessCustomHeld + sk.returnRequestsLogged;
      state.charts.stockExc = new window.Chart(ctxExc, {
        type: 'bar',
        data: {
          labels: ['Chat Duplicates', 'Nameless Custom Held', 'Return Requests'],
          datasets: [
            {
              label: 'Exceptions Caught Pre-Close',
              data: [sk.duplicatesCaught, sk.namelessCustomHeld, sk.returnRequestsLogged],
              backgroundColor: [pal.amberSoft, pal.cyanSoft, pal.emeraldSoft],
              borderColor: [pal.amber, pal.cyan, pal.emerald],
              borderWidth: 1.5,
              borderRadius: 4
            }
          ]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: baseTooltipConfig(pal, {
              footer: function (items) {
                var val = items[0].parsed.x;
                var pct = ((val / totalEx) * 100).toFixed(1);
                return pct + '% of ' + totalEx + ' pre-close flags caught';
              }
            })
          },
          scales: {
            x: { beginAtZero: true, ticks: { color: pal.text, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: pal.grid } },
            y: { ticks: { color: pal.text, font: { family: 'JetBrains Mono', size: 11 } }, grid: { display: false } }
          }
        }
      });
    }

    // Chart 2A: 14-Day Dispatch Outcomes & Cutoff %
    var ctxDisp = document.getElementById('chartDispatchMain');
    if (ctxDisp && state.data.dispatchRetur) {
      destroyChart('dispMain');
      var dDaily = state.data.dispatchRetur.daily;
      state.charts.dispMain = new window.Chart(ctxDisp, {
        type: 'bar',
        data: {
          labels: dDaily.map(function (d) { return d.label; }),
          datasets: [
            {
              label: 'Delivered Direct',
              data: dDaily.map(function (d) { return d.deliveredDirect; }),
              backgroundColor: pal.emeraldSoft,
              stack: 'parcels'
            },
            {
              label: 'Resolved via Follow-Up',
              data: dDaily.map(function (d) { return d.resolvedViaFollowUp; }),
              backgroundColor: pal.cyanSoft,
              stack: 'parcels'
            },
            {
              label: 'Unknown Addr (Courier)',
              data: dDaily.map(function (d) { return d.unknownAddressCourier; }),
              backgroundColor: pal.amberSoft,
              stack: 'parcels'
            },
            {
              label: 'Vacant House (Multi-Day)',
              data: dDaily.map(function (d) { return d.vacantHouseMultiDay; }),
              backgroundColor: pal.alertSoft,
              stack: 'parcels'
            },
            {
              type: 'line',
              label: 'On-Time Cutoff %',
              data: dDaily.map(function (d) { return d.onTimeCutoffPct; }),
              yAxisID: 'yPct',
              borderColor: pal.amber,
              backgroundColor: pal.amber,
              borderWidth: 2.1,
              pointRadius: 3
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { labels: { color: pal.text, font: { family: 'JetBrains Mono', size: 10 } } },
            tooltip: baseTooltipConfig(pal, {
              title: function (items) {
                var row = dDaily[items[0].dataIndex];
                return row.dayNo + ' · ' + row.date;
              },
              footer: function (items) {
                var row = dDaily[items[0].dataIndex];
                return 'Bag Match: ' + row.manifestCount + '/' + row.physicalBagCount + ' | Delivery: ' + row.deliverySuccessPct.toFixed(1) + '%';
              }
            })
          },
          scales: {
            x: { stacked: true, ticks: { color: pal.text, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: pal.grid } },
            y: { stacked: true, beginAtZero: true, ticks: { color: pal.text, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: pal.grid } },
            yPct: {
              position: 'right',
              min: 0,
              max: 110,
              ticks: {
                color: pal.amber,
                font: { family: 'JetBrains Mono', size: 10 },
                callback: function (v) { return v <= 100 ? v + '%' : ''; }
              },
              grid: { drawOnChartArea: false }
            }
          }
        }
      });
    }

    // Chart 2B: Follow-Up Saves vs Separated Retur Root Causes
    var ctxRet = document.getElementById('chartReturCauses');
    if (ctxRet && state.data.dispatchRetur) {
      destroyChart('returCauses');
      var dk = state.data.dispatchRetur.kpis;
      var totExc = dk.resolvedViaFollowUp + dk.unknownAddressRetur + dk.vacantHouseRetur;
      state.charts.returCauses = new window.Chart(ctxRet, {
        type: 'bar',
        data: {
          labels: ['Resolved via Follow-Up', 'Unknown Addr (Courier)', 'Vacant House (Multi-Day)'],
          datasets: [
            {
              label: '14-Day Exception Parcels',
              data: [dk.resolvedViaFollowUp, dk.unknownAddressRetur, dk.vacantHouseRetur],
              backgroundColor: [pal.cyanSoft, pal.amberSoft, pal.alertSoft],
              borderColor: [pal.cyan, pal.amber, pal.alert],
              borderWidth: 1.5,
              borderRadius: 4
            }
          ]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: baseTooltipConfig(pal, {
              footer: function (items) {
                var val = items[0].parsed.x;
                return ((val / totExc) * 100).toFixed(1) + '% of ' + totExc + ' route exception parcels';
              }
            })
          },
          scales: {
            x: { beginAtZero: true, ticks: { color: pal.text, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: pal.grid } },
            y: { ticks: { color: pal.text, font: { family: 'JetBrains Mono', size: 10.5 } }, grid: { display: false } }
          }
        }
      });
    }

    // Chart 3: Jobdesk Active vs Peer-Covered Capacity
    var ctxShift = document.getElementById('chartShiftCapacity');
    if (ctxShift && state.data.staffShiftBoard) {
      destroyChart('shiftCap');
      var roll = state.data.staffShiftBoard.jobdeskRollup;
      state.charts.shiftCap = new window.Chart(ctxShift, {
        type: 'bar',
        data: {
          labels: roll.map(function (r) { return r.jobdesk.replace(' & ', ' / '); }),
          datasets: [
            {
              label: 'Direct Active Staff',
              data: roll.map(function (r) { return r.active; }),
              backgroundColor: pal.emeraldSoft,
              stack: 'cap',
              borderRadius: 3
            },
            {
              label: 'Peer-Covered (Off Day / Inactive)',
              data: roll.map(function (r) { return r.peerCovered; }),
              backgroundColor: pal.cyanSoft,
              stack: 'cap',
              borderRadius: 3
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { labels: { color: pal.text, font: { family: 'JetBrains Mono', size: 11 } } },
            tooltip: baseTooltipConfig(pal, {
              footer: function (items) {
                var row = roll[items[0].dataIndex];
                return 'Effective Coverage: ' + (row.active + row.peerCovered) + ' / ' + row.totalStaff + ' (' + row.coveragePct.toFixed(0) + '%)';
              }
            })
          },
          scales: {
            x: { stacked: true, ticks: { color: pal.text, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: pal.grid } },
            y: { stacked: true, beginAtZero: true, max: 5, ticks: { stepSize: 1, color: pal.text, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: pal.grid } }
          }
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     8. HYDRATE FROM READ-ONLY data/ops-data.json WITH EMBEDDED FALLBACK
     -------------------------------------------------------------------------- */
  function hydrate(data) {
    state.data = data || FALLBACK_DATA;
    renderBottlenecks();
    renderRosterBoard();
    renderConsoleTables();
    renderAllCharts();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTopBar();
    initScrollSpy();
    initWorkflowDiagram();
    initBottleneckToggle();
    initRosterFilters();
    initConsoleTabsAndFilters();
    hydrate(FALLBACK_DATA);

    fetch('data/ops-data.json')
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (fresh) {
        hydrate(fresh);
      })
      .catch(function () {
        /* Local file:// fallback already hydrated */
      });
  });
})();
