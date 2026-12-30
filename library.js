/* Standard formats. Original wording, written as normal studies.
   Each line is HEADING|normal text. "!" is the normal impression, "#" a note. */
'use strict';
{
const out=[],PLAIN='Plain study: never describe enhancement.',USGR='Use echogenicity terms, never attenuation or signal intensity.',FEM='If the patient is female, replace the PROSTATE section with UTERUS AND ADNEXA.';
const DECL='I, ___, declare that while conducting ultrasonography on ___, I have neither detected nor disclosed the sex of her foetus to anybody in any manner.';
function add(mod,sec,title,text,rules='',head){const L=text.trim().split('\n').map(x=>x.trim()).filter(Boolean),b=[(head||title).toUpperCase()];let n=1,imp=[],note=[];
 for(const l of L){if(l[0]==='!')imp.push(n+++'. '+l.slice(1).trim().toUpperCase());else if(l[0]==='#')note.push(l.slice(1).trim());else if(l.includes('|')){const i=l.indexOf('|');b.push(l.slice(0,i).trim()+': '+l.slice(i+1).trim())}else b.push(l)}
 b.push('IMPRESSION:\n'+imp.join('\n'));note.forEach(x=>b.push('NOTE: '+x));const obs=sec==='Obstetric';if(obs)b.push('DECLARATION: '+DECL);
 out.push({id:'std-'+(mod+'-'+title).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''),std:1,obs,mod,sec,title,body:b.join('\n\n'),rules:[mod==='USG'?USGR:'',obs?'Never state or hint at the sex of the foetus or describe its genitalia. Copy the DECLARATION word for word.':'',rules].filter(Boolean).join(' '),hist:[]})}
const CT=(s,t,x,r,h)=>add('CT',s,t,x,r,h),US=(s,t,x,r,h)=>add('USG',s,t,x,r,h);

/* shared normal lines */
const NCT='TECHNIQUE|Plain axial sections were obtained with multiplanar reformations. No IV contrast was given.',
CCT='TECHNIQUE|Axial sections were obtained before and after IV non-ionic contrast, with multiplanar reformations.',
ANG='TECHNIQUE|CT angiography was performed after IV non-ionic contrast with bolus tracking. MIP and volume-rendered images were reviewed.',
BONEN='BONES|Bones under view are normal. No fracture, lytic or sclerotic lesion.',
LB='LUNG BASES|Visualised lung bases are clear. No pleural effusion.',
NODES='LYMPH NODES|No significantly enlarged lymph node.',
FLUID='PERITONEUM|No free fluid, collection or free air.',
BOWEL='BOWEL|Stomach, small bowel and large bowel loops are normal in calibre and wall thickness. No obstruction. Appendix is normal.',
VES='VESSELS|Abdominal aorta and inferior vena cava are normal in calibre.',
CKID=k=>`${k} KIDNEY|${k==='RIGHT'?'Right':'Left'} kidney measures ___ x ___ cm. Normal in position and outline with prompt symmetrical enhancement. No calculus, hydronephrosis or focal lesion.`,
NKID=k=>`${k} KIDNEY|${k==='RIGHT'?'Right':'Left'} kidney measures ___ x ___ cm. Normal in position, outline and attenuation. No calculus or hydronephrosis.`,
CBL='URINARY BLADDER|Well distended with normal wall thickness. No calculus or mass.',
PRO='PROSTATE|Normal in size. Seminal vesicles are normal.',
UTA='UTERUS AND ADNEXA|Uterus is normal in size. No adnexal mass.',
CUP=`LIVER|Normal in size (___ cm) and outline with homogeneous enhancement. No focal lesion. Intrahepatic biliary radicles are not dilated. Portal and hepatic veins are patent.
GALL BLADDER|Normally distended with normal wall thickness. No radiodense calculus or pericholecystic fluid.
COMMON BILE DUCT|Not dilated.
PANCREAS|Normal in size and enhancement. Main pancreatic duct is not dilated. No peripancreatic stranding or collection.
SPLEEN|Normal in size (___ cm) and enhancement. No focal lesion.
ADRENALS|Both adrenals are normal in size and configuration.`,
NUP=`LIVER|Normal in size (___ cm), outline and attenuation. No focal lesion. Intrahepatic biliary radicles are not dilated.
GALL BLADDER|Normally distended. No radiodense calculus or pericholecystic fluid.
COMMON BILE DUCT|Not dilated.
PANCREAS|Normal in size and attenuation. No peripancreatic stranding or collection.
SPLEEN|Normal in size (___ cm) and attenuation.
ADRENALS|Both adrenals are normal in size and configuration.`,
NCN='A plain study cannot fully assess solid organ, bowel wall, urothelial and vascular lesions.';

