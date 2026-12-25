// Reading guides of the echo probe trainer (PRD F1), one per view. A string is shown in both languages,
// a pair is [English, Indonesian]. Every table of normal values or grades names its guideline in `ref`.
// Numbers were read from the documents in ECHO_REFS. Not yet reviewed by a cardiologist.
const ECHO_REFS = {
  chamber: ['Lang RM et al. Chamber quantification (ASE/EACVI). Eur Heart J Cardiovasc Imaging 2015;16:233-270', 'https://orbi.uliege.be/bitstream/2268/181887/1/eur%20hj%20ci%202015%2016%20233%20lang%20badano.pdf'],
  right: ['Mukherjee M, Rudski LG et al. Right heart in adults (ASE). J Am Soc Echocardiogr 2025;38(3)', 'https://www.asecho.org/wp-content/uploads/2025/03/PIIS0894731725000379.pdf'],
  diastolic: ['Nagueh SF et al. LV diastolic function (ASE). J Am Soc Echocardiogr 2025;38(7)', 'https://www.asecho.org/wp-content/uploads/2025/07/Left-Ventricular-Diastolic-Function.pdf'],
  as: ['Baumgartner H et al. Aortic stenosis focused update (EACVI/ASE). J Am Soc Echocardiogr 2017;30:372-392', 'https://www.asecho.org/wp-content/uploads/2017/04/2017ValveStenosisGuideline.pdf'],
  regurg: ['Zoghbi WA et al. Native valve regurgitation (ASE). J Am Soc Echocardiogr 2017;30:303-371', 'https://www.asecho.org/wp-content/uploads/2017/04/2017VavularRegurgitationGuideline.pdf'],
  ms: ['ACC/AHA Valvular Heart Disease Guideline, 2020 (summary by ACC). Used because ASE refers to ACC/AHA for mitral stenosis values', 'https://acc.org/Latest-in-Cardiology/ten-points-to-remember/2020/12/16/22/00/2020-ACC-AHA-VHD-GL-Pt-2-GL-VHD'],
  aorta: ['Goldstein SA et al. Diseases of the thoracic aorta (ASE/EACVI). J Am Soc Echocardiogr 2015;28:119-182', 'https://asecho.org/wp-content/uploads/2015/01/2015_Thoracic-Aorta.pdf'],
  peri: ['Klein AL et al. Imaging of pericardial disease (ASE). J Am Soc Echocardiogr 2013;26:965-1012', 'https://www.asecho.org/wp-content/uploads/2025/04/2013_Multimodality-CV-Imaging-for-Pericardial-Disease.pdf'],
  tte: ['Mitchell C et al. Performing a comprehensive TTE in adults (ASE). J Am Soc Echocardiogr 2019;32:1-64', 'https://www.asecho.org/wp-content/uploads/2019/01/2019_Comprehensive-TTE.pdf'],
};

