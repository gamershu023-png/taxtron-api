// Firestore rules checks. Needs Java + the emulator. Run from the repo root:
//   npm i --no-save firebase-tools@13 @firebase/rules-unit-testing firebase
//   npx firebase emulators:exec --only firestore --project demo-belvoid "node tests/rules/firestore-rules.emulator.mjs"
// (port 8085: pass a firebase.json with emulators.firestore.port 8085, see tests/rules/firebase.json)
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { readFileSync } from "node:fs";
import { doc, setDoc, updateDoc, getDoc } from "firebase/firestore";
const env = await initializeTestEnvironment({ projectId: "demo-belvoid", firestore: { rules: readFileSync(new URL("../../firestore.rules", import.meta.url), "utf8"), host: "127.0.0.1", port: 8085 } });
const alice = env.authenticatedContext("alice").firestore();
const bob = env.authenticatedContext("bob").firestore();
let n=0; const ok=async(p,l)=>{await assertSucceeds(p);n++;console.log("ok  ",l)}; const no=async(p,l)=>{await assertFails(p);n++;console.log("deny",l)};
// users
await no(setDoc(doc(alice,"users/alice"),{videoExportCredits:5}),"create with 5 credits w/o migration flag");
await ok(setDoc(doc(alice,"users/alice"),{videoExportCredits:5,migratedGuestCredits:true,email:"a"}),"create with guest move");
await no(updateDoc(doc(alice,"users/alice"),{videoExportCredits:10}),"second +5");
await ok(updateDoc(doc(alice,"users/alice"),{videoExportCredits:4}),"spend 1");
await no(updateDoc(doc(alice,"users/alice"),{lastPaymentId:"pay_x"}),"forge lastPaymentId");
await no(setDoc(doc(bob,"users/bob"),{lastRefundedJobId:"x"}),"forge refund marker");
await ok(setDoc(doc(bob,"users/bob"),{videoExportCredits:0,email:"b"}),"plain create");
await ok(updateDoc(doc(bob,"users/bob"),{videoExportCredits:5,migratedGuestCredits:true}),"later one-time move");
// templates
await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),"edit_templates/t1"),{createdBy:"alice",source:"user-studio",status:"active",visibility:"public",name:"T",category:"vlog",captionStyle:{yPct:50,scale:1},motionPreset:{allowFullscreen:false},rendersCompleted:3,ratingSum:8,ratingCount:2,keptWithoutEditRatio:0.8,metrics:{}})});
await ok(updateDoc(doc(bob,"edit_templates/t1"),{rendersCompleted:4,keptWithoutEditRatio:0.81,metrics:{a:1}}),"counter +1");
await no(updateDoc(doc(bob,"edit_templates/t1"),{rendersCompleted:999}),"counter +996");
await no(updateDoc(doc(bob,"edit_templates/t1"),{ratingSum:1000,ratingCount:3}),"fake rating");
await no(updateDoc(doc(bob,"edit_templates/t1"),{userOverrides:"<img onerror=x>"}),"string stuffing");
await no(updateDoc(doc(bob,"edit_templates/t1"),{name:"pwned"}),"rename other's");
await ok(updateDoc(doc(alice,"edit_templates/t1"),{name:"Mine"}),"owner rename");
await no(updateDoc(doc(alice,"edit_templates/t1"),{source:"admin-bhilai"}),"owner fakes admin source");
await no(updateDoc(doc(alice,"edit_templates/t1"),{createdBy:"bob"}),"owner hands to bob");
await no(setDoc(doc(bob,"edit_templates/t2"),{createdBy:"bob",source:"admin-bhilai",status:"active",name:"X",category:"vlog",captionStyle:{yPct:50,scale:1},motionPreset:{allowFullscreen:false}}),"create as admin source");
await ok(setDoc(doc(bob,"edit_templates/t3"),{createdBy:"bob",source:"user-studio",status:"active",name:"X",category:"vlog",captionStyle:{yPct:50,scale:1},motionPreset:{allowFullscreen:false}}),"create normal");
await no(setDoc(doc(alice,"users/alice/wallet/main"),{balance:9999}),"wallet write");
await no(setDoc(doc(alice,"users/alice/payments/p"),{status:"paid"}),"receipt write");
console.log("passed",n); await env.cleanup(); process.exit(0);