/* ---------- CT: head and neck ---------- */
const HN='Brain, head and neck';
CT(HN,'NCCT head',`${NCT}
CEREBRAL PARENCHYMA|Both cerebral hemispheres show normal attenuation with preserved grey-white matter differentiation. No intracranial haemorrhage or acute large territorial infarct is seen.
BASAL GANGLIA AND THALAMI|Normal in attenuation.
POSTERIOR FOSSA|Cerebellum and brainstem appear normal. Fourth ventricle is midline.
VENTRICULAR SYSTEM|Ventricles are normal in size and configuration. Septum pellucidum is midline. No midline shift.
EXTRA-AXIAL SPACES|No extradural, subdural or subarachnoid haemorrhage. Basal cisterns are patent.
BONES|Calvarium and visualised skull base are intact. No fracture.
PARANASAL SINUSES AND MASTOIDS|Visualised paranasal sinuses and mastoid air cells are clear.
!No acute intracranial abnormality detected on this plain study.
#Early ischaemic changes may not be visible on NCCT. MRI with diffusion is advised if clinically suspected.`,PLAIN);
CT(HN,'NCCT head, acute stroke',`${NCT}
HAEMORRHAGE|No intracranial haemorrhage.
EARLY ISCHAEMIC CHANGE|No loss of grey-white matter differentiation, insular ribbon sign or sulcal effacement.
ASPECTS|Right ___ / 10. Left ___ / 10.
VESSELS|No hyperdense vessel sign.
OLD INFARCTS AND WHITE MATTER|No chronic infarct or significant small vessel ischaemic change.
VENTRICULAR SYSTEM|Ventricles are normal in size. No midline shift.
POSTERIOR FOSSA|Cerebellum and brainstem appear normal.
BONES|Calvarium is intact.
!No intracranial haemorrhage.
!No established large territorial infarct on this plain study.
#A normal NCCT does not exclude hyperacute infarct. CT angiography or MRI with diffusion is advised as per stroke protocol.`,PLAIN+' Always state whether haemorrhage is present as the first impression line.');
CT(HN,'NCCT head, trauma',`${NCT}
SCALP|No scalp haematoma or foreign body.
SKULL AND SKULL BASE|No fracture. No pneumocephalus.
EXTRA-AXIAL SPACES|No extradural, subdural or subarachnoid haemorrhage.
CEREBRAL PARENCHYMA|No haemorrhagic contusion or parenchymal haematoma. Grey-white matter differentiation is preserved.
VENTRICULAR SYSTEM|Ventricles are normal in size. No intraventricular haemorrhage. No midline shift.
CISTERNS|Basal cisterns are patent. No sign of herniation.
POSTERIOR FOSSA|Cerebellum and brainstem appear normal.
FACE, ORBITS AND SINUSES|Visualised facial bones and orbits are intact. No haemosinus.
!No acute traumatic intracranial abnormality or skull fracture detected.
#Diffuse axonal injury may not be visible on CT. Repeat imaging is advised if the neurological status changes.`,PLAIN);
CT(HN,'CECT brain',`${CCT}
CEREBRAL PARENCHYMA|Normal attenuation with preserved grey-white matter differentiation. No abnormal parenchymal enhancement or focal lesion.
MENINGES|No abnormal meningeal enhancement.
BASAL GANGLIA AND THALAMI|Normal in attenuation.
POSTERIOR FOSSA|Cerebellum and brainstem appear normal.
VENTRICULAR SYSTEM|Ventricles are normal in size and configuration. No midline shift.
EXTRA-AXIAL SPACES|No collection. Basal cisterns are patent.
DURAL VENOUS SINUSES|Major dural venous sinuses opacify normally.
SELLA|Pituitary gland is normal in size.
BONES|Calvarium and skull base are intact.
PARANASAL SINUSES AND MASTOIDS|Clear.
!No space occupying lesion or abnormal enhancement detected in the brain.`);
CT(HN,'CT venography, brain',`TECHNIQUE|CT venography was performed after IV non-ionic contrast. MIP images were reviewed.
SUPERIOR SAGITTAL SINUS|Normally opacified. No filling defect.
TRANSVERSE AND SIGMOID SINUSES|Normally opacified on both sides. No filling defect.
STRAIGHT SINUS AND DEEP VEINS|Straight sinus, vein of Galen and internal cerebral veins are normally opacified.
CORTICAL VEINS|Major cortical veins are normal.
INTERNAL JUGULAR VEINS|Visualised internal jugular veins are patent.
BRAIN PARENCHYMA|No venous infarct or haemorrhage.
!No evidence of cerebral venous sinus thrombosis.`,'Distinguish a hypoplastic sinus or arachnoid granulation from thrombosis.');
CT(HN,'CT angiography, brain and neck',`${ANG}
AORTIC ARCH|Normal branching pattern. Origins of the great vessels are patent.
RIGHT CAROTID ARTERIES|Common, internal and external carotid arteries are normal in course and calibre. No significant plaque or stenosis.
LEFT CAROTID ARTERIES|Common, internal and external carotid arteries are normal in course and calibre. No significant plaque or stenosis.
VERTEBRAL ARTERIES|Both vertebral arteries are patent. No dissection.
ANTERIOR CIRCULATION|Intracranial internal carotid, anterior cerebral and middle cerebral arteries are normal on both sides. No occlusion.
POSTERIOR CIRCULATION|Basilar and both posterior cerebral arteries are normal.
CIRCLE OF WILLIS|No aneurysm or vascular malformation.
BRAIN PARENCHYMA|No haemorrhage or large infarct in the visualised brain.
!No significant stenosis, occlusion, dissection or aneurysm detected.
#Carotid stenosis is expressed by the NASCET method. Aneurysms smaller than 3 mm may not be visible.`);
CT(HN,'CT paranasal sinuses',`${NCT}
FRONTAL SINUSES|Well pneumatised and clear. Frontal recesses are patent.
ETHMOID SINUSES|Anterior and posterior ethmoid air cells are clear.
MAXILLARY SINUSES|Both maxillary sinuses are clear.
SPHENOID SINUSES|Clear. Sphenoethmoidal recesses are patent.
OSTIOMEATAL COMPLEXES|Patent on both sides.
NASAL CAVITY|Nasal septum is midline. Turbinates are normal. No polyp or mass.
ANATOMICAL VARIANTS|No concha bullosa, Haller cell or Onodi cell.
SKULL BASE|Cribriform plates and lamina papyracea are intact. Depth of the olfactory fossa: Keros type ___.
ORBITS|Visualised orbits are normal.
NASOPHARYNX|Normal.
!No evidence of sinusitis. Ostiomeatal complexes are patent on both sides.`,PLAIN);
CT(HN,'HRCT temporal bone',`TECHNIQUE|High resolution plain sections of both temporal bones were obtained with bone algorithm and multiplanar reformations.
RIGHT EXTERNAL AND MIDDLE EAR|External auditory canal is normal. Middle ear cavity is clear. Scutum is sharp. Ossicles are intact.
RIGHT MASTOID|Well pneumatised and clear. Tegmen and sigmoid plate are intact.
RIGHT INNER EAR|Cochlea, vestibule, semicircular canals and vestibular aqueduct are normal.
RIGHT FACIAL CANAL|Bony facial canal is normal in course and intact.
LEFT EXTERNAL AND MIDDLE EAR|External auditory canal is normal. Middle ear cavity is clear. Scutum is sharp. Ossicles are intact.
LEFT MASTOID|Well pneumatised and clear. Tegmen and sigmoid plate are intact.
LEFT INNER EAR|Cochlea, vestibule, semicircular canals and vestibular aqueduct are normal.
LEFT FACIAL CANAL|Bony facial canal is normal in course and intact.
INTERNAL AUDITORY CANALS|Symmetrical and normal in calibre.
VASCULAR VARIANTS|No high riding or dehiscent jugular bulb. Carotid canals are normal.
!No significant abnormality detected in either temporal bone.
#HRCT shows the bony facial canal. MRI is needed to assess the facial nerve itself.`,PLAIN);
CT(HN,'CT orbits',`${CCT}
GLOBES|Both globes are normal in size and shape. Lenses are in place.
EXTRAOCULAR MUSCLES|Normal in thickness and symmetrical.
OPTIC NERVES|Both optic nerve sheath complexes are normal.
ORBITAL FAT|Intraconal and extraconal fat is clear. No mass or collection.
LACRIMAL GLANDS|Normal on both sides.
SUPERIOR OPHTHALMIC VEINS|Normal in calibre.
ORBITAL WALLS|Intact. No fracture or erosion.
PARANASAL SINUSES|Visualised sinuses are clear.
!No significant abnormality detected in the orbits.`);
CT(HN,'CT facial bones, trauma',`${NCT}
FRONTAL BONE|Intact. Frontal sinus walls are intact.
NASAL BONES AND SEPTUM|No fracture. Septum is midline.
ORBITAL WALLS|All walls are intact on both sides. No muscle entrapment or retrobulbar haematoma.
ZYGOMATIC COMPLEXES|Zygomatic arches and zygomaticomaxillary sutures are intact.
MAXILLA AND PTERYGOID PLATES|Intact. No Le Fort type injury.
MANDIBLE|Condyles, rami, body and symphysis are intact.
TEMPOROMANDIBULAR JOINTS|Normal alignment on both sides.
SINUSES|No haemosinus.
SOFT TISSUES|No haematoma, emphysema or foreign body.
!No facial bone fracture detected.`,PLAIN);
CT(HN,'CECT neck',`${CCT}
NASOPHARYNX AND OROPHARYNX|Normal and symmetrical. No mass.
ORAL CAVITY|No focal lesion in the visualised oral cavity.
HYPOPHARYNX AND LARYNX|Pyriform sinuses, epiglottis, vocal cords and subglottis are normal. Laryngeal cartilages are intact.
SALIVARY GLANDS|Parotid and submandibular glands are normal on both sides.
THYROID|Both lobes are normal in size and enhancement. No nodule.
CERVICAL NODES|No significantly enlarged or necrotic lymph node at levels I to VI.
DEEP NECK SPACES|Parapharyngeal, retropharyngeal and carotid spaces are normal. No collection.
VESSELS|Carotid arteries and internal jugular veins are patent.
AIRWAY|Patent.
BONES|Visualised cervical spine and mandible are normal.
LUNG APICES|Clear.
!No mass, collection or significant cervical lymphadenopathy detected.`,'Give node level, short axis size, necrosis and extranodal extension where relevant.');

