// Video cases of the echo trainer (PRD F2), pilot set. A pair is [English, Indonesian].
// Clips: CardioNetworks ECHOpedia on Wikimedia Commons, CC BY-SA 3.0, converted to MP4 (recording date removed where shown).
// The diagnosis of each case is the source's label. Every measurement is an invented PRACTICE NUMBER, not from the recording.
// Not yet reviewed by a cardiologist. `answer` is the index in `options`; the page shuffles the options.
const ECHO_CASES = (() => {
  const file = t => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(t.replace(/ /g, '_'));
  const clip = (n, title, fps, frames) => ({ src: `echo-cases/${n}.mp4`, page: file(title), fps, frames });
  const VIEWS = ['Parasternal long axis (PLAX)', 'Parasternal short axis (PSAX)', 'Apical four-chamber (A4C)', 'Subcostal four-chamber'];
  const view = (n, answer, why) => ({ q: [`Which view is clip ${n}?`, `Klip ${n} adalah view apa?`], clip: n - 1, options: VIEWS, answer, why });

  return [
    {
      title: ['Case 1', 'Kasus 1'],
      story: ['Man, 34, pre-employment check. No symptoms, blood pressure normal.', 'Pria 34 tahun, pemeriksaan sebelum kerja. Tanpa keluhan, tekanan darah normal.'],
      clips: [
        clip('c1-1', 'PLAXnormal (CardioNetworks ECHOpedia).webm', 51, 51), clip('c1-2', 'SAXPAP normal (CardioNetworks ECHOpedia).webm', 51, 93),
        clip('c1-3', 'A4C normal (CardioNetworks ECHOpedia).webm', 51, 50), clip('c1-4', 'Subcostal normal (CardioNetworks ECHOpedia).webm', 51, 44),
      ],
      questions: [
        view(2, 1, ['A round cross-section of the LV with the papillary muscles: parasternal short axis.', 'Potongan melintang LV yang bulat dengan otot papilaris: parasternal short axis.']),
        {
          q: ['Which reading fits the clips and these numbers?', 'Bacaan mana yang cocok dengan klip dan angka ini?'],
          given: [['LVIDd 47 mm', 'LVIDd 47 mm'], ['LVEF (biplane) 62%', 'LVEF (biplane) 62%'], ['TAPSE 2.3 cm', 'TAPSE 2,3 cm'], ['LA volume index 26 mL/m²', 'Indeks volume LA 26 mL/m²']],
          options: [['Normal LV size and function, normal RV function, normal LA', 'Ukuran dan fungsi LV normal, fungsi RV normal, LA normal'], ['Dilated LV with preserved function', 'LV dilatasi dengan fungsi terjaga'], ['Mildly reduced LV function', 'Fungsi LV sedikit menurun'], ['Reduced RV function', 'Fungsi RV menurun']],
          answer: 0,
          why: ['For men: LVIDd 42.0-58.4 mm, EF 52-72%, LA volume 16-34 mL/m² (ASE/EACVI 2015). TAPSE >1.7 cm is normal (ASE 2025).', 'Untuk pria: LVIDd 42,0-58,4 mm, EF 52-72%, volume LA 16-34 mL/m² (ASE/EACVI 2015). TAPSE >1,7 cm normal (ASE 2025).'],
        },
        {
          q: ['Your conclusion?', 'Kesimpulan Anda?'],
          options: [['No structural abnormality on these views', 'Tidak ada kelainan struktural pada view ini'], ['Dilated cardiomyopathy', 'Kardiomiopati dilatasi'], ['Hypertensive heart disease with hypertrophy', 'Penyakit jantung hipertensi dengan hipertrofi'], ['Rheumatic mitral stenosis', 'Stenosis mitral rematik']],
          answer: 0,
          why: ['Cavity sizes, wall thickness, valve motion and contraction look normal and the numbers are in range.', 'Ukuran rongga, tebal dinding, gerak katup, dan kontraksi tampak normal serta angkanya dalam rentang.'],
        },
      ],
      reading: ['Normal LV size and systolic function. Normal RV. Valves open freely. No pericardial effusion. Doppler was not provided, so valve regurgitation is not assessed.', 'Ukuran dan fungsi sistolik LV normal. RV normal. Katup membuka bebas. Tidak ada efusi perikardium. Doppler tidak tersedia, sehingga regurgitasi katup tidak dinilai.'],
      refs: ['chamber', 'right'],
    },
    {
      title: ['Case 2', 'Kasus 2'],
      story: ['Man, 58, breathless on exertion for some weeks, previously treated with chemotherapy.', 'Pria 58 tahun, sesak saat aktivitas beberapa minggu, riwayat kemoterapi.'],
      clips: [
        clip('c2-1', 'Dilated cardiomyopathy E00473 (CardioNetworks ECHOpedia).webm', 51, 47), clip('c2-2', 'Dilated cardiomyopathy E00474 (CardioNetworks ECHOpedia).webm', 51, 43),
        clip('c2-3', 'Dilated cardiomyopathy E00476 (CardioNetworks ECHOpedia).webm', 51, 44), clip('c2-4', 'Dilated cardiomyopathy E00479 (CardioNetworks ECHOpedia).webm', 51, 42),
      ],
      questions: [
        view(3, 2, ['Both ventricles and both atria seen from the apex: apical four-chamber.', 'Kedua ventrikel dan kedua atrium terlihat dari apeks: apikal empat ruang.']),
        {
          q: ['What is the main finding?', 'Apa temuan utamanya?'],
          given: [['LVIDd 68 mm', 'LVIDd 68 mm'], ['LVEF (biplane) 25%', 'LVEF (biplane) 25%'], ['Mitral regurgitation vena contracta 0.5 cm', 'Vena contracta regurgitasi mitral 0,5 cm']],
          options: [['Dilated LV with severely reduced systolic function and moderate MR', 'LV dilatasi dengan fungsi sistolik menurun berat dan MR sedang'], ['Normal-sized LV with mildly reduced function', 'LV ukuran normal dengan fungsi sedikit menurun'], ['Concentric hypertrophy with preserved function', 'Hipertrofi konsentrik dengan fungsi terjaga'], ['Severe primary MR with a normal LV', 'MR primer berat dengan LV normal']],
          answer: 0,
          why: ['EF below 30% is severely abnormal and LVIDd above 58.4 mm is dilated in men (ASE/EACVI 2015). A vena contracta between 0.3 and 0.7 cm is in the intermediate range (ASE 2017).', 'EF di bawah 30% berarti menurun berat dan LVIDd di atas 58,4 mm berarti dilatasi pada pria (ASE/EACVI 2015). Vena contracta 0,3-0,7 cm berada di rentang sedang (ASE 2017).'],
        },
        {
          q: ['Your conclusion?', 'Kesimpulan Anda?'],
          options: [['Dilated cardiomyopathy pattern with functional MR', 'Gambaran kardiomiopati dilatasi dengan MR fungsional'], ['Acute MR from a ruptured chord', 'MR akut karena ruptur korda'], ['Constrictive pericarditis', 'Perikarditis konstriktif'], ['Athlete\'s heart', 'Jantung atlet']],
          answer: 0,
          why: ['A large, thin-walled, poorly contracting LV with MR from a stretched annulus and tethered leaflets. The history raises cardiotoxicity, but echo alone cannot prove the cause: exclude ischaemia and other causes.', 'LV besar, berdinding tipis, kontraksi buruk, dengan MR akibat anulus teregang dan daun tertarik. Riwayat mengarah ke kardiotoksisitas, tetapi echo saja tidak bisa memastikan penyebab: singkirkan iskemia dan sebab lain.'],
        },
      ],
      reading: ['Dilated LV with globally and severely reduced systolic function. Moderate functional mitral regurgitation. Recommend evaluation of the cause and serial follow-up with the same method.', 'LV dilatasi dengan fungsi sistolik global menurun berat. Regurgitasi mitral fungsional derajat sedang. Disarankan mencari penyebab dan pemantauan serial dengan metode yang sama.'],
      refs: ['chamber', 'regurg'],
    },
    {
      title: ['Case 3', 'Kasus 3'],
      story: ['Woman, 45, progressive breathlessness and palpitations. Acute rheumatic fever as a child.', 'Wanita 45 tahun, sesak yang makin berat dan berdebar. Riwayat demam rematik saat kecil.'],
      clips: [
        clip('c3-1', 'Severe mitral valve stenosis E00608 (CardioNetworks ECHOpedia).webm', 51, 40), clip('c3-2', 'Severe mitral valve stenosis E00610 (CardioNetworks ECHOpedia).webm', 51, 44),
        clip('c3-3', 'Severe mitral valve stenosis E00613 (CardioNetworks ECHOpedia).webm', 24, 19),
      ],
      questions: [
        view(1, 0, ['RV outflow in front, LV, mitral and aortic valves and LA in one long-axis cut: parasternal long axis.', 'RVOT di depan, LV, katup mitral dan aorta, serta LA dalam satu potongan sumbu panjang: parasternal long axis.']),
        {
          q: ['What is the main finding and its grade?', 'Apa temuan utama dan derajatnya?'],
          given: [['MVA (planimetry) 0.9 cm²', 'MVA (planimetri) 0,9 cm²'], ['Pressure half-time 240 ms', 'Pressure half-time 240 ms'], ['Mean gradient 12 mmHg at 68 bpm', 'Gradien rerata 12 mmHg pada 68 kali/menit'], ['LA volume index 62 mL/m²', 'Indeks volume LA 62 mL/m²']],
          options: [['Severe mitral stenosis with a severely enlarged LA', 'Stenosis mitral berat dengan LA sangat membesar'], ['Mild mitral stenosis', 'Stenosis mitral ringan'], ['Severe aortic stenosis', 'Stenosis aorta berat'], ['Severe mitral regurgitation', 'Regurgitasi mitral berat']],
          answer: 0,
          why: ['MVA ≤1.5 cm² and pressure half-time ≥150 ms define severe MS; ≤1.0 cm² is often called very severe (ACC/AHA 2020). LA volume above 48 mL/m² is severely abnormal (ASE/EACVI 2015).', 'MVA ≤1,5 cm² dan pressure half-time ≥150 ms menandakan MS berat; ≤1,0 cm² sering disebut sangat berat (ACC/AHA 2020). Volume LA di atas 48 mL/m² berarti sangat membesar (ASE/EACVI 2015).'],
        },
        {
          q: ['Your conclusion and next step?', 'Kesimpulan dan langkah berikutnya?'],
          options: [['Rheumatic severe MS: assess valve morphology and thrombus for balloon commissurotomy', 'MS berat rematik: nilai morfologi katup dan trombus untuk komisurotomi balon'], ['Degenerative MS from annular calcification only', 'MS degeneratif karena kalsifikasi anulus saja'], ['Left atrial myxoma obstructing the valve', 'Miksoma atrium kiri yang menyumbat katup'], ['Normal valve with high flow', 'Katup normal dengan aliran tinggi']],
          answer: 0,
          why: ['Thickened leaflets with doming (the "hockey stick" anterior leaflet) and a large LA are typical of rheumatic MS. Balloon commissurotomy needs favourable morphology and no LA thrombus, usually checked with TEE.', 'Daun menebal dengan doming (bentuk "hockey stick" pada daun anterior) dan LA besar khas untuk MS rematik. Komisurotomi balon memerlukan morfologi yang sesuai dan tanpa trombus LA, biasanya diperiksa dengan TEE.'],
        },
      ],
      reading: ['Rheumatic mitral valve with restricted opening and diastolic doming, turbulent inflow, markedly enlarged LA. Severe mitral stenosis. Assess rhythm, LA appendage thrombus, pulmonary pressure and suitability for balloon commissurotomy.', 'Katup mitral rematik dengan bukaan terbatas dan doming diastolik, aliran masuk turbulen, LA sangat membesar. Stenosis mitral berat. Nilai irama, trombus apendiks LA, tekanan pulmonal, dan kelayakan komisurotomi balon.'],
      refs: ['ms', 'chamber'],
    },
    {
      title: ['Case 4', 'Kasus 4'],
      story: ['Woman, 62, with known malignancy. Breathless, heart rate 124, blood pressure 92/60.', 'Wanita 62 tahun dengan keganasan. Sesak, laju jantung 124, tekanan darah 92/60.'],
      clips: [
        clip('c4-1', 'Pericardial effusion, "swinging heart" E00667 (CardioNetworks ECHOpedia).webm', 51, 47),
        clip('c4-2', 'Pericardial effusion, "swinging heart" E00669 (CardioNetworks ECHOpedia).webm', 51, 47),
      ],
      questions: [
        view(2, 2, ['The heart is seen from the apex with all four chambers: apical four-chamber.', 'Jantung dilihat dari apeks dengan keempat ruang: apikal empat ruang.']),
        {
          q: ['What is the main finding?', 'Apa temuan utamanya?'],
          given: [['Largest echo-free space at end-diastole 28 mm', 'Ruang bebas echo terbesar pada akhir diastol 28 mm'], ['Mitral E respiratory variation 40%', 'Variasi napas E mitral 40%'], ['IVC 2.6 cm with almost no collapse', 'IVC 2,6 cm hampir tanpa kolaps']],
          options: [['Large pericardial effusion with a swinging heart', 'Efusi perikardium besar dengan swinging heart'], ['Small pericardial effusion', 'Efusi perikardium kecil'], ['Epicardial fat only', 'Hanya lemak epikardial'], ['Left pleural effusion without pericardial fluid', 'Efusi pleura kiri tanpa cairan perikardium']],
          answer: 0,
          why: ['More than 20 mm is large (ASE 2013). The fluid surrounds the heart, which swings inside it.', 'Lebih dari 20 mm berarti besar (ASE 2013). Cairan mengelilingi jantung yang berayun di dalamnya.'],
        },
        {
          q: ['Your conclusion and next step?', 'Kesimpulan dan langkah berikutnya?'],
          options: [['Findings and clinical picture consistent with tamponade: urgent drainage assessment', 'Temuan dan klinis sesuai tamponade: nilai segera untuk drainase'], ['Stable effusion: review in six months', 'Efusi stabil: kontrol enam bulan'], ['Constrictive pericarditis: elective surgery', 'Perikarditis konstriktif: bedah elektif'], ['Heart failure: give high-dose diuretics first', 'Gagal jantung: beri diuretik dosis tinggi lebih dulu']],
          answer: 0,
          why: ['Tachycardia and low pressure with a large effusion, plethoric IVC and mitral inflow variation above 30% point to tamponade (ASE 2013). It is a clinical diagnosis; diuretics can lower filling and worsen it.', 'Takikardia dan tekanan rendah dengan efusi besar, IVC plethora, dan variasi aliran mitral di atas 30% mengarah ke tamponade (ASE 2013). Ini diagnosis klinis; diuretik bisa menurunkan pengisian dan memperburuk.'],
        },
      ],
      reading: ['Large circumferential pericardial effusion with a swinging heart. With the clinical and Doppler data given, consistent with cardiac tamponade. Arrange urgent pericardiocentesis assessment and send the fluid for analysis.', 'Efusi perikardium besar melingkar dengan swinging heart. Dengan data klinis dan Doppler yang diberikan, sesuai tamponade jantung. Siapkan penilaian perikardiosentesis segera dan periksakan cairannya.'],
      refs: ['peri'],
    },
  ];
})();
