import test from "node:test";
import assert from "node:assert/strict";
import {people,personById,unions,branches,places,placeById,childrenOf,placesOf,periods,regionLabels} from "../dist/history/genesis/data.js";
test("the editorial seed contains stable, ordered and unique person and place IDs",()=>{
 assert.deepEqual(people.map(x=>x.id),Array.from({length:100},(_,i)=>i+1));
 assert.deepEqual(places.map(x=>x.id),Array.from({length:50},(_,i)=>i+1));
 assert.equal(people.filter(x=>x.sex==="f").length,7);
 assert.equal(places.every(p=>p.population===null),true);
});
test("person parent references are valid and acyclic",()=>{
 for(const p of people){const seen=new Set([p.id]);let parent=p.parent;while(parent!==null){assert.ok(personById.has(parent));assert.ok(!seen.has(parent));seen.add(parent);parent=personById.get(parent).parent}}
 assert.deepEqual(childrenOf(1).map(p=>p.id),[3,4,16]);
 assert.equal(personById.get(54).parent,64);
});
test("unions are separate from descent and use the expected maternal groups",()=>{
 for(const u of unions){assert.equal(u.partners.length,2);assert.ok(u.partners.every(id=>personById.has(id)));assert.ok(u.children.every(id=>personById.has(id)));assert.ok(!u.partners.some(id=>u.children.includes(id)))}
 assert.deepEqual(unions.find(u=>u.partners.includes(10)).children,[12,13]);
 assert.deepEqual(unions.find(u=>u.partners.includes(11)).children,[14,15]);
});
test("place relation links are reciprocal and all regional data is addressable",()=>{
 for(const p of places){assert.ok(regionLabels[p.region]);for(const id of p.personIds){assert.ok(personById.has(id));assert.ok(placesOf(id).includes(p))}}
 assert.deepEqual(placesOf(3).map(x=>x.id),[1]);
 assert.deepEqual(placeById.get(1).personIds,[3]);
 assert.equal(placeById.get(1).certainty,"unknown");
 assert.equal(periods.length,5);
 assert.equal(branches.length,6);
});