/* ---------- CT: chest ---------- */
const CH='Chest and heart';
CT(CH,'HRCT thorax',`TECHNIQUE|Thin plain sections of the thorax were obtained in full inspiration with high resolution reconstruction.
LUNG PARENCHYMA|Both lungs show normal attenuation. No consolidation, ground glass opacity, nodule or cavity. No interlobular septal thickening, honeycombing or bronchiectasis.
DISTRIBUTION|No zonal or peripheral predominant abnormality.
AIRWAYS|Trachea and main bronchi are patent.
PLEURA|No pleural effusion, pleural thickening or pneumothorax.
MEDIASTINUM|No significantly enlarged mediastinal lymph node. Heart size is normal. No pericardial effusion.
PULMONARY ARTERY|Main pulmonary artery measures ___ mm.
CHEST WALL AND BONES|Visualised bones and soft tissues are normal.
UPPER ABDOMEN|Visualised sections show no gross abnormality.
!No significant abnormality detected in the present HRCT study.
#Hilar nodes and vascular structures cannot be fully assessed without IV contrast.`,PLAIN+' For fibrosis, state UIP, probable UIP, indeterminate or alternative pattern only if the findings support it.');
CT(CH,'NCCT thorax',`${NCT}
LUNG PARENCHYMA|Both lungs are clear. No consolidation, nodule, mass or cavity.
AIRWAYS|Trachea and main bronchi are patent.
PLEURA|No pleural effusion, pleural thickening or pneumothorax.
MEDIASTINUM|No significantly enlarged mediastinal lymph node.
HEART AND PERICARDIUM|Heart size is normal. No pericardial effusion.
GREAT VESSELS|Thoracic aorta is normal in calibre.
CHEST WALL AND BONES|Normal. No rib fracture or bony lesion.
UPPER ABDOMEN|Visualised sections show no gross abnormality.
!No significant abnormality detected in the thorax on this plain study.
#Hilar nodes and vascular structures cannot be fully assessed without IV contrast.`,PLAIN);
CT(CH,'CECT thorax',`${CCT}
LUNG PARENCHYMA|Both lungs are clear. No consolidation, nodule, mass or cavity.
AIRWAYS|Trachea and main bronchi are patent.
PLEURA|No pleural effusion, thickening, nodularity or pneumothorax.
MEDIASTINUM|No mass. No significantly enlarged or necrotic mediastinal lymph node.
HILA|No hilar mass or lymphadenopathy.
HEART AND PERICARDIUM|Heart size is normal. No pericardial effusion.
GREAT VESSELS|Aorta and pulmonary arteries are normal in calibre and opacification.
CHEST WALL AND AXILLAE|Normal. No axillary lymphadenopathy.
BONES|No lytic or sclerotic lesion.
UPPER ABDOMEN|Visualised liver and adrenals are normal.
!No significant abnormality detected in the thorax.`,'For a mass give lobe, segment, three dimensions, margins, enhancement, invasion, nodes by station and distant disease in the visualised sections.');
CT(CH,'CT pulmonary angiography',`${ANG}
STUDY QUALITY|Opacification of the pulmonary arteries is adequate up to segmental level.
MAIN PULMONARY ARTERIES|No filling defect in the pulmonary trunk or the right and left main pulmonary arteries.
LOBAR AND SEGMENTAL ARTERIES|No filling defect.
PULMONARY TRUNK|Diameter is ___ mm.
RIGHT HEART|RV to LV diameter ratio is ___. No septal bowing or reflux of contrast into the hepatic veins.
LUNG PARENCHYMA|No wedge shaped infarct, consolidation or mass.
PLEURA|No pleural effusion or pneumothorax.
MEDIASTINUM|No significantly enlarged lymph node. Thoracic aorta is normal.
BONES|Normal.
!No evidence of acute pulmonary thromboembolism up to segmental level.
!No CT sign of right heart strain.
#Isolated subsegmental emboli cannot be fully excluded.`,'If embolism is present, state the most proximal level, side, clot burden and right heart strain in the impression and mark it for urgent communication.');
CT(CH,'CT thorax, trauma',`${CCT}
AORTA AND GREAT VESSELS|No aortic injury, dissection or mediastinal haematoma.
PNEUMOTHORAX AND HAEMOTHORAX|No pneumothorax or haemothorax.
LUNG PARENCHYMA|No contusion or laceration.
AIRWAYS|Trachea and main bronchi are intact. No pneumomediastinum.
HEART AND PERICARDIUM|No pericardial effusion.
DIAPHRAGM|Both domes are intact.
RIBS|No fracture.
STERNUM, CLAVICLES AND SCAPULAE|No fracture.
DORSAL SPINE|Vertebral heights and alignment are maintained. No fracture.
SOFT TISSUES|No surgical emphysema.
!No acute traumatic injury detected in the thorax.`);
CT(CH,'CT pulmonary nodule assessment',`TECHNIQUE|Low dose plain thin sections of the thorax were obtained.
INDEX NODULE|No pulmonary nodule.
OTHER NODULES|None.
LUNG PARENCHYMA|No consolidation or mass. No emphysema.
AIRWAYS|Patent.
PLEURA|No pleural effusion.
MEDIASTINUM|No significantly enlarged lymph node.
CORONARY CALCIFICATION|None visible.
BONES|Normal.
!No pulmonary nodule detected.`,PLAIN+' For a nodule give lobe, average diameter to the nearest mm, type (solid, part solid, ground glass), solid component, margins, calcification and change since any earlier study.');
CT(CH,'CT coronary angiography',`TECHNIQUE|ECG gated CT coronary angiography was performed after IV non-ionic contrast. Heart rate during the scan was ___ bpm.
CALCIUM SCORE|Total Agatston score is ___.
DOMINANCE AND ORIGINS|Right dominant circulation. Coronary origins are normal.
LEFT MAIN|Normal. No plaque or stenosis.
LEFT ANTERIOR DESCENDING|Normal in course and calibre. No plaque or stenosis. Diagonal branches are normal.
LEFT CIRCUMFLEX|Normal. Obtuse marginal branches are normal.
RIGHT CORONARY ARTERY|Normal. Posterior descending and posterolateral branches are normal.
CARDIAC CHAMBERS AND VALVES|Chamber sizes are normal. No thrombus.
PERICARDIUM|No effusion or calcification.
AORTA|Visualised thoracic aorta is normal.
NON-CARDIAC FINDINGS|Visualised lungs and mediastinum are normal.
!Normal coronary arteries. CAD-RADS 0.`,'Grade each stenosis as minimal (below 25%), mild (25 to 49%), moderate (50 to 69%), severe (70 to 99%) or occluded, and give the CAD-RADS category.');

/* ---------- CT: abdomen ---------- */
const AB='Abdomen and pelvis';
CT(AB,'NCCT whole abdomen',`${NCT}
${NUP}
${NKID('RIGHT')}
${NKID('LEFT')}
URETERS|Not dilated on either side. No ureteric calculus.
${CBL}
${PRO}
${BOWEL}
${VES}
${NODES}
${FLUID}
${BONEN}
${LB}
!No significant abnormality detected in the abdomen and pelvis on this plain study.
#${NCN}`,PLAIN+' '+FEM);
CT(AB,'CECT whole abdomen',`${CCT}
${CUP}
${CKID('RIGHT')}
${CKID('LEFT')}
URETERS|Not dilated on either side.
${CBL}
${PRO}
${BOWEL}
${VES}
${NODES}
${FLUID}
${BONEN}
${LB}
!No significant abnormality detected in the abdomen and pelvis.`,FEM);
CT(AB,'CECT abdomen, acute abdomen',`${CCT}
FREE AIR|No pneumoperitoneum.
FREE FLUID|No free fluid or collection.
STOMACH AND DUODENUM|Normal. No wall defect.
SMALL BOWEL|Normal in calibre (maximum ___ cm). No transition point, wall thickening or poor enhancement.
APPENDIX|Normal. Diameter is ___ mm. No periappendiceal stranding.
COLON|Normal in calibre and wall thickness. No diverticulitis or mass.
MESENTERY AND VESSELS|Superior mesenteric artery and vein are patent. No mesenteric stranding, swirl or pneumatosis.
${CUP}
KIDNEYS|Both kidneys are normal. No calculus or hydronephrosis.
${CBL}
PELVIS|Pelvic organs are normal.
${BONEN}
${LB}
!No CT evidence of perforation, bowel obstruction, appendicitis or bowel ischaemia.`,'For obstruction state level, transition point, cause and whether there are signs of closed loop or strangulation. For possible abdominal tuberculosis mention ileocaecal changes, necrotic nodes and peritoneal thickening.');
CT(AB,'CECT abdomen, trauma',`${CCT}
ACTIVE BLEEDING|No contrast extravasation or pseudoaneurysm.
HAEMOPERITONEUM|No free fluid.
LIVER|Intact. No laceration or haematoma.
SPLEEN|Intact. No laceration or haematoma.
PANCREAS|Intact. No peripancreatic fluid.
KIDNEYS|Both kidneys are intact with normal enhancement. No perinephric haematoma or urinary leak.
ADRENALS|No haematoma.
BOWEL AND MESENTERY|No wall thickening, free air or mesenteric haematoma.
URINARY BLADDER|Intact. No extravasation.
${VES}
PELVIS AND SPINE|No fracture. Vertebral heights are maintained.
LUNG BASES|No pneumothorax, haemothorax or contusion.
!No acute traumatic visceral injury detected in the abdomen and pelvis.`,'Give the AAST 2018 grade for solid organ injury and state active bleeding first.');
CT(AB,'Triphasic CT liver',`TECHNIQUE|Plain, late arterial, portal venous and delayed phases of the abdomen were obtained after IV non-ionic contrast.
LIVER|Normal in size (___ cm) with smooth outline and normal attenuation.
FOCAL LESIONS|No focal lesion in any phase. No arterial phase hyperenhancement or washout.
PORTAL VEIN|Patent and normal in calibre (___ mm). No thrombus or cavernous change.
HEPATIC VEINS AND IVC|Patent.
HEPATIC ARTERY|Normal branching.
BILIARY SYSTEM|Not dilated. Gall bladder is normal.
PORTAL HYPERTENSION|No collaterals, splenomegaly or ascites.
SPLEEN|Normal in size (___ cm).
PANCREAS, ADRENALS AND KIDNEYS|Normal.
${NODES}
${LB}
!No focal liver lesion detected.
!No CT sign of chronic liver disease or portal hypertension.`,'Use LI-RADS only when the patient has cirrhosis, chronic hepatitis B, or current or prior hepatocellular carcinoma. Give segment, size and behaviour in each phase.');
CT(AB,'CT pancreas protocol',`TECHNIQUE|Plain, pancreatic and portal venous phases of the abdomen were obtained after IV non-ionic contrast.
PANCREAS|Normal in size, outline and enhancement. No mass, necrosis or calcification.
MAIN PANCREATIC DUCT|Not dilated (___ mm).
PERIPANCREATIC REGION|No fat stranding or fluid collection.
BILIARY SYSTEM|Common bile duct is not dilated (___ mm). Gall bladder is normal.
COELIAC AXIS, SMA AND HEPATIC ARTERY|Normal. No encasement.
SMV, PORTAL AND SPLENIC VEINS|Patent. No thrombosis or narrowing.
LIVER|No focal lesion.
SPLEEN|Normal.
BOWEL|Duodenum, stomach and colon are normal.
${NODES}
${FLUID}
${LB}
!Normal pancreas. No mass or evidence of pancreatitis.`,'For pancreatitis state interstitial or necrotising type, collections by revised Atlanta terms, vascular complications and the modified CT severity index. For a mass state vessel contact in degrees.');
CT(AB,'CT urography',`TECHNIQUE|Plain, nephrographic and excretory phases were obtained after IV non-ionic contrast.
${CKID('RIGHT')}
${CKID('LEFT')}
RIGHT PELVICALYCEAL SYSTEM AND URETER|Prompt excretion. Normal in calibre throughout. No filling defect or stricture.
LEFT PELVICALYCEAL SYSTEM AND URETER|Prompt excretion. Normal in calibre throughout. No filling defect or stricture.
URINARY BLADDER|Well distended with smooth normal wall. No mass, calculus or filling defect.
ADRENALS|Normal.
${PRO}
${NODES}
OTHER ORGANS|Visualised liver, spleen and pancreas are normal.
${BONEN}
!Normal CT urography. No calculus, obstruction or urothelial lesion detected.
#Small bladder lesions can be missed on CT. Cystoscopy is advised if haematuria persists.`,FEM+' For a calculus give site, three dimensions, HU and degree of hydronephrosis.');
CT(AB,'CT renal mass protocol',`TECHNIQUE|Plain, corticomedullary, nephrographic and excretory phases were obtained after IV non-ionic contrast.
${CKID('RIGHT')}
${CKID('LEFT')}
FOCAL LESIONS|No solid or cystic renal lesion.
COLLECTING SYSTEMS|Normal on both sides.
RENAL VEINS AND IVC|Patent. No thrombus.
RENAL ARTERIES|Single artery on each side.
PERINEPHRIC SPACE|Clear.
ADRENALS|Normal.
${NODES}
LIVER AND LUNG BASES|No focal lesion.
${BONEN}
!No renal mass detected.`,'For a cystic mass give the Bosniak 2019 class and its reason. For a solid mass give size, HU in each phase, exophytic part, sinus and vein invasion.');
CT(AB,'CT adrenal protocol',`TECHNIQUE|Plain, portal venous and 15 minute delayed phases through the adrenals were obtained.
RIGHT ADRENAL|Normal in size and configuration. No nodule.
LEFT ADRENAL|Normal in size and configuration. No nodule.
KIDNEYS|Normal.
LIVER, SPLEEN AND PANCREAS|Normal.
${NODES}
${VES}
!Both adrenals are normal.`,'For a nodule give size, plain HU, washout percentages, macroscopic fat and change since any earlier study.');
CT(AB,'CT enterography',`TECHNIQUE|Study was performed after oral neutral contrast and IV non-ionic contrast in the enteric phase.
SMALL BOWEL DISTENSION|Adequate.
JEJUNUM AND ILEUM|Normal in wall thickness, fold pattern and enhancement. No stricture.
TERMINAL ILEUM AND ILEOCAECAL JUNCTION|Normal. Wall thickness is ___ mm.
COLON|Normal.
APPENDIX|Normal.
MESENTERY|No comb sign, fat proliferation or stranding.
FISTULA OR ABSCESS|None.
LYMPH NODES|No enlarged or necrotic mesenteric lymph node.
PERITONEUM|No thickening, nodularity or free fluid.
SOLID ORGANS|Normal.
SACROILIAC JOINTS|Normal.
!No CT evidence of active small bowel inflammation or stricture.`,'When ileocaecal disease is present, list features favouring tuberculosis and features favouring Crohn disease.');
CT(AB,'CECT pelvis, female',`${CCT}
UTERUS|Normal in size (___ x ___ cm) and enhancement. No focal lesion.
CERVIX AND VAGINA|Normal.
RIGHT OVARY|Normal.
LEFT OVARY|Normal.
ADNEXA|No mass.
${CBL}
RECTUM AND SIGMOID COLON|Normal.
PARAMETRIUM AND PELVIC SIDE WALLS|Clear.
LYMPH NODES|No enlarged pelvic or para-aortic lymph node.
PERITONEUM|No free fluid, thickening or nodularity.
${BONEN}
!No significant abnormality detected in the pelvis.
#MRI is better for local staging of uterine and cervical tumours.`);
CT(AB,'CT hernia assessment',`TECHNIQUE|Sections were obtained at rest and during the Valsalva manoeuvre with multiplanar reformations.
ANTERIOR ABDOMINAL WALL|No defect. Recti are normal with no divarication.
RIGHT GROIN|No inguinal or femoral hernia.
LEFT GROIN|No inguinal or femoral hernia.
DIAPHRAGM|No hiatus hernia.
BOWEL|Normal in calibre. No obstruction.
OTHER ORGANS|No gross abnormality in the visualised sections.
${FLUID}
!No hernia detected.`,'For a hernia give site, defect size in two dimensions, contents, reducibility and signs of obstruction or strangulation.');