const ECHO_GUIDES = (() => {
  const GRADES = [['Normal', 'Normal'], ['Mild', 'Ringan'], ['Moderate', 'Sedang'], ['Severe', 'Berat']];
  const SEVERITY = [['Mild', 'Ringan'], ['Moderate', 'Sedang'], ['Severe', 'Berat']];
  const graded = (title, ref, rows, note) => ({ title, ref, note, head: [['Measure', 'Ukuran'], ...GRADES], rows });
  const bySex = (title, ref, rows, note) => ({ title, ref, note, head: [['Measure', 'Ukuran'], ['Men', 'Pria'], ['Women', 'Wanita']], rows });
  const severity = (title, ref, rows, note) => ({ title, ref, note, head: [['Measure', 'Ukuran'], ...SEVERITY], rows });

  const lvLinear = bySex(['LV size and wall thickness: normal ranges', 'Ukuran LV dan tebal dinding: rentang normal'], 'chamber', [
    ['LVIDd (mm)', '42.0-58.4', '37.8-52.2'], ['LVIDs (mm)', '25.0-39.8', '21.6-34.8'],
    [['Septum, diastole (cm)', 'Septum, diastol (cm)'], '0.6-1.0', '0.6-0.9'], [['Posterior wall, diastole (cm)', 'Dinding posterior, diastol (cm)'], '0.6-1.0', '0.6-0.9'],
    ['Relative wall thickness', '0.24-0.42', '0.22-0.42'], ['LV mass/BSA, linear (g/m²)', '49-115', '43-95'],
  ]);
  const root = bySex(['Aortic root: mean ± SD (cm)', 'Akar aorta: rerata ± SD (cm)'], 'chamber', [
    ['Annulus', '2.6 ± 0.3', '2.3 ± 0.2'], ['Sinuses of Valsalva', '3.4 ± 0.3', '3.0 ± 0.3'],
    ['Sinotubular junction', '2.9 ± 0.3', '2.6 ± 0.3'], ['Proximal ascending aorta', '3.0 ± 0.4', '2.7 ± 0.4'],
  ], ['Size depends on age and body size; judge dilatation against these too.', 'Ukuran bergantung pada usia dan ukuran tubuh; nilai dilatasi dengan memperhitungkan keduanya.']);
  const ar = severity(['Chronic aortic regurgitation', 'Regurgitasi aorta kronik'], 'regurg', [
    ['Vena contracta (cm)', '<0.3', '0.3-0.6', '>0.6'], [['Jet width/LVOT (%), central jet', 'Lebar jet/LVOT (%), jet sentral'], '<25', '25-64', '≥65'],
    ['Pressure half-time (ms)', '>500', '500-200', '<200'], ['Regurgitant volume (mL)', '<30', '30-59', '≥60'],
    ['Regurgitant fraction (%)', '<30', '30-49', '≥50'], ['EROA (cm²)', '<0.10', '0.10-0.29', '≥0.30'],
  ], ['No single number decides; integrate all signs.', 'Tidak ada satu angka penentu; gabungkan semua tanda.']);
  const mr = severity(['Chronic mitral regurgitation', 'Regurgitasi mitral kronik'], 'regurg', [
    ['Vena contracta (cm)', '<0.3', ['Intermediate', 'Di antaranya'], ['≥0.7 (>0.8 biplane)', '≥0.7 (>0.8 biplane)']],
    ['EROA, PISA (cm²)', '<0.20', '0.20-0.39', '≥0.40'], ['Regurgitant volume (mL)', '<30', '30-59', '≥60'], ['Regurgitant fraction (%)', '<30', '30-49', '≥50'],
  ], ['Colour jet with Nyquist limit 50-70 cm/s. In secondary MR, severe EROA may be lower.', 'Jet warna dengan batas Nyquist 50-70 cm/s. Pada MR sekunder, EROA berat bisa lebih kecil.']);
  const as = graded(['Aortic stenosis', 'Stenosis aorta'], 'as', [
    ['Peak velocity (m/s)', ['≤2.5 (sclerosis)', '≤2.5 (sklerosis)'], '2.6-2.9', '3.0-4.0', '≥4.0'], ['Mean gradient (mmHg)', '-', '<20', '20-40', '≥40'],
    ['AVA (cm²)', '-', '>1.5', '1.0-1.5', '<1.0'], ['Indexed AVA (cm²/m²)', '-', '>0.85', '0.60-0.85', '<0.6'], ['Velocity ratio', '-', '>0.50', '0.25-0.50', '<0.25'],
  ], ['Low flow (stroke volume index <35 mL/m²) can hide severe AS behind a low velocity and gradient.', 'Aliran rendah (indeks volume sekuncup <35 mL/m²) bisa menyembunyikan AS berat di balik kecepatan dan gradien rendah.']);
  const effusion = severity(['Pericardial effusion size (echo-free space at end-diastole)', 'Besar efusi perikardium (ruang bebas echo pada akhir diastol)'], 'peri', [
    [['Depth (mm)', 'Kedalaman (mm)'], '<10', '10-20', '>20'],
  ], ['A trivial effusion is seen only in systole.', 'Efusi minimal (trivial) hanya terlihat saat sistol.']);

  return {
    PLAX: {
      probe: ['Left of the sternum, 3rd-4th intercostal space, patient in left lateral decubitus. Index marker toward the right shoulder.', 'Kiri sternum, sela iga 3-4, pasien miring ke kiri. Penanda probe mengarah ke bahu kanan.'],
      see: ['RV outflow in front, septum, LV cavity, inferolateral wall, mitral leaflets and chordae, aortic valve and root, LA, descending aorta behind the LA.', 'Jalan keluar RV di depan, septum, rongga LV, dinding inferolateral, daun dan korda mitral, katup dan akar aorta, LA, aorta desendens di belakang LA.'],
      measure: [
        ['LV diameters and wall thickness: perpendicular to the LV long axis, at or just below the mitral leaflet tips; end-diastole for LVIDd and walls, end-systole for LVIDs.', 'Diameter dan tebal dinding LV: tegak lurus sumbu panjang LV, setinggi atau sedikit di bawah ujung daun mitral; akhir diastol untuk LVIDd dan dinding, akhir sistol untuk LVIDs.'],
        ['Aortic annulus at mid-systole, inner edge to inner edge. Sinuses, sinotubular junction and ascending aorta at end-diastole, leading edge to leading edge.', 'Anulus aorta pada mid-sistol, tepi dalam ke tepi dalam. Sinus, sambungan sinotubular, dan aorta asendens pada akhir diastol, tepi depan ke tepi depan.'],
        ['Colour Doppler on the aortic and mitral valves; vena contracta is the narrowest neck of the jet.', 'Color Doppler pada katup aorta dan mitral; vena contracta adalah leher jet yang paling sempit.'],
      ],
      tables: [lvLinear, root, ar, mr],
      pitfalls: [
        ['An oblique cut through the LV overestimates diameters and wall thickness.', 'Potongan LV yang miring membuat diameter dan tebal dinding terukur terlalu besar.'],
        ['A septal band or RV trabecula included in the septum falsely suggests hypertrophy.', 'Pita septal atau trabekula RV yang ikut terukur membuat septum tampak hipertrofi.'],
        ['Fluid in front of the descending aorta is pericardial; behind it is pleural.', 'Cairan di depan aorta desendens berasal dari perikardium; di belakangnya dari pleura.'],
      ],
    },
    'PSAX (katup aorta)': {
      probe: ['From PLAX, rotate clockwise until the index marker points to the left shoulder, then tilt to the great vessels.', 'Dari PLAX, putar searah jarum jam sampai penanda mengarah ke bahu kiri, lalu arahkan ke pembuluh besar.'],
      see: ['Aortic valve with three cusps in the centre, RA, interatrial septum, tricuspid valve, RV outflow tract, pulmonic valve, pulmonary artery, LA.', 'Katup aorta tiga daun di tengah, RA, septum interatrium, katup trikuspid, RVOT, katup pulmonal, arteri pulmonalis, LA.'],
      measure: [
        ['Count the cusps and commissures in systole; note calcium and restriction.', 'Hitung daun dan komisura saat sistol; catat kalsium dan keterbatasan gerak.'],
        ['RVOT proximal and distal diameters and main PA diameter at end-diastole.', 'Diameter RVOT proksimal dan distal serta diameter PA utama pada akhir diastol.'],
        ['Continuous-wave Doppler across the tricuspid valve for TR velocity; through the RVOT for acceleration time.', 'Continuous-wave Doppler melalui katup trikuspid untuk kecepatan TR; melalui RVOT untuk acceleration time.'],
      ],
      tables: [
        graded(['Right ventricular outflow, pulmonary artery and pressure', 'RVOT, arteri pulmonalis, dan tekanan'], 'right', [
          ['RVOT proximal (cm)', '<3.4', '3.4-3.8', '>3.8-4.1', '>4.1'], ['RVOT distal (cm)', '<2.9', '2.9-3.0', '>3.0-3.3', '>3.3'],
          ['Pulmonary artery (cm)', '<2.5', '2.5-3.0', '>3.0-3.5', '>3.5'], ['TR peak velocity (m/s)', '<2.8', '2.8-3.1', '3.2-3.5', '≥3.6'],
          ['RVSP (mmHg)', '≤34', '35-49', '50-69', '≥70'], ['RVOT acceleration time (ms)', '>105', '80-105', '60-<80', '≤60'],
        ]),
      ],
      pitfalls: [
        ['A bicuspid valve with a raphe can look tricuspid when closed: judge the opening in systole.', 'Katup bikuspid dengan raphe bisa tampak trikuspid saat menutup: nilai bukaannya saat sistol.'],
        ['An off-axis (oval) cut distorts cusp shape and vessel diameters.', 'Potongan yang tidak tegak lurus (lonjong) mengubah bentuk daun dan diameter pembuluh.'],
        ['A poorly aligned or incomplete TR envelope underestimates pressure.', 'Sinyal TR yang tidak sejajar atau tidak utuh membuat tekanan terlalu rendah.'],
      ],
    },
    'PSAX (papilaris)': {
      probe: ['Same window and marker as PSAX aortic valve; tilt or slide toward the apex until both papillary muscles appear.', 'Jendela dan arah penanda sama dengan PSAX katup aorta; miringkan atau geser ke arah apeks sampai kedua otot papilaris tampak.'],
      see: ['Round LV with anterolateral and posteromedial papillary muscles, the six mid segments, septum, crescent-shaped RV, pericardium.', 'LV bulat dengan otot papilaris anterolateral dan posteromedial, enam segmen mid, septum, RV berbentuk sabit, perikardium.'],
      measure: [
        ['Grade each segment by systolic thickening: normal, hypokinetic, akinetic or dyskinetic. All three coronary territories are seen here.', 'Nilai tiap segmen dari penebalan saat sistol: normal, hipokinetik, akinetik, atau diskinetik. Ketiga wilayah koroner terlihat di sini.'],
        ['Look at septal shape: flattening in diastole suggests RV volume load, in systole RV pressure load.', 'Perhatikan bentuk septum: mendatar saat diastol menandakan beban volume RV, saat sistol beban tekanan RV.'],
        ['Measure the deepest echo-free space around the heart at end-diastole.', 'Ukur ruang bebas echo terdalam di sekitar jantung pada akhir diastol.'],
      ],
      tables: [effusion],
      pitfalls: [
        ['Wall motion judged by movement alone is misleading; a tethered segment moves without thickening.', 'Menilai gerak dinding hanya dari perpindahan bisa menipu; segmen yang tertarik bergerak tanpa menebal.'],
        ['An oblique cut makes the LV oval and can mimic septal flattening.', 'Potongan miring membuat LV lonjong dan bisa menyerupai septum yang mendatar.'],
      ],
    },
    A4C: {
      probe: ['At the apex, patient in left lateral decubitus. Index marker at about 4-5 o\'clock.', 'Di apeks, pasien miring ke kiri. Penanda probe pada arah jam 4-5.'],
      see: ['LV, RV, LA, RA, mitral and tricuspid valves (tricuspid sits slightly more apical), interventricular and interatrial septa, lateral wall.', 'LV, RV, LA, RA, katup mitral dan trikuspid (trikuspid sedikit lebih ke apeks), septum interventrikel dan interatrium, dinding lateral.'],
      measure: [
        ['LV volumes and EF by biplane disks (with A2C): trace end-diastole and end-systole, papillary muscles belong to the cavity.', 'Volume dan EF LV dengan metode biplane disk (bersama A2C): trace pada akhir diastol dan akhir sistol, otot papilaris masuk rongga.'],
        ['LA volume at end-systole, biplane, without the pulmonary veins and appendage.', 'Volume LA pada akhir sistol, biplane, tanpa vena pulmonalis dan apendiks.'],
        ['Diastolic function: mitral E and A (PW at leaflet tips), septal and lateral e′ (tissue Doppler), TR velocity.', 'Fungsi diastolik: E dan A mitral (PW di ujung daun), e′ septal dan lateral (tissue Doppler), kecepatan TR.'],
        ['RV-focused view for RV diameters, FAC, TAPSE (M-mode at the lateral annulus) and tissue Doppler S′.', 'RV-focused view untuk diameter RV, FAC, TAPSE (M-mode di anulus lateral), dan S′ tissue Doppler.'],
        ['Mitral stenosis: planimetry is done in short axis; pressure half-time from the CW mitral inflow here.', 'Stenosis mitral: planimetri dikerjakan pada short axis; pressure half-time dari aliran mitral CW pada view ini.'],
      ],
      tables: [
        bySex(['LV volumes (biplane): normal ranges', 'Volume LV (biplane): rentang normal'], 'chamber', [
          ['EDV (mL)', '62-150', '46-106'], ['ESV (mL)', '21-61', '14-42'], ['EDV/BSA (mL/m²)', '34-74', '29-61'], ['ESV/BSA (mL/m²)', '11-31', '8-24'],
        ]),
        graded(['LV ejection fraction and LA volume', 'Fraksi ejeksi LV dan volume LA'], 'chamber', [
          [['EF men (%)', 'EF pria (%)'], '52-72', '41-51', '30-40', '<30'], [['EF women (%)', 'EF wanita (%)'], '54-74', '41-53', '30-40', '<30'],
          ['LA volume/BSA (mL/m²)', '16-34', '35-41', '42-48', '>48'],
        ]),
        {
          title: ['LV diastolic function, sinus rhythm', 'Fungsi diastolik LV, irama sinus'], ref: 'diastolic',
          note: ['Not for atrial fibrillation, mitral stenosis, severe primary MR, moderate or severe annular calcification, pericardial constriction, heart transplant, LVAD or non-cardiac pulmonary hypertension.',
            'Tidak untuk fibrilasi atrium, stenosis mitral, MR primer berat, kalsifikasi anulus sedang-berat, konstriksi perikardium, transplantasi jantung, LVAD, atau hipertensi pulmonal non-kardiak.'],
          head: [['Step', 'Langkah'], ['Finding', 'Temuan']],
          rows: [
            [['1. Reduced e′', '1. e′ menurun'], ['septal ≤6, lateral ≤7 or average ≤6.5 cm/s', 'septal ≤6, lateral ≤7, atau rerata ≤6,5 cm/s']],
            [['2. Raised E/e′', '2. E/e′ meningkat'], ['septal ≥15, lateral ≥13 or average ≥14', 'septal ≥15, lateral ≥13, atau rerata ≥14']],
            [['3. Raised TR velocity', '3. Kecepatan TR meningkat'], ['≥2.8 m/s or PASP ≥35 mmHg', '≥2,8 m/s atau PASP ≥35 mmHg']],
            [['All normal', 'Semua normal'], ['Normal diastolic function', 'Fungsi diastolik normal']],
            [['Only e′ reduced and E/A ≤0.8', 'Hanya e′ menurun dan E/A ≤0,8'], ['Grade 1, normal LA pressure', 'Derajat 1, tekanan LA normal']],
            [['Mixed findings', 'Temuan campuran'], ['Check PV S/D ≤0.67, LA reservoir strain ≤18% or LAVi >34 mL/m² (or IVRT ≤70 ms): one or more means raised LA pressure', 'Periksa PV S/D ≤0,67, strain reservoir LA ≤18%, atau LAVi >34 mL/m² (atau IVRT ≤70 ms): satu atau lebih berarti tekanan LA meningkat']],
            [['All three, or raised LA pressure', 'Ketiganya, atau tekanan LA meningkat'], ['E/A <2: grade 2. E/A ≥2: grade 3', 'E/A <2: derajat 2. E/A ≥2: derajat 3']],
          ],
        },
        graded(['Right heart size and function', 'Ukuran dan fungsi jantung kanan'], 'right', [
          ['RV basal diameter (cm)', '<4.1', '4.1-4.4', '>4.4-4.9', '>4.9'], ['RV mid diameter (cm)', '<3.5', '3.5-3.8', '>3.8-4.2', '>4.2'],
          ['TAPSE (cm)', '>1.7', '1.3-1.7', '>1.0-1.3', '≤1.0'], ['S′ (cm/s)', '>9.5', '7.2-9.5', '>5.0-7.2', '≤5.0'], ['FAC (%)', '>35', '>29-35', '>22-29', '≤22'],
          ['RA area (cm²)', '<19', '19-22', '>22-24', '>24'],
        ]),
        severity(['Chronic tricuspid regurgitation', 'Regurgitasi trikuspid kronik'], 'regurg', [
          ['Vena contracta (cm)', '<0.3', '0.3-0.69', '≥0.7'], ['PISA radius (cm)', '≤0.5', '0.6-0.9', '>0.9'], ['EROA (cm²)', '<0.20', '0.20-0.39', '≥0.40'], ['Regurgitant volume (mL)', '<30', '30-44', '≥45'],
        ]),
        mr,
        {
          title: ['Severe rheumatic mitral stenosis', 'Stenosis mitral rematik berat'], ref: 'ms', head: [['Measure', 'Ukuran'], ['Severe', 'Berat']],
          rows: [['MVA (cm²)', '≤1.5'], ['Pressure half-time (ms)', '≥150']],
          note: ['The source states these for stage D (symptomatic); the mean gradient is typically >5-10 mmHg and depends on heart rate.', 'Sumber menyebut angka ini untuk stadium D (bergejala); gradien rerata umumnya >5-10 mmHg dan bergantung pada laju jantung.'],
        },
      ],
      pitfalls: [
        ['A foreshortened apex underestimates volumes and misses apical wall motion abnormality. Move one space down or lateral until the LV is longest.', 'Apeks yang terpotong (foreshortening) membuat volume terlalu kecil dan kelainan gerak apeks terlewat. Turunkan satu sela iga atau geser ke lateral sampai LV paling panjang.'],
        ['TAPSE measures only annular motion; after cardiac surgery or with a tethered apex it can mislead.', 'TAPSE hanya mengukur gerak anulus; setelah bedah jantung atau bila apeks tertarik bisa menyesatkan.'],
        ['Echo dropout in the mid interatrial septum is not an atrial septal defect; check from the subcostal view.', 'Hilangnya sinyal di tengah septum interatrium belum tentu ASD; periksa dari view subkostal.'],
      ],
    },
    A2C: {
      probe: ['At the apex, from A4C rotate counterclockwise about 60° until the right heart disappears.', 'Di apeks, dari A4C putar berlawanan jarum jam sekitar 60° sampai jantung kanan hilang.'],
      see: ['LV with inferior wall (left of screen) and anterior wall (right), mitral valve, LA, sometimes the LA appendage and coronary sinus.', 'LV dengan dinding inferior (kiri layar) dan anterior (kanan), katup mitral, LA, kadang apendiks LA dan sinus koronarius.'],
      measure: [
        ['Second plane of biplane LV volumes, EF and LA volume: use the same frames and borders as in A4C.', 'Bidang kedua untuk volume LV, EF, dan volume LA biplane: pakai frame dan batas yang sama seperti A4C.'],
        ['Wall motion of the inferior (usually RCA) and anterior (usually LAD) walls.', 'Gerak dinding inferior (umumnya RCA) dan anterior (umumnya LAD).'],
      ],
      tables: [
        bySex(['LV volumes and EF (biplane): normal ranges', 'Volume dan EF LV (biplane): rentang normal'], 'chamber', [
          ['EDV (mL)', '62-150', '46-106'], ['ESV (mL)', '21-61', '14-42'], ['EF (%)', '52-72', '54-74'],
        ]),
      ],
      pitfalls: [
        ['If any RV is visible you are between A4C and A2C.', 'Bila RV masih terlihat, posisi Anda masih di antara A4C dan A2C.'],
        ['A long-axis length much shorter than in A4C means foreshortening in one of the two views.', 'Panjang LV yang jauh lebih pendek daripada di A4C berarti salah satu view terpotong.'],
      ],
    },
    A3C: {
      probe: ['At the apex, from A2C rotate counterclockwise about 60° more until the aortic valve and root open up.', 'Di apeks, dari A2C putar lagi berlawanan jarum jam sekitar 60° sampai katup dan akar aorta terbuka.'],
      see: ['LV with anteroseptal and inferolateral walls, mitral valve, LA, LV outflow tract, aortic valve and proximal aorta.', 'LV dengan dinding anteroseptal dan inferolateral, katup mitral, LA, LVOT, katup aorta, dan aorta proksimal.'],
      measure: [
        ['AS: CW Doppler through the aortic valve (also from apical five-chamber and other windows; keep the highest), PW in the LVOT just below the valve for VTI. LVOT diameter is measured in PLAX.', 'AS: CW Doppler melalui katup aorta (juga dari apikal lima ruang dan jendela lain; ambil yang tertinggi), PW di LVOT tepat di bawah katup untuk VTI. Diameter LVOT diukur di PLAX.'],
        ['AR: pressure half-time from the CW envelope.', 'AR: pressure half-time dari kurva CW.'],
      ],
      tables: [as, ar],
      pitfalls: [
        ['A Doppler beam not parallel to the jet underestimates velocity and gradient.', 'Berkas Doppler yang tidak sejajar jet membuat kecepatan dan gradien terlalu rendah.'],
        ['Do not mistake a mitral regurgitation signal for the aortic jet: MR is longer and starts earlier.', 'Jangan keliru sinyal MR sebagai jet aorta: MR lebih panjang dan mulai lebih awal.'],
        ['A small error in LVOT diameter is squared in the valve area.', 'Kesalahan kecil diameter LVOT menjadi kuadrat pada luas katup.'],
      ],
    },
    'Subcostal IVC': {
      probe: ['From the subcostal 4-chamber view, keep the RA in the middle of the sector and rotate about 90 degrees (a little more in this model) counter-clockwise until the index marker points to the patient\'s head.', 'Dari subcostal 4C, pertahankan RA di tengah sektor lalu putar sekitar 90 derajat (sedikit lebih pada model ini) berlawanan arah jarum jam sampai penanda mengarah ke kepala pasien.'],
      see: ['Liver near the probe, the IVC running along its length into the RA, and a hepatic vein joining it just before the RA.', 'Hati dekat probe, IVC memanjang menuju RA, dan vena hepatika yang bermuara tepat sebelum RA.'],
      measure: [
        ['Diameter at end-expiration, 0.5-3.0 cm from the RA junction, at right angles to the long axis of the vein.', 'Diameter pada akhir ekspirasi, 0,5-3,0 cm dari muara RA, tegak lurus sumbu panjang vena.'],
        ['Collapse with a sniff (quiet breathing if a sniff is not possible): (largest - smallest) / largest. M-mode helps.', 'Kolaps saat sniff (napas biasa bila tidak bisa sniff): (terbesar - terkecil) / terbesar. M-mode membantu.'],
      ],
      tables: [{ title: ['Estimated right atrial pressure', 'Perkiraan tekanan atrium kanan'], ref: 'right',
        note: ['Not valid for this purpose during positive-pressure ventilation. A dilated IVC can be normal in young healthy adults and athletes.', 'Tidak dapat dipakai untuk ini pada ventilasi tekanan positif. IVC lebar bisa normal pada dewasa muda sehat dan atlet.'],
        head: ['IVC', ['Collapse with sniff', 'Kolaps saat sniff'], 'RAP'],
        rows: [
          [['2.1 cm or less', '2,1 cm atau kurang'], ['50% or more', '50% atau lebih'], '3 mmHg (0-5)'],
          [['2.1 cm or less', '2,1 cm atau kurang'], ['less than 50%', 'kurang dari 50%'], '8 mmHg (5-10)'],
          [['more than 2.1 cm', 'lebih dari 2,1 cm'], ['50% or more', '50% atau lebih'], '8 mmHg (5-10)'],
          [['more than 2.1 cm', 'lebih dari 2,1 cm'], ['less than 50%', 'kurang dari 50%'], '15 mmHg (10-20)'],
        ] }],
      pitfalls: [
        ['The vein moving out of the plane with breathing looks like collapse: check the long axis stays in view.', 'Vena yang bergeser keluar bidang saat bernapas tampak seperti kolaps: pastikan sumbu panjangnya tetap terlihat.'],
        ['An oblique cut underestimates the diameter.', 'Potongan miring membuat diameter terlalu kecil.'],
        ['Do not mistake the aorta for the IVC: the aorta is pulsatile, thicker-walled, to the patient\'s left, and does not join the RA.', 'Jangan tertukar dengan aorta: aorta berdenyut, dindingnya lebih tebal, di sisi kiri pasien, dan tidak bermuara ke RA.'],
      ],
    },
    'Subcostal 4C': {
      probe: ['Below the xiphoid, patient supine with knees bent. Index marker toward the patient\'s left; press gently and tilt up under the ribs.', 'Di bawah xiphoid, pasien telentang dengan lutut ditekuk. Penanda ke arah kiri pasien; tekan lembut dan arahkan ke atas di bawah iga.'],
      see: ['Liver near the probe, then RV free wall, RV, RA, interatrial septum (seen face-on), LV and LA, pericardium.', 'Hati dekat probe, lalu dinding bebas RV, RV, RA, septum interatrium (tegak lurus berkas), LV dan LA, perikardium.'],
      measure: [
        ['IVC (rotate to its long axis): diameter at end-expiration 0.5-3.0 cm from the RA junction, then collapse with a sniff.', 'IVC (putar ke sumbu panjangnya): diameter pada akhir ekspirasi 0,5-3,0 cm dari muara RA, lalu kolapsnya saat sniff.'],
        ['RV free wall thickness at end-diastole.', 'Tebal dinding bebas RV pada akhir diastol.'],
        ['Effusion depth and collapse of the RA and RV walls; interatrial septum with colour Doppler.', 'Kedalaman efusi serta kolaps dinding RA dan RV; septum interatrium dengan color Doppler.'],
      ],
      tables: [
        {
          title: ['RA pressure from the IVC', 'Tekanan RA dari IVC'], ref: 'right', head: [['IVC', 'IVC'], ['RA pressure (mmHg)', 'Tekanan RA (mmHg)']],
          rows: [
            [['≤2.1 cm and collapse ≥50%', '≤2,1 cm dan kolaps ≥50%'], '3 (0-5)'], [['≤2.1 cm and collapse <50%, or >2.1 cm and ≥50%', '≤2,1 cm dan kolaps <50%, atau >2,1 cm dan ≥50%'], '8 (5-10)'],
            [['>2.1 cm and collapse <50%', '>2,1 cm dan kolaps <50%'], '15 (10-20)'],
            [['>2.5 cm and collapse <50%, with dilated hepatic veins and other signs', '>2,5 cm dan kolaps <50%, disertai vena hepatika melebar dan tanda lain'], '20'],
          ],
        },
        graded(['RV wall thickness', 'Tebal dinding RV'], 'right', [['RV wall (cm)', '<0.5', '0.5-0.7', '>0.7-0.9', '>0.9']]),
        effusion,
        {
          title: ['Signs of tamponade', 'Tanda tamponade'], ref: 'peri', head: [['Sign', 'Tanda'], ['Finding', 'Temuan']],
          rows: [
            [['Chambers', 'Ruang jantung'], ['RA systolic collapse; RV early diastolic collapse', 'Kolaps RA saat sistol; kolaps RV pada awal diastol']],
            ['IVC', ['Dilated with little collapse (plethora)', 'Melebar dengan kolaps minimal (plethora)']],
            ['Mitral E', ['Respiratory variation usually >30%', 'Variasi napas umumnya >30%']],
            ['Tricuspid E', ['Respiratory variation usually >60%', 'Variasi napas umumnya >60%']],
          ],
          note: ['Tamponade is a clinical diagnosis: read these with the patient.', 'Tamponade adalah diagnosis klinis: baca tanda ini bersama kondisi pasien.'],
        },
      ],
      pitfalls: [
        ['The IVC can be wide in healthy young athletes and during positive pressure ventilation.', 'IVC bisa lebar pada atlet muda sehat dan pada ventilasi tekanan positif.'],
        ['Do not mistake the aorta (pulsatile, thick wall, does not enter the RA) for the IVC.', 'Jangan keliru aorta (berdenyut, dinding tebal, tidak masuk RA) sebagai IVC.'],
        ['Epicardial fat looks like a small anterior effusion; it moves with the heart and is not completely black.', 'Lemak epikardial mirip efusi anterior kecil; ia bergerak bersama jantung dan tidak hitam pekat.'],
      ],
    },
    Suprasternal: {
      probe: ['In the suprasternal notch, patient supine with neck extended (pillow under the shoulders). Index marker toward the left shoulder.', 'Di fossa suprasternal, pasien telentang dengan leher ekstensi (bantal di bawah bahu). Penanda ke arah bahu kiri.'],
      see: ['Ascending aorta, arch, brachiocephalic, left carotid and left subclavian arteries, start of the descending aorta, right pulmonary artery under the arch.', 'Aorta asendens, arkus, arteri brakiosefalika, karotis kiri, dan subklavia kiri, awal aorta desendens, arteri pulmonalis kanan di bawah arkus.'],
      measure: [
        ['Arch diameter perpendicular to the vessel wall; say where it was measured.', 'Diameter arkus tegak lurus dinding pembuluh; sebutkan lokasi pengukurannya.'],
        ['PW Doppler in the proximal descending aorta for diastolic flow reversal (AR); CW for coarctation.', 'PW Doppler di aorta desendens proksimal untuk aliran balik diastolik (AR); CW untuk koarktasio.'],
      ],
      tables: [
        {
          title: ['Descending thoracic aorta', 'Aorta torakalis desendens'], ref: 'aorta', head: [['Measure', 'Ukuran'], ['Normal', 'Normal']],
          rows: [[['Diameter, narrowing downward', 'Diameter, mengecil ke distal'], '2.5 → 2.0 cm']],
          note: ['No arch cut-off is quoted here; use the age and body-size references of the guideline.', 'Batas normal arkus tidak dikutip di sini; pakai rujukan menurut usia dan ukuran tubuh pada pedomannya.'],
        },
        {
          title: ['Diastolic flow reversal in the descending aorta (AR)', 'Aliran balik diastolik di aorta desendens (AR)'], ref: 'regurg', head: [...SEVERITY],
          rows: [[['Brief, early diastole', 'Singkat, awal diastol'], ['Intermediate', 'Di antaranya'], ['Prominent, holodiastolic', 'Jelas, holodiastolik']]],
        },
      ],
      pitfalls: [
        ['The left brachiocephalic vein above the arch can look like a dissection flap; colour Doppler shows venous flow.', 'Vena brakiosefalika kiri di atas arkus bisa menyerupai flap diseksi; color Doppler menunjukkan aliran vena.'],
        ['Reverberation inside the lumen mimics a flap; a true flap moves on its own and separates colour flow.', 'Reverberasi di dalam lumen menyerupai flap; flap asli bergerak sendiri dan memisahkan aliran warna.'],
        ['A normal suprasternal view does not exclude aortic dissection.', 'View suprasternal yang normal tidak menyingkirkan diseksi aorta.'],
      ],
    },
  };
})();
