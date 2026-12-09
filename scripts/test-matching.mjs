import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';
const tmp=mkdtempSync(resolve('.matching-tests-'));
try {
 for(const name of ['matching-input-policy','trait-evidence','matching-provider','openai-config','job-categories','recruitment-profile','application-evidence','fixed-match-rules','candidate-assessment','cv-document-path','pdf-cv-source','job-match-criteria','application-followup-rules','queue-application-followups']) {
  let code=ts.transpileModule(readFileSync(`lib/${name}.ts`,'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
  code=code.replace(/from "\.\/([^"]+)"/g,'from "./$1.mjs"');
  writeFileSync(`${tmp}/${name}.mjs`,code);
 }
 const load=name=>import(pathToFileURL(`${tmp}/${name}.mjs`));
 const {assessCandidate,matchingCriteria,candidateSource,criteriaRequiringAi}=await load('candidate-assessment');
 const {missingApplicationCriteria}=await load('application-followup-rules');
 const {verifiedApplicationAnswers}=await load('application-evidence');
 const {emptyRecruitmentProfile,validateRecruitmentProfile,recruitmentProfileSource}=await load('recruitment-profile');
 const expanded=emptyRecruitmentProfile();expanded.availability.days=['sat','sun'];expanded.availability.periods=['evening'];expanded.qualifications.licences=['B-körkort'];expanded.examples=[{strength:'service',context:'Föreningskiosk',action:'Jag tog beställningar och hjälpte besökare.'}];
 assert.ok(recruitmentProfileSource(expanded).includes('Föreningskiosk'));
 assert.throws(()=>validateRecruitmentProfile({...expanded,examples:[{strength:'service',context:'',action:'Påstående'}]}));
 assert.throws(()=>validateRecruitmentProfile({...expanded,availability:{...expanded.availability,startDate:'2026-02-30'}}));
 assert.throws(()=>validateRecruitmentProfile({...expanded,availability:{...expanded.availability,days:['someday']}}));
 const explicit=candidateSource({recruitment_profile:expanded,cv_text:'x'.repeat(14000)});
 assert.ok(explicit.includes('Föreningskiosk'),'Optional structured facts must survive a long CV');
 const explicitResult=assessCandidate(matchingCriteria([{label:'B-körkort',required:true},{label:'Kan arbeta helger',required:true},{label:'Kan arbeta kvällar',required:true},{label:'Social',category:'trait'}]),[],explicit);
 assert.deepEqual(criteriaRequiringAi(matchingCriteria([{label:'B-körkort',required:true},{label:'Kan arbeta helger',required:true},{label:'Social',category:'trait'},{label:'Kassa',category:'trainable'},{label:'React',required:true}]),explicit).map(item=>item.label),['React'],'Only genuinely unresolved model criteria should use AI');
 assert.equal(explicitResult.score,100);assert.equal(explicitResult.coverage,100);assert.equal(explicitResult.criteria[3].status,'unknown','Examples must not certify a personality trait');

 const {fixedCriterionEvidence}=await load('fixed-match-rules');
 const dateSource='Kan börja arbeta: 2026-10-14';
 assert.equal(fixedCriterionEvidence('Kan börja omgående',dateSource,'2026-10-12').status,'unknown');
 assert.equal(fixedCriterionEvidence('Kan börja omgående','Kan börja arbeta: 2026-11-14','2026-10-12').status,'unknown');
 assert.equal(fixedCriterionEvidence('Kan börja senast 2026-10-13',dateSource,'2026-10-12').status,'unfulfilled');
 assert.equal(fixedCriterionEvidence('Kan börja omgående','','2026-10-12').status,'unknown');
 assert.equal(fixedCriterionEvidence('Kan arbeta helger',dateSource,'2026-10-12').status,'unknown');
 assert.equal(fixedCriterionEvidence('Svenska','Språk: Svenska, självuppgiven nivå Flytande').status,'fulfilled');
 const releaseCriteria = matchingCriteria([{label:'Svenska',required:true},{label:'Kan arbeta helger',required:true}]);
 const released = assessCandidate(releaseCriteria, [], candidateSource({cv_structured:{languages:[{name:'Svenska'}]},answers:{q1:'Jag kan jobba på helger.'}}));
 assert.deepEqual(released.criteria.map(item=>item.status),['fulfilled','fulfilled']);
 assert.deepEqual(missingApplicationCriteria(released),[]);
 assert.deepEqual(missingApplicationCriteria(assessCandidate(releaseCriteria,[],candidateSource({cv_structured:{languages:[{name:'Svenska'}]}}))),['Kan arbeta helger']);
 assert.equal(fixedCriterionEvidence('Kan arbeta helger','Tillgängliga veckodagar: Lördag').status,'fulfilled');
 assert.equal(fixedCriterionEvidence('Kan arbeta helger','Ansökningssvar: Jag kan inte jobba på helger.').status,'unfulfilled');
 assert.equal(fixedCriterionEvidence('Flytande svenska','Språk: Svenska').status,'unknown');
 assert.equal(fixedCriterionEvidence('Flytande svenska','languages[0].name: Svenska\nlanguages[0].level: Flytande').status,'fulfilled');
 assert.equal(fixedCriterionEvidence('Flytande svenska','Språk: Svenska, självuppgiven nivå Grundläggande').status,'unfulfilled');
 assert.equal(fixedCriterionEvidence('Svenska','Språk: Svenska, självuppgiven nivå Lite').status,'fulfilled');
 const knownStart=assessCandidate(matchingCriteria([{label:'Kan börja omgående',required:true}]),[],dateSource);
 assert.deepEqual(missingApplicationCriteria(knownStart,[],dateSource),[]);
 const conflictingDates=dateSource+'\nKan börja arbeta: 2026-10-20';
 assert.deepEqual(missingApplicationCriteria(assessCandidate(matchingCriteria([{label:'Kan börja omgående',required:true}]),[],conflictingDates),[],conflictingDates),['Kan börja omgående']);
 assert.deepEqual(missingApplicationCriteria(knownStart,[],dateSource+'\n'+dateSource),[]);
 const startOrSkill=assessCandidate(matchingCriteria([{label:'Startdatum'}, {label:'Starta kassa'}, {label:'Kan börja och jobba helger'}]),[],dateSource);
 assert.deepEqual(missingApplicationCriteria(startOrSkill,[],dateSource),['Starta kassa','Kan börja och jobba helger']);
 const licenceVariants=assessCandidate(matchingCriteria([{label:'B-körkort'}, {label:'Körkort B',required:true},{label:'Truckkort'}]),[], '');
 assert.deepEqual(missingApplicationCriteria(licenceVariants),['Körkort B','Truckkort']);
 assert.deepEqual(missingApplicationCriteria(licenceVariants,['Krav på B-körkort']),['Truckkort']);

 assert.equal(knownStart.criteria[0].evidence,dateSource);
 assert.equal(fixedCriterionEvidence('Kan börja omgående','Kan börja arbeta: 2026-10-11','2026-10-12').status,'fulfilled');
 const own=validateRecruitmentProfile({...expanded,examples:[{strength:'Kreativitet',context:'Skolprojekt',action:'Jag gjorde affischer.'}],availability:{...expanded.availability,notes:'Efter skolan från 16'},qualifications:{...expanded.qualifications,languages:[{language:'Svenska',level:'Vardagligt tal'}]}});
 assert.ok(recruitmentProfileSource(own).includes('Kreativitet'));
 assert.ok(recruitmentProfileSource(own).includes('Efter skolan från 16'));
 assert.throws(()=>validateRecruitmentProfile({...own,examples:[{strength:'x'.repeat(31),context:'Skolprojekt',action:'Jag gjorde affischer.'}]}));

 const {jobMatchProfilePayload}=await load('job-match-criteria');
 const base={jobId:'job',roleSummary:'Service',mustHaves:['B-körkort',' B-körkort '],trainableRequirements:[],topTraits:[],candidateQuestions:[]};
 assert.equal(jobMatchProfilePayload(base).must_haves.length,1);
 assert.throws(()=>jobMatchProfilePayload({...base,topTraits:Array.from({length:6},(_,i)=>String(i))}));
 assert.throws(()=>jobMatchProfilePayload({...base,candidateQuestions:['A','B','C','D']}));
 assert.throws(()=>jobMatchProfilePayload({...base,roleSummary:''}));
 const {uploadedCvPath}=await load('cv-document-path');
 const {extractPdfText,pdfCvSource}=await load('pdf-cv-source');
 const criteria=matchingCriteria([{label:'B-körkort',required:true},{label:'Kan arbeta helger',required:true},{label:'Social',category:'trait'},{label:'Kassa',category:'trainable'}]);
 let source=candidateSource({certificates:'B-körkort',cv_text:'Jag kan inte arbeta helger.'});
 let a=assessCandidate(criteria,[{id:'c2',status:'fulfilled',evidence:'Jag kan inte arbeta helger'}],source);
 assert.equal(a.score,50);assert.equal(a.criteria[0].status,'fulfilled');assert.equal(a.criteria[1].status,'unfulfilled');assert.equal(a.criteria[2].status,'unknown');assert.equal(a.criteria[3].weight,0);assert.equal(a.criteria[2].weight,0);assert.equal(a.coverage,100);
 for(const text of ['Jag vill ta B-körkort.','Jag kan arbeta helger om det passar.','Jag arbetade helger förra året.','']) assert.equal(assessCandidate(criteria,[],candidateSource({cv_text:text})).score,null);
 assert.equal(assessCandidate(criteria,[],candidateSource({cv_text:'Jag kan arbeta helger. Jag kan inte arbeta helger.'})).criteria[1].status,'unknown');
 assert.equal(assessCandidate(matchingCriteria([{label:'React',required:true}]),[{id:'c0',status:'fulfilled',evidence:'Påhittad erfarenhet'}],'Annan text').score,null);
 assert.deepEqual(verifiedApplicationAnswers([{id:'q1',evidence:'Saknas i källan'}],[{id:'q1'}],'Källtext'),{});
 assert.deepEqual(verifiedApplicationAnswers([{id:'q2',evidence:'Jag har B-körkort'}],[{id:'q1'}],'Jag har B-körkort'),{});
 const supplementSource=candidateSource({followup_answers:[{question:'Can you work weekends?',answer:'Jag kan arbeta helger.'}]});
 assert.equal(assessCandidate(criteria,[],supplementSource).criteria[1].status,'fulfilled');
 assert.ok(!supplementSource.includes('Can you work weekends?'));
 const eligible=assessCandidate(matchingCriteria([{label:'React',required:true},{label:'Social',category:'trait'},{label:'Kassa',category:'trainable'},{label:'Nationalitet'},{label:'Körkort'}]),[], '');
 assert.deepEqual(missingApplicationCriteria(eligible),['React','Körkort']);
 assert.deepEqual(missingApplicationCriteria(eligible,['React']),['Körkort']);
 const repeated=assessCandidate(matchingCriteria([
   {label:'Kassa vana'}, {label:'KASSA  VANA',required:true}, {label:'Kassa vana',required:true},
   {label:'Körkort',required:true}, {label:'Truckkort'}, {label:'Lagerarbete'},
 ]),[], '');
 assert.deepEqual(missingApplicationCriteria(repeated),['KASSA  VANA','Körkort','Truckkort']);
 assert.deepEqual(missingApplicationCriteria(repeated,['Ｋassa vana']),['Körkort','Truckkort','Lagerarbete']);
 const savedProfile=emptyRecruitmentProfile();
 savedProfile.savedAnswers=[{source:'job-a:followup:1',question:'Har du behörighet?',text:'Jag har B-körkort.',savedAt:'2026-11-18'}];
 const savedSource=candidateSource({recruitment_profile:savedProfile});
 assert.match(savedSource,/tidigare komplettering/);
 const nextJob=matchingCriteria([{label:'Körkort B',required:true},{label:'Kassavana'}]);
 const nextAssessment=assessCandidate(nextJob,[],savedSource);
 assert.equal(nextAssessment.criteria[0].status,'fulfilled');
 assert.deepEqual(missingApplicationCriteria(nextAssessment,[],savedSource),['Kassavana']);
 assert.equal(assessCandidate(nextJob,[],savedSource+'\nJag saknar B-körkort').criteria[0].status,'unknown');
 const savedTruck = 'Sparad egen uppgift från tidigare komplettering: Jag har ett truckkort';
 assert.equal(fixedCriterionEvidence('Krav på truckkort',savedTruck).status,'fulfilled');
 assert.equal(fixedCriterionEvidence('Körkort behörighet B','Sparad egen uppgift från tidigare komplettering: Jag har körkort klass B').status,'fulfilled');
 assert.equal(fixedCriterionEvidence('Truckkort',savedTruck+'\nKompletteringssvar: Jag saknar truckkort').status,'unknown');
 assert.deepEqual(missingApplicationCriteria(assessCandidate(matchingCriteria([{label:'Krav på truckkort',required:true}]),[],savedTruck),[],savedTruck),[]);
 assert.equal(fixedCriterionEvidence('Kan arbeta helger','Sparad egen uppgift från tidigare komplettering: Jag kan arbeta helger').status,'unknown');
 const {queueApplicationFollowups}=await load('queue-application-followups');
 let history={data:[{criterion_label:'Kassavana'}]}, queuedLabels;
 const followupClient={
   from:()=>({select(){return this;},eq(column){return column==='youth_user_id'?Promise.resolve(history):this;}}),
   rpc:async (_,args)=>{queuedLabels=args.p_labels;return {data:{queued:args.p_labels.length}};},
 };
 assert.equal((await queueApplicationFollowups(followupClient,'job','candidate',1,nextAssessment,'hash',undefined,savedSource)).queued,0);
 assert.deepEqual(queuedLabels,[]);
 history={error:{message:'offline'}};queuedLabels=undefined;
 assert.deepEqual(await queueApplicationFollowups(followupClient,'job','candidate',1,nextAssessment,'hash',undefined,savedSource),{queued:0,unavailable:true});
 assert.equal(queuedLabels,undefined);

 const uid='test-user';
 for(const url of ['other/cv.pdf','test-user/../other/cv.pdf','https://evil.test/cv.pdf','test-user/cv.docx']) assert.equal(uploadedCvPath([{type:'cv',url}],uid),null);
 assert.equal(uploadedCvPath([{type:'other',url:'test-user/not-cv.pdf'},{type:'cv',url:'test-user/cv.pdf'}],uid),'test-user/cv.pdf');
 // A real PDF text stream exercises PDF.js and the worker in Node, without OCR.
 const text='Jag har B-korkort. Jag kan arbeta helger.';
 const pdfBytes = (lines) => {
 const encoded=lines.map(line=>`(${line.replace(/[()\\]/g,'\\$&')}) Tj`).join(' 0 -18 Td ');
 const stream=`BT /F1 12 Tf 50 750 Td ${encoded} ET`;
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`];
 let pdf='%PDF-1.4\n',offsets=[0];objects.forEach((obj,i)=>{offsets.push(Buffer.byteLength(pdf));pdf+=`${i+1} 0 obj\n${obj}\nendobj\n`;});const xref=Buffer.byteLength(pdf);pdf+='xref\n0 6\n0000000000 65535 f \n'+offsets.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
 return new Uint8Array(Buffer.from(pdf));
 };
 const bytes=pdfBytes([text]);
 assert.ok((await extractPdfText(bytes.slice())).includes(text));
 await assert.rejects(extractPdfText(new Uint8Array(Buffer.from('not a PDF'))));
 const providerInputs=[];
 const networkFetch=globalThis.fetch;
 globalThis.fetch=async (_url, opts)=>{
   providerInputs.push(JSON.parse(opts.body));
   return Response.json({choices:[{message:{content:'{"criteria":[],"answers":[]}'}}]});
 };
 try {
  const {requestMatchingEvidence}=await load('matching-provider');
  const work='Jag kontrollerade leveranser mot fakturor.';
  const layouts=[
   ['I was born on 4 June 2008.',work,'I use insulin every morning.'],
   [work,'Email qa-case (at) example (dot) invalid.','I am hard of hearing.'],
   ['Personnummer: 1990 01 01 - 1234.','I am 17 years old.',work],
  ];
  for(const lines of layouts){
   const extracted=await extractPdfText(pdfBytes(lines));
   for(const line of lines) assert.ok(extracted.includes(line));
   await requestMatchingEvidence('synthetic-no-network',extracted,[{id:'c0',label:'Avstamning av varuleveranser',category:'must_have',weight:1}]);
   const payload=providerInputs.at(-1);
   assert.equal(payload.store,false);
   assert.equal(JSON.parse(payload.messages[1].content).source.trim(),work);
  }
  assert.equal(providerInputs.length,layouts.length);
 }finally{globalThis.fetch=networkFetch;}
 const mock={storage:{from:()=>({download:async()=>({data:new Blob([bytes]),error:null})})}};
 assert.equal((await pdfCvSource(mock,[{type:'cv',url:uid+'/cv.pdf'}],uid)).status,'read');
 assert.equal((await pdfCvSource({storage:{from:()=>({download:async()=>({error:true})})}},[{type:'cv',url:uid+'/cv.pdf'}],uid)).status,'unreadable');
 assert.ok(candidateSource({pdf_cv_text:text,full_name:'SECRET NAME',date_of_birth:'2001-01-01',answers:{q1:'Jag kan arbeta kvällar'}}).includes(text));
 assert.ok(!candidateSource({full_name:'SECRET NAME'}).includes('SECRET NAME'));
 console.log('PASS: weighted scoring, unknowns, traits, explicit contradictions, trainable requirements, literal evidence, path isolation, real PDF extraction, three synthetic PDF-to-SDK payload checks with intercepted transport, and unreadable fallback.');
} finally {rmSync(tmp,{recursive:true,force:true});}