/* ---------- CT: angiography ---------- */
const AN='Angiography';
CT(AN,'CT aortogram, thoracic and abdominal',`TECHNIQUE|Plain and arterial phases of the entire aorta were obtained after IV non-ionic contrast.
AORTIC ROOT AND ASCENDING AORTA|Maximum diameter is ___ mm. No aneurysm or dissection.
AORTIC ARCH|Normal. Great vessel origins are patent.
DESCENDING THORACIC AORTA|Maximum diameter is ___ mm. No dissection or intramural haematoma.
ABDOMINAL AORTA|Maximum diameter is ___ mm. No aneurysm, thrombus or leak.
VISCERAL ARTERIES|Coeliac axis, superior mesenteric, renal and inferior mesenteric arteries are patent.
ILIAC ARTERIES|Normal on both sides.
PERICARDIUM AND PLEURA|No effusion.
LUNGS|Clear.
ABDOMINAL ORGANS|Normal perfusion.
BONES|Normal.
!No aortic aneurysm, dissection or intramural haematoma detected.`,'For dissection state Stanford type, entry tear, extent, branch involvement, organ perfusion, pericardial fluid and rupture, and mark it for urgent communication.');
for(const[t,a]of[['CT angiography, lower limbs',['AORTA AND ILIAC ARTERIES|Infrarenal aorta, common, external and internal iliac arteries are patent on both sides.',...['RIGHT','LEFT'].flatMap(k=>[`${k} FEMORAL AND POPLITEAL ARTERIES|Common femoral, profunda femoris, superficial femoral and popliteal arteries are patent. No significant stenosis.`,`${k} INFRAPOPLITEAL ARTERIES|Three vessel run-off to the foot.`])]],
['CT angiography, upper limb',['ARCH AND SUBCLAVIAN ARTERY|Normal. No stenosis or compression at the thoracic outlet.','AXILLARY AND BRACHIAL ARTERIES|Patent and normal in calibre.','RADIAL AND ULNAR ARTERIES|Patent up to the wrist.','PALMAR ARCHES|Visualised arches are opacified.']]])
CT(AN,t,`${ANG}
${a.join('\n')}
COLLATERALS|None.
SOFT TISSUES AND BONES|Normal.
!No significant arterial stenosis or occlusion detected.`,'For each lesion give vessel, segment length, percentage stenosis or occlusion, and the level of reformation.');
CT(AN,'CT renal angiography, donor workup',`${ANG}
RIGHT KIDNEY|Right kidney measures ___ x ___ cm. No calculus, mass or hydronephrosis.
LEFT KIDNEY|Left kidney measures ___ x ___ cm. No calculus, mass or hydronephrosis.
RIGHT RENAL ARTERY|Single artery. Distance from ostium to first branch is ___ mm. No stenosis.
LEFT RENAL ARTERY|Single artery. Distance from ostium to first branch is ___ mm. No stenosis.
RIGHT RENAL VEIN|Single vein. Length is ___ mm.
LEFT RENAL VEIN|Single preaortic vein. Length is ___ mm.
COLLECTING SYSTEMS|Single pelvicalyceal system and ureter on each side.
${VES}
OTHER ORGANS|No significant abnormality.
!Normal renal vascular anatomy with a single artery and vein on each side.`);
CT(AN,'CT mesenteric angiography',`${ANG}
COELIAC AXIS|Patent. No significant stenosis.
SUPERIOR MESENTERIC ARTERY|Patent up to its distal branches. No filling defect.
INFERIOR MESENTERIC ARTERY|Patent.
MESENTERIC AND PORTAL VEINS|Patent. No thrombus.
BOWEL|Normal wall thickness and enhancement. No pneumatosis.
ACTIVE BLEEDING|No intraluminal contrast extravasation.
SOLID ORGANS|Normal perfusion.
${FLUID}
!No mesenteric vascular occlusion or active gastrointestinal bleeding detected.`,'Occlusion or active bleeding needs urgent communication.');

/* ---------- CT: spine, bones and joints ---------- */
const SP='Spine, bones and joints';
for(const[t,h,lv,x]of[['CT cervical spine','CRANIOVERTEBRAL JUNCTION|Atlanto-dental interval is ___ mm. Occipital condyles, C1 and dens are intact.',['C2-C3','C3-C4','C4-C5','C5-C6','C6-C7'],'Cervical lordosis is maintained.'],['CT dorsal spine','COSTOVERTEBRAL JOINTS|Normal.',['DISC LEVELS'],'Dorsal kyphosis is maintained.'],['CT lumbosacral spine','SACROILIAC JOINTS|Normal on both sides.',['L1-L2','L2-L3','L3-L4','L4-L5','L5-S1'],'Lumbar lordosis is maintained.']])
CT(SP,t,`${NCT}
ALIGNMENT|${x} No listhesis.
VERTEBRAE|Vertebral body heights are maintained. No fracture, lytic or sclerotic lesion.
POSTERIOR ELEMENTS|Pedicles, laminae, facets and spinous processes are intact.
${h}
${lv.map(l=>l+'|No significant disc bulge, canal or foraminal narrowing.').join('\n')}
SPINAL CANAL|Normal in calibre.
PARASPINAL SOFT TISSUES|Normal. No collection.
!No fracture, malalignment or significant degenerative change detected.
#CT has limited sensitivity for cord, ligament and marrow lesions. MRI is advised if there is neurological deficit.`,PLAIN+' For trauma state fracture type, retropulsion in mm and canal compromise.');
CT(SP,'CT pelvis and hips',`${NCT}
PELVIC RING|Iliac bones, pubic rami, symphysis and sacrum are intact.
ACETABULA|Intact on both sides.
RIGHT HIP|Femoral head is spherical and normally located. Joint space is maintained.
LEFT HIP|Femoral head is spherical and normally located. Joint space is maintained.
PROXIMAL FEMORA|No fracture.
SACROILIAC JOINTS|Normal.
SOFT TISSUES|No haematoma or joint effusion.
PELVIC ORGANS|No gross abnormality.
!No fracture or dislocation detected in the pelvis and hips.
#MRI is advised for suspected occult fracture or early avascular necrosis.`,PLAIN);
for(const[t,a,q]of[['CT shoulder','HUMERAL HEAD|Normal in contour. No Hill-Sachs defect.\nGLENOID|Normal. No bony Bankart lesion or bone loss.\nSCAPULA AND CLAVICLE|Intact.\nACROMIOCLAVICULAR JOINT|Normal.','For instability give glenoid bone loss percentage.'],['CT elbow','DISTAL HUMERUS|Intact.\nRADIAL HEAD AND NECK|Intact.\nPROXIMAL ULNA|Olecranon and coronoid are intact.','' ],['CT wrist and hand','DISTAL RADIUS AND ULNA|Intact. Articular surface is congruent.\nCARPAL BONES|Scaphoid and other carpal bones are intact. Carpal alignment is normal.\nMETACARPALS AND PHALANGES|Intact.','For distal radius fracture give articular step and gap in mm.'],['CT knee','DISTAL FEMUR|Intact.\nTIBIAL PLATEAU|Intact. No articular depression.\nPATELLA|Intact and normally placed.\nPROXIMAL FIBULA|Intact.','For plateau fracture give Schatzker type, depression in mm and column involvement.'],['CT ankle and foot','DISTAL TIBIA AND FIBULA|Intact. Ankle mortise is congruent.\nTALUS|Intact.\nCALCANEUS|Intact. Bohler angle is ___ degrees.\nMIDFOOT|Tarsal bones and Lisfranc alignment are normal.\nFOREFOOT|Intact.','For calcaneal fracture give posterior facet involvement and Sanders type.']])
CT(SP,t,`${NCT}
SIDE|___
${a}
JOINT|Normal alignment and joint space. No loose body or effusion.
BONE DENSITY|Normal. No lytic or sclerotic lesion.
SOFT TISSUES|No haematoma or foreign body.
!No fracture or dislocation detected.
#Ligament, tendon and marrow injuries are better seen on MRI.`,PLAIN+' '+q);
CT(SP,'CT bone lesion',`${CCT}
SITE AND SIZE|No focal bone lesion.
MATRIX AND MARGIN|Not applicable.
CORTEX AND PERIOSTEUM|Intact. No periosteal reaction.
SOFT TISSUE COMPONENT|None.
NEUROVASCULAR BUNDLE|Normal.
ADJACENT JOINT|Normal.
PATHOLOGICAL FRACTURE|None.
OTHER BONES|No other lesion in the visualised region.
!No focal bone lesion detected.`,'Give site within the bone, zone of transition, matrix, cortical breach and differential diagnosis with age.');

/* ---------- CT: whole body and procedures ---------- */
const WB='Whole body and procedures';
CT(WB,'CT polytrauma, whole body',`TECHNIQUE|Plain study of the head and cervical spine, followed by contrast study of the thorax, abdomen and pelvis.
LIFE THREATENING FINDINGS|None.
HEAD|No intracranial haemorrhage, midline shift or skull fracture.
FACE|No fracture.
CERVICAL SPINE|Normal alignment. No fracture.
THORAX|No pneumothorax, haemothorax, contusion or aortic injury.
ABDOMEN|No solid organ injury, free fluid or free air.
PELVIS|No fracture or active bleeding.
DORSOLUMBAR SPINE|No fracture.
VISUALISED LIMBS|No fracture.
!No acute traumatic injury detected.`,'List life threatening findings first. Give AAST 2018 grades for solid organ injury.');
CT(WB,'CECT oncology follow-up',`${CCT}
COMPARISON|Compared with study dated ___.
PRIMARY SITE|No residual or recurrent mass.
TARGET LESIONS|None.
LYMPH NODES|No significantly enlarged lymph node.
LUNGS AND PLEURA|No nodule or effusion.
LIVER|No focal lesion.
ADRENALS|Normal.
PERITONEUM|No free fluid or nodularity.
BONES|No lytic or sclerotic lesion.
OTHER FINDINGS|None.
!No evidence of recurrent or metastatic disease in the visualised regions.`,'For measurable disease list each target lesion with present and earlier size, sum of diameters and percentage change. State RECIST 1.1 response only if earlier measurements are given.');
CT(WB,'CT guided biopsy, procedure note',`INDICATION|___
CONSENT|Written informed consent was obtained after explaining the risks and alternatives.
COAGULATION|INR ___. Platelet count ___.
TARGET|___
PROCEDURE|Under aseptic precautions and local anaesthesia, the lesion was targeted under CT guidance with a ___ G needle.
SAMPLES|___ cores were obtained and sent for ___.
POST PROCEDURE SCAN|No haematoma or pneumothorax.
CONDITION|Patient tolerated the procedure well. Vitals were stable.
ADVICE|Observation for ___ hours. Report immediately for pain, breathlessness or bleeding.
!CT guided biopsy performed without immediate complication.`);

/* ---------- USG: abdomen ---------- */
const UA='Abdomen and KUB';
const UL='LIVER|Normal in size (___ cm) and echotexture. No focal lesion. Intrahepatic biliary radicles are not dilated.\nPORTAL VEIN|Normal in calibre (___ mm).\nGALL BLADDER|Well distended with normal wall thickness. No calculus, sludge or pericholecystic fluid.\nCOMMON BILE DUCT|Not dilated (___ mm).\nPANCREAS|Visualised part is normal in size and echotexture.\nSPLEEN|Normal in size (___ cm) and echotexture.',
UK=['RIGHT','LEFT'].map(k=>`${k} KIDNEY|Measures ___ x ___ cm. Normal cortical echogenicity with maintained corticomedullary differentiation. No calculus or hydronephrosis.`).join('\n'),
UB='URINARY BLADDER|Well distended with normal wall thickness. No calculus or mass.',
UPR='PROSTATE|Measures ___ x ___ x ___ cm, volume ___ cc. Normal in echotexture.',
UUT='UTERUS|Anteverted. Measures ___ x ___ x ___ cm. Normal myometrial echotexture.\nENDOMETRIUM|Measures ___ mm in thickness.\nRIGHT OVARY|Measures ___ x ___ x ___ cm. Normal.\nLEFT OVARY|Measures ___ x ___ x ___ cm. Normal.\nADNEXA|No adnexal mass.',
UF='PERITONEUM|No free fluid.\nBOWEL AND NODES|Visualised bowel loops are normal. No enlarged lymph node.';
US(UA,'USG whole abdomen, male',`${UL}
${UK}
${UB}
${UPR}
${UF}
!No significant sonographic abnormality detected.`,'','USG whole abdomen');
US(UA,'USG whole abdomen, female',`${UL}
${UK}
${UB}
${UUT}
POUCH OF DOUGLAS|No free fluid.
${UF}
!No significant sonographic abnormality detected.`,'','USG whole abdomen');
US(UA,'USG upper abdomen',`${UL}
${UK}
AORTA AND IVC|Normal in calibre.
${UF}
!No significant sonographic abnormality detected in the upper abdomen.`);
US(UA,'USG KUB with post void residue',`${UK}
URETERS|Not dilated on either side.
${UB}
VESICOURETERIC JUNCTIONS|No calculus. Ureteric jets are seen on both sides.
${UPR}
RESIDUAL URINE|Prevoid volume is ___ cc. Post void residue is ___ cc.
!Normal study of the kidneys, ureters and bladder.
!No significant post void residue.
#Small ureteric calculi may not be visible on USG. NCCT KUB is advised if clinically suspected.`,FEM);
US(UA,'USG right iliac fossa, appendix',`APPENDIX|Visualised. Outer diameter is ___ mm. Compressible with normal wall.
APPENDICOLITH|None.
PERIAPPENDICEAL REGION|No echogenic fat, fluid or collection.
PROBE TENDERNESS|Absent.
ILEOCAECAL REGION|Normal wall thickness.
MESENTERIC NODES|No significantly enlarged node.
RIGHT KIDNEY AND URETER|No calculus or hydronephrosis.
PELVIS|No free fluid or adnexal mass.
!No sonographic evidence of acute appendicitis.
#A non visualised appendix does not exclude appendicitis. Clinical correlation is advised, with CT if suspicion persists.`,'If the appendix was not seen, say so plainly and do not call it normal.');
US(UA,'USG FAST and eFAST',`PERICARDIUM|No pericardial effusion.
RIGHT UPPER QUADRANT|No free fluid in Morison pouch.
LEFT UPPER QUADRANT|No perisplenic free fluid.
PELVIS|No free fluid.
RIGHT HEMITHORAX|Lung sliding is present. No pneumothorax or haemothorax.
LEFT HEMITHORAX|Lung sliding is present. No pneumothorax or haemothorax.
!Negative eFAST study.
#A negative FAST does not exclude solid organ, bowel or retroperitoneal injury. CT is advised as clinically indicated.`);
US(UA,'USG liver and portal Doppler',`LIVER|Normal in size (___ cm) with smooth surface and normal echotexture. No focal lesion.
PORTAL VEIN|Calibre is ___ mm. Patent with hepatopetal flow. Mean velocity is ___ cm/s.
SPLENIC AND SUPERIOR MESENTERIC VEINS|Patent.
HEPATIC VEINS|Patent with triphasic waveform.
INFERIOR VENA CAVA|Patent.
HEPATIC ARTERY|Normal waveform. Resistive index is ___.
COLLATERALS|None seen.
SPLEEN|Measures ___ cm.
ASCITES|None.
!Normal portal venous system with hepatopetal flow.
!No sonographic sign of portal hypertension.`);
US(UA,'USG renal artery Doppler',`RIGHT KIDNEY|Measures ___ x ___ cm. Normal cortical thickness and echogenicity.
LEFT KIDNEY|Measures ___ x ___ cm. Normal cortical thickness and echogenicity.
AORTA|Peak systolic velocity is ___ cm/s.
RIGHT RENAL ARTERY|Peak systolic velocity is ___ cm/s. Renal to aortic ratio is ___.
LEFT RENAL ARTERY|Peak systolic velocity is ___ cm/s. Renal to aortic ratio is ___.
INTRARENAL ARTERIES|Normal upstroke on both sides. Resistive index: right ___, left ___.
RENAL VEINS|Patent on both sides.
!No sonographic evidence of haemodynamically significant renal artery stenosis.`);
US(UA,'USG renal transplant with Doppler',`TRANSPLANT KIDNEY|Situated in the ___ iliac fossa. Measures ___ x ___ cm. Normal cortical echogenicity and corticomedullary differentiation.
COLLECTING SYSTEM|No hydronephrosis.
PERIGRAFT REGION|No collection.
MAIN RENAL ARTERY|Patent. Peak systolic velocity at the anastomosis is ___ cm/s.
INTRARENAL ARTERIES|Normal waveform. Resistive index is ___.
RENAL VEIN|Patent.
URINARY BLADDER|Normal.
!Normal transplant kidney with normal perfusion.`);

/* ---------- USG: obstetric ---------- */
const OB='Obstetric';
US(OB,'USG early pregnancy, dating',`LMP|___. Gestational age by LMP is ___ weeks ___ days.
ROUTE|Transabdominal and transvaginal.
UTERUS|Single intrauterine gestational sac. Mean sac diameter is ___ mm.
YOLK SAC|Seen. Measures ___ mm.
EMBRYO|Crown rump length is ___ mm.
CARDIAC ACTIVITY|Present. Heart rate is ___ bpm.
SUBCHORIONIC REGION|No subchorionic haematoma.
CERVIX|Internal os is closed.
ADNEXA|Both ovaries are normal. No adnexal mass.
POUCH OF DOUGLAS|No free fluid.
!Single intrauterine pregnancy with cardiac activity, corresponding to ___ weeks ___ days.
!Estimated due date by USG is ___.`,'Use "early pregnancy loss" and not "pregnancy failure". Diagnose it only with crown rump length of 7 mm or more without cardiac activity, or mean sac diameter of 25 mm or more without an embryo, on transvaginal scan. Otherwise advise a repeat scan. If no intrauterine sac is seen, use pregnancy of unknown location and look for ectopic pregnancy.');
US(OB,'USG 11 to 13+6 weeks, NT scan',`LMP|___. Gestational age by LMP is ___ weeks ___ days.
FOETUS|Single intrauterine foetus with cardiac activity. Heart rate is ___ bpm.
CROWN RUMP LENGTH|___ mm, corresponding to ___ weeks ___ days.
NUCHAL TRANSLUCENCY|___ mm.
NASAL BONE|Present.
DUCTUS VENOSUS|Positive a wave.
TRICUSPID FLOW|No regurgitation.
EARLY ANATOMY|Skull, midline falx, stomach, bladder, abdominal wall and four limbs are seen and appear normal.
PLACENTA|___ in position.
LIQUOR|Normal for gestation.
CERVIX|Length is ___ mm. Internal os is closed.
UTERINE ARTERIES|Mean pulsatility index is ___.
ADNEXA|Normal.
!Single intrauterine pregnancy of ___ weeks ___ days with cardiac activity.
!Nuchal translucency is within normal limits for crown rump length.
#This is a screening test. Correlation with maternal serum markers is advised. A detailed anomaly scan is advised at 18 to 22 weeks.`);
US(OB,'USG level II anomaly scan',`GESTATIONAL AGE|By LMP ___ weeks ___ days. By earliest scan ___ weeks ___ days.
FOETUS|Single intrauterine foetus in ___ presentation. Cardiac activity and movements are present. Heart rate is ___ bpm.
BIOMETRY|BPD ___ mm, HC ___ mm, AC ___ mm, FL ___ mm. Estimated foetal weight is ___ g.
HEAD AND BRAIN|Skull, midline, cavum septi pellucidi, thalami and choroid plexuses are normal. Lateral ventricle ___ mm, cerebellum ___ mm, cisterna magna ___ mm.
FACE|Orbits, nasal bone, lips and profile are normal.
NECK|Normal. Nuchal fold is ___ mm.
SPINE|Normal in sagittal, coronal and transverse views. Overlying skin is intact.
THORAX|Lungs and diaphragm are normal.
HEART|Normal situs. Four chamber view, both outflow tracts and three vessel view are normal.
ABDOMEN|Stomach bubble, abdominal wall and cord insertion are normal. Bowel is normal.
KIDNEYS AND URINARY BLADDER|Both kidneys and bladder are seen and normal.
LIMBS|Long bones of all four limbs, hands and feet are seen and normal.
UMBILICAL CORD|Three vessels are seen.
PLACENTA|___, clear of the internal os.
LIQUOR|Adequate. Amniotic fluid index is ___ cm.
CERVIX|Length is ___ mm. Internal os is closed.
!Single intrauterine pregnancy of ___ weeks ___ days with cardiac activity.
!No gross structural anomaly detected in this study.
#Not all anomalies can be detected on USG. Detection depends on gestational age, foetal position, liquor and maternal build. Foetal echocardiography is advised where indicated.`,'List every structure that could not be seen as "not adequately seen", never as normal.');
US(OB,'USG growth scan',`GESTATIONAL AGE|By earliest scan ___ weeks ___ days.
FOETUS|Single intrauterine foetus in ___ presentation. Cardiac activity is present. Heart rate is ___ bpm.
BIOMETRY|BPD ___ mm, HC ___ mm, AC ___ mm, FL ___ mm.
ESTIMATED FOETAL WEIGHT|___ g, ___ percentile for gestational age.
INTERVAL GROWTH|___
PLACENTA|___, clear of the internal os. Grade ___.
LIQUOR|Adequate. Amniotic fluid index is ___ cm.
FOETAL MOVEMENTS AND TONE|Normal.
UMBILICAL ARTERY DOPPLER|Pulsatility index is ___. Forward end diastolic flow is present.
!Single intrauterine pregnancy of ___ weeks ___ days with cardiac activity in ___ presentation.
!Foetal growth is appropriate for gestational age.
!Liquor is adequate.`,'Date by the earliest reliable scan. Do not change the due date on third trimester measurements.');
US(OB,'USG obstetric Doppler',`GESTATIONAL AGE|By earliest scan ___ weeks ___ days.
FOETUS|Single intrauterine foetus in ___ presentation. Heart rate is ___ bpm. Estimated foetal weight is ___ g.
UMBILICAL ARTERY|Pulsatility index is ___. Forward end diastolic flow is present.
MIDDLE CEREBRAL ARTERY|Pulsatility index is ___. Peak systolic velocity is ___ cm/s.
CEREBROPLACENTAL RATIO|___
DUCTUS VENOSUS|Normal forward a wave.
RIGHT UTERINE ARTERY|Pulsatility index is ___. No notch.
LEFT UTERINE ARTERY|Pulsatility index is ___. No notch.
LIQUOR|Adequate. Amniotic fluid index is ___ cm.
!Normal uteroplacental and foetoplacental Doppler study.`,'Absent or reversed end diastolic flow, or a reversed ductus venosus a wave, needs urgent communication.');
US(OB,'USG biophysical profile',`GESTATIONAL AGE|___ weeks ___ days.
CARDIAC ACTIVITY|Present. Heart rate is ___ bpm.
BREATHING MOVEMENTS|Present. Score 2.
GROSS BODY MOVEMENTS|Present. Score 2.
TONE|Normal. Score 2.
LIQUOR|Deepest vertical pocket is ___ cm. Score 2.
PLACENTA|Clear of the internal os.
!Biophysical score is 8 / 8 without non stress test.`);
US(OB,'USG twin pregnancy',`GESTATIONAL AGE|___ weeks ___ days.
CHORIONICITY AND AMNIONICITY|___ chorionic, ___ amniotic. Dividing membrane is seen.
TWIN A|___ presentation. Cardiac activity present, ___ bpm. BPD ___ mm, HC ___ mm, AC ___ mm, FL ___ mm. Estimated foetal weight is ___ g. Deepest vertical pocket is ___ cm.
TWIN B|___ presentation. Cardiac activity present, ___ bpm. BPD ___ mm, HC ___ mm, AC ___ mm, FL ___ mm. Estimated foetal weight is ___ g. Deepest vertical pocket is ___ cm.
WEIGHT DISCORDANCE|___ %.
DOPPLER|Umbilical artery flow is normal in both.
PLACENTA|___
CERVIX|Length is ___ mm.
!Twin intrauterine pregnancy of ___ weeks ___ days with cardiac activity in both foetuses.
!No significant growth discordance.`,'Chorionicity is best decided before 14 weeks. For monochorionic twins look for signs of twin to twin transfusion.');
US(OB,'USG cervical length',`ROUTE|Transvaginal with empty bladder.
CERVICAL LENGTH|Shortest of three measurements is ___ mm.
INTERNAL OS|Closed. No funnelling.
CANAL|Normal. No membranes in the canal.
PLACENTA|Clear of the internal os.
CARDIAC ACTIVITY|Present. Heart rate is ___ bpm.
!Normal cervical length with closed internal os.`);

/* ---------- USG: gynaecology ---------- */
const GY='Gynaecology';
US(GY,'USG pelvis, transabdominal',`${UB}
${UUT}
POUCH OF DOUGLAS|No free fluid.
!No significant sonographic abnormality detected in the pelvis.`);
US(GY,'USG pelvis, transvaginal',`UTERUS|Anteverted. Measures ___ x ___ x ___ cm. Normal myometrial echotexture. No fibroid. Junctional zone is regular.
ENDOMETRIUM|Measures ___ mm. Homogeneous with regular margin. No focal lesion or cavity fluid.
CERVIX|Normal.
RIGHT OVARY|Measures ___ x ___ x ___ cm, volume ___ cc. Normal follicular pattern.
LEFT OVARY|Measures ___ x ___ x ___ cm, volume ___ cc. Normal follicular pattern.
ADNEXA|No adnexal mass or hydrosalpinx.
SLIDING SIGN|Positive.
POUCH OF DOUGLAS|No free fluid.
!No significant sonographic abnormality detected in the pelvis.`,'For fibroids give FIGO type, size and site. For an adnexal lesion give size, solid parts, septa, papillary projections, colour flow and O-RADS category if the features are given. Correlate endometrial thickness with menopausal status and bleeding.');
US(GY,'USG follicular study',`LMP|___
${[1,2,3].map(i=>`VISIT ${i}|Day ___. Right dominant follicle ___ mm. Left dominant follicle ___ mm. Endometrium ___ mm. Free fluid: ___.`).join('\n')}
OVULATION|___
!Follicular study as tabulated above.`);
/* ---------- USG: small parts ---------- */
const SM='Small parts and breast';
US(SM,'USG thyroid',`RIGHT LOBE|Measures ___ x ___ x ___ cm. Normal echotexture. No nodule.
LEFT LOBE|Measures ___ x ___ x ___ cm. Normal echotexture. No nodule.
ISTHMUS|Measures ___ mm in thickness. Normal.
VASCULARITY|Normal.
NODULES|None.
CERVICAL NODES|No suspicious cervical lymph node.
TRACHEA|Midline.
!Normal thyroid gland.`,'For each nodule give lobe, size in three planes, composition, echogenicity, shape, margin, echogenic foci, total points and ACR TI-RADS level with recommendation.');
US(SM,'USG neck',`THYROID|Normal in size and echotexture. No nodule.
PAROTID GLANDS|Normal on both sides.
SUBMANDIBULAR GLANDS|Normal on both sides.
RIGHT CERVICAL NODES|No enlarged or suspicious lymph node.
LEFT CERVICAL NODES|No enlarged or suspicious lymph node.
VESSELS|Carotid arteries and internal jugular veins are patent.
SOFT TISSUES|No mass or collection.
!No significant sonographic abnormality detected in the neck.`,'For nodes give level, short axis, fatty hilum, shape, necrosis and vascular pattern.');
US(SM,'USG both breasts',`BREAST COMPOSITION|___
RIGHT BREAST|Normal fibroglandular tissue. No solid or cystic lesion. No dilated duct.
LEFT BREAST|Normal fibroglandular tissue. No solid or cystic lesion. No dilated duct.
NIPPLE AND SKIN|Normal on both sides.
RIGHT AXILLA|No suspicious lymph node.
LEFT AXILLA|No suspicious lymph node.
!No significant sonographic abnormality in either breast. BI-RADS 1.
#Mammography is advised as per age and risk. A normal scan does not exclude malignancy in a palpable lump.`,'For a mass give clock position, distance from nipple, size, shape, orientation, margin, echo pattern, posterior features, vascularity and BI-RADS category with advice.');
US(SM,'USG scrotum with Doppler',`RIGHT TESTIS|Measures ___ x ___ x ___ cm. Normal echotexture and vascularity. No focal lesion.
LEFT TESTIS|Measures ___ x ___ x ___ cm. Normal echotexture and vascularity. No focal lesion.
RIGHT EPIDIDYMIS|Normal.
LEFT EPIDIDYMIS|Normal.
HYDROCELE|None.
RIGHT PAMPINIFORM PLEXUS|Maximum vein calibre is ___ mm. No reflux on Valsalva.
LEFT PAMPINIFORM PLEXUS|Maximum vein calibre is ___ mm. No reflux on Valsalva.
INGUINAL REGIONS|No hernia.
!Normal scrotal study with normal flow in both testes.`,'Absent or reduced testicular flow suggests torsion and needs urgent communication.');
US(SM,'USG inguinal region, hernia',`RIGHT INGUINAL REGION|No hernia at rest or on Valsalva.
LEFT INGUINAL REGION|No hernia at rest or on Valsalva.
FEMORAL CANALS|No hernia.
LYMPH NODES|No significantly enlarged node.
VESSELS|Normal.
SPERMATIC CORDS|Normal.
!No inguinal or femoral hernia detected.`,'For a hernia give type, defect size, contents, peristalsis, reducibility and vascularity.');
US(SM,'USG soft tissue swelling',`SITE|___
LESION|No solid or cystic lesion at the site of concern.
PLANE|Skin, subcutaneous fat and muscle are normal.
VASCULARITY|Normal.
ADJACENT VESSELS AND BONE|Normal.
REGIONAL NODES|No enlarged lymph node.
!No focal lesion detected at the site of clinical concern.`,'Give size in three planes, depth from skin, margins, compressibility and relation to fascia.');
US(SM,'USG orbit, B-scan',`RIGHT EYE|Axial length is ___ mm. Vitreous is clear. Retina and choroid are attached.
LEFT EYE|Axial length is ___ mm. Vitreous is clear. Retina and choroid are attached.
LENS|Normal in position on both sides.
OPTIC NERVE SHEATHS|Diameter 3 mm behind the globe: right ___ mm, left ___ mm.
RETROBULBAR REGION|Normal on both sides.
!No significant sonographic abnormality detected in either eye.`,'Do not press on the globe if rupture is suspected.');

/* ---------- USG: vascular ---------- */
const VD='Vascular Doppler';
US(VD,'USG carotid and vertebral Doppler',`${['RIGHT','LEFT'].map(k=>`${k} COMMON CAROTID ARTERY|Intima media thickness is ___ mm. Peak systolic velocity is ___ cm/s. No plaque.
${k} INTERNAL CAROTID ARTERY|Peak systolic velocity is ___ cm/s. End diastolic velocity is ___ cm/s. No plaque or stenosis.
${k} EXTERNAL CAROTID ARTERY|Normal waveform.
${k} VERTEBRAL ARTERY|Antegrade flow.`).join('\n')}
!No haemodynamically significant carotid stenosis on either side.
!Antegrade flow in both vertebral arteries.`,'Give plaque site, echogenicity and surface, ICA to CCA ratio and the stenosis category used by the laboratory.');
US(VD,'USG venous Doppler, lower limbs',`${['RIGHT','LEFT'].map(k=>`${k} COMMON FEMORAL AND FEMORAL VEINS|Compressible with normal phasic flow and augmentation. No thrombus.
${k} POPLITEAL VEIN|Compressible with normal flow. No thrombus.
${k} CALF VEINS|Visualised veins are compressible.`).join('\n')}
SAPHENOUS VEINS|Compressible on both sides.
SOFT TISSUES|No collection or Baker cyst.
!No evidence of deep vein thrombosis in either lower limb.
#Isolated calf vein thrombosis cannot be fully excluded. Repeat scan in 5 to 7 days is advised if suspicion persists.`,'Acute deep vein thrombosis needs urgent communication. State the most proximal extent.');
US(VD,'USG varicose vein mapping',`SIDE|___
DEEP VEINS|Compressible. No thrombus or reflux.
SAPHENOFEMORAL JUNCTION|Competent. Diameter is ___ mm.
GREAT SAPHENOUS VEIN|Diameter at mid thigh is ___ mm. No reflux.
SAPHENOPOPLITEAL JUNCTION|Competent.
SMALL SAPHENOUS VEIN|Diameter is ___ mm. No reflux.
PERFORATORS|No incompetent perforator.
VARICOSITIES|None.
!No significant superficial or deep venous reflux detected.`,'Test reflux with the patient standing. Reflux is over 0.5 seconds in superficial veins and over 1 second in femoral and popliteal veins. Give perforator distance from the heel or medial malleolus.');
US(VD,'USG arterial Doppler, lower limbs',`${['RIGHT','LEFT'].map(k=>`${k} FEMORAL ARTERIES|Common femoral, profunda and superficial femoral arteries show triphasic flow. Peak systolic velocity is ___ cm/s.
${k} POPLITEAL ARTERY|Triphasic flow.
${k} TIBIAL AND DORSALIS PEDIS ARTERIES|Triphasic flow.`).join('\n')}
PLAQUE|No significant plaque.
!Normal arterial Doppler study of both lower limbs.`,'Grade stenosis by velocity ratio: 2 or more suggests at least 50 percent narrowing.');
US(VD,'USG venous Doppler, upper limb',`SIDE|___
INTERNAL JUGULAR VEIN|Compressible. No thrombus.
SUBCLAVIAN VEIN|Normal phasic flow.
AXILLARY AND BRACHIAL VEINS|Compressible. No thrombus.
CEPHALIC AND BASILIC VEINS|Compressible.
CATHETER|None.
!No evidence of deep vein thrombosis in the upper limb.`);
US(VD,'USG arteriovenous fistula Doppler',`SITE|___
FEEDING ARTERY|Diameter is ___ mm. Peak systolic velocity is ___ cm/s.
ANASTOMOSIS|Peak systolic velocity is ___ cm/s. No significant stenosis.
DRAINING VEIN|Diameter is ___ mm. Depth from skin is ___ mm. No thrombus or stenosis.
FLOW VOLUME|___ ml/min.
COMPLICATIONS|No aneurysm, collection or steal.
!Patent arteriovenous fistula with adequate flow.`);

/* ---------- USG: chest, paediatric, MSK, procedures ---------- */
const PM='Chest, paediatric and musculoskeletal';
US(PM,'USG thorax',`RIGHT PLEURAL SPACE|No pleural effusion.
LEFT PLEURAL SPACE|No pleural effusion.
SEPTATIONS OR ECHOES|None.
UNDERLYING LUNG|No consolidation or collapse. Lung sliding is present.
DIAPHRAGM|Both domes move normally.
PERICARDIUM|No effusion.
!No pleural effusion on either side.`,'Give approximate volume, septations, echoes and a marked safe site only if it was marked.');
US(PM,'USG neonatal cranium',`VENTRICLES|Lateral, third and fourth ventricles are normal in size.
GERMINAL MATRIX|No haemorrhage.
PERIVENTRICULAR WHITE MATTER|Normal echogenicity. No cyst.
BASAL GANGLIA AND THALAMI|Normal.
CORPUS CALLOSUM AND MIDLINE|Normal. No shift.
POSTERIOR FOSSA|Cerebellum and cisterna magna are normal.
EXTRA-AXIAL SPACES|Normal.
DOPPLER|Anterior cerebral artery resistive index is ___.
!No significant abnormality detected on cranial ultrasound.`,'Grade haemorrhage I to IV by the Papile system.');
US(PM,'USG infant hips',`RIGHT HIP|Alpha angle is ___ degrees. Beta angle is ___ degrees. Femoral head coverage is ___ %. Stable on stress.
LEFT HIP|Alpha angle is ___ degrees. Beta angle is ___ degrees. Femoral head coverage is ___ %. Stable on stress.
ACETABULAR ROOF|Well formed on both sides.
!Both hips are mature (Graf type I) and stable.`,'Graf type I needs an alpha angle of 60 degrees or more.');
US(PM,'USG paediatric abdomen',`${UL}
${UK}
${UB}
PYLORUS|Muscle thickness is ___ mm. Channel length is ___ mm. Gastric contents pass freely.
BOWEL|No intussusception. Superior mesenteric vessels are normally related.
APPENDIX|Normal.
MESENTERIC NODES|No significantly enlarged node.
PERITONEUM|No free fluid.
!No significant sonographic abnormality detected.`);
US(PM,'USG shoulder',`SIDE|___
BICEPS TENDON|Normal in position. No effusion or tear.
SUBSCAPULARIS|Intact.
SUPRASPINATUS|Intact with normal echotexture. No tear.
INFRASPINATUS AND TERES MINOR|Intact.
SUBACROMIAL SUBDELTOID BURSA|Not distended.
ACROMIOCLAVICULAR JOINT|Normal.
DYNAMIC STUDY|No impingement.
!Normal ultrasound of the shoulder. Rotator cuff is intact.`,'For a tear give full or partial thickness, size in two planes, retraction and muscle quality.');
US(PM,'USG knee',`SIDE|___
SUPRAPATELLAR BURSA|No effusion or synovial thickening.
QUADRICEPS AND PATELLAR TENDONS|Intact.
COLLATERAL LIGAMENTS|Intact.
POPLITEAL FOSSA|No Baker cyst. Popliteal vessels are patent.
MENISCI|Visualised peripheral parts are normal.
!No significant sonographic abnormality detected in the knee.
#MRI is needed to assess cruciate ligaments and menisci.`);
US(PM,'USG guided aspiration, procedure note',`INDICATION|___
CONSENT|Written informed consent was obtained.
SITE|___
PROCEDURE|Under aseptic precautions and local anaesthesia, a ___ G needle was placed under real time ultrasound guidance.
FLUID|___ ml of ___ fluid was aspirated and sent for ___.
POST PROCEDURE SCAN|No haematoma or other immediate complication.
CONDITION|Patient tolerated the procedure well.
!USG guided aspiration performed without immediate complication.`);

/* ---------- X-ray and MRI ---------- */
add('X-ray','Chest','X-ray chest PA',`LUNG FIELDS|Both lung fields are clear. No focal consolidation, collapse or mass lesion.
COSTOPHRENIC ANGLES|Both costophrenic angles are clear.
HILA|Both hila are normal in size and density.
CARDIAC SHADOW|Cardiothoracic ratio is within normal limits.
TRACHEA AND MEDIASTINUM|Trachea is central. Mediastinal contour is normal.
DIAPHRAGM|Both domes are normal in position and outline.
BONES AND SOFT TISSUES|Visualised bony thorax and soft tissues are normal.
!No significant radiographic abnormality detected.`,'','X-ray chest PA view');
add('MRI','Brain','MRI brain, plain',`CEREBRAL PARENCHYMA|Both cerebral hemispheres show normal signal intensity on T1, T2 and FLAIR sequences. Grey-white matter differentiation is maintained.
DIFFUSION|No area of diffusion restriction is seen.
SUSCEPTIBILITY SEQUENCE|No abnormal blooming is seen.
BASAL GANGLIA AND THALAMI|Normal in signal intensity.
BRAINSTEM AND CEREBELLUM|Normal in morphology and signal intensity.
VENTRICLES AND CISTERNS|Normal in size and configuration. No midline shift.
SELLA|Pituitary gland is normal in size.
VASCULAR FLOW VOIDS|Major intracranial flow voids are preserved.
SINUSES, MASTOIDS AND ORBITS|Visualised parts are normal.
!No significant abnormality detected on this plain MRI study.`,'Use signal intensity terms, never attenuation or density.','MRI brain (plain)');
add('MRI','Spine','MRI lumbosacral spine',`ALIGNMENT|Lumbar lordosis is maintained. No spondylolisthesis.
VERTEBRAE|Normal in height and marrow signal intensity.
INTERVERTEBRAL DISCS|Normal in height and signal intensity.
${['L1-L2','L2-L3','L3-L4','L4-L5','L5-S1'].map(l=>l+'|No disc bulge or neural compression.').join('\n')}
SPINAL CANAL|Normal in calibre. AP diameter at L4-L5 is ___ mm.
CONUS AND CAUDA EQUINA|Conus ends at normal level. Cauda equina nerve roots are normal.
PARASPINAL SOFT TISSUES|Normal. Visualised sacroiliac joints are unremarkable.
!No significant disc herniation or neural compression detected.`,'Use signal intensity terms, never attenuation.');
window.STANDARD=out;
}
